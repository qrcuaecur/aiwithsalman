/**
 * Browser QA for the portfolio. Run against a production server:
 *
 *   npm run build && npx next start -p 3100
 *   node scripts/qa-portfolio.mjs            (BASE_URL defaults to http://localhost:3100)
 *
 * Writes screenshots and report.json to qa-screenshots/ and exits non-zero
 * if any check fails.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'qa-screenshots');
const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3100';

const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

const GITHUB_URL = 'https://github.com/salmanjoyiaa';
const NAV_SECTIONS = ['about', 'expertise', 'projects', 'github', 'contact'];

/** @type {{ name: string; pass: boolean; detail: string }[]} */
const results = [];

function record(name, pass, detail = '') {
  results.push({ name, pass, detail: String(detail) });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
}

async function check(name, fn) {
  try {
    const detail = await fn();
    record(name, true, detail ?? '');
  } catch (error) {
    record(name, false, error instanceof Error ? error.message.split('\n')[0] : error);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

/** Context that has already seen the intro, so content is visible without waiting. */
async function settledContext(browser, viewport, extra = {}) {
  const context = await browser.newContext({ viewport, ...extra });
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem('intro-played', '1');
    } catch {
      // storage unavailable
    }
  });
  return context;
}

/** Scroll through the page so scroll-triggered reveals have played, then return to the top. */
async function revealAll(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((resolve) => setTimeout(resolve, 700));
  });
}

async function sectionTop(page, id) {
  return page.evaluate(
    (sectionId) => Math.round(document.getElementById(sectionId).getBoundingClientRect().top),
    id,
  );
}

/** Wait for smooth scrolling to finish. */
async function waitForScrollEnd(page) {
  await page.waitForTimeout(250);
  let previous = await page.evaluate(() => window.scrollY);
  for (let i = 0; i < 40; i += 1) {
    await page.waitForTimeout(200);
    const current = await page.evaluate(() => window.scrollY);
    if (current === previous) return;
    previous = current;
  }
  throw new Error('scrolling did not settle within 8s');
}

async function layoutChecks(browser) {
  for (const viewport of VIEWPORTS) {
    const tag = `${viewport.width}px`;
    const context = await settledContext(browser, viewport);
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (error) => consoleErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(OUT_DIR, `hero-${viewport.width}.png`) });

    await check(`[${tag}] hero heading and CTAs are visible`, async () => {
      for (const selector of ['#hero-heading', '#hero a[href="#projects"]', `#hero a[href="${GITHUB_URL}"]`]) {
        const visible = await page.locator(selector).first().isVisible();
        assert(visible, `${selector} not visible`);
        const opacity = await page
          .locator(selector)
          .first()
          .evaluate((el) => {
            let node = el;
            let value = 1;
            while (node instanceof Element) {
              value *= Number(getComputedStyle(node).opacity);
              node = node.parentElement;
            }
            return value;
          });
        assert(opacity > 0.99, `${selector} opacity ${opacity}`);
      }
    });

    await check(`[${tag}] portrait is loaded and the face is inside the viewport`, async () => {
      const info = await page.locator('#hero img').first().evaluate((img) => {
        const rect = img.getBoundingClientRect();
        return {
          loaded: img.complete && img.naturalWidth > 0,
          left: rect.left,
          top: rect.top + window.scrollY,
          width: rect.width,
          height: rect.height,
          viewport: window.innerWidth,
        };
      });
      assert(info.loaded, 'image did not load');
      // In the source photo the head spans roughly 24%..76% of the width and 4%..62% of the height.
      const faceLeft = info.left + info.width * 0.24;
      const faceRight = info.left + info.width * 0.76;
      assert(faceLeft >= 0 && faceRight <= info.viewport, `face spans ${faceLeft}..${faceRight}`);
      assert(info.top + info.height * 0.04 >= 56, `head top at ${info.top} is under the nav bar`);
      return `${Math.round(info.width)}x${Math.round(info.height)} at x=${Math.round(info.left)}`;
    });

    await check(`[${tag}] touch targets in the hero are at least 44px tall`, async () => {
      const sizes = await page.locator('#hero a, header a, header button').evaluateAll((nodes) =>
        nodes
          .filter((node) => node.getClientRects().length > 0 && getComputedStyle(node).visibility !== 'hidden')
          .map((node) => ({
            label: node.textContent.trim().slice(0, 24) || node.getAttribute('aria-label'),
            height: Math.round(node.getBoundingClientRect().height),
          })),
      );
      const small = sizes.filter((item) => item.height < 44);
      assert(small.length === 0, `too small: ${JSON.stringify(small)}`);
      return `${sizes.length} targets`;
    });

    await revealAll(page);

    await check(`[${tag}] no horizontal overflow`, async () => {
      const overflow = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth;
        const offenders = [];
        for (const el of document.querySelectorAll('body *')) {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.right > viewportWidth + 1 || rect.left < -1) {
            // Ignore content clipped by a scrolling or hidden-overflow ancestor.
            let node = el.parentElement;
            let clipped = false;
            while (node && node !== document.body) {
              const style = getComputedStyle(node);
              if (style.overflowX !== 'visible' || style.overflow !== 'visible') {
                clipped = true;
                break;
              }
              node = node.parentElement;
            }
            if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
          }
        }
        return {
          scrollWidth: document.documentElement.scrollWidth,
          viewportWidth,
          offenders: offenders.slice(0, 5),
        };
      });
      assert(
        overflow.scrollWidth <= overflow.viewportWidth,
        `scrollWidth ${overflow.scrollWidth} > ${overflow.viewportWidth}`,
      );
      assert(overflow.offenders.length === 0, `elements past the edge: ${overflow.offenders.join(', ')}`);
    });

    await page.screenshot({ path: path.join(OUT_DIR, `full-${viewport.width}.png`), fullPage: true });

    await check(`[${tag}] no console or page errors`, async () => {
      assert(consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
    });

    await context.close();
  }
}

async function preloaderChecks(browser) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await check('preloader shows on first visit and is gone within 2.5s', async () => {
    await page.goto(BASE_URL, { waitUntil: 'commit' });
    await page.waitForSelector('.preloader', { state: 'attached' });
    const shown = await page.locator('.preloader').evaluate((el) => {
      const style = getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
    assert(shown, 'preloader was not shown on first visit');
    const started = Date.now();
    await page.waitForFunction(
      () => getComputedStyle(document.querySelector('.preloader')).visibility === 'hidden',
      null,
      { timeout: 2500 },
    );
    return `hidden after ~${Date.now() - started}ms`;
  });

  await check('preloader never blocks pointer input', async () => {
    const pointerEvents = await page
      .locator('.preloader')
      .evaluate((el) => getComputedStyle(el).pointerEvents);
    assert(pointerEvents === 'none', `pointer-events is ${pointerEvents}`);
  });

  await check('portrait finishes its entrance after the hero copy', async () => {
    await page.waitForTimeout(1500);
    const opacity = await page
      .locator('.intro-portrait')
      .evaluate((el) => Number(getComputedStyle(el).opacity));
    assert(opacity === 1, `portrait opacity ${opacity}`);
    const delays = await page.evaluate(() => {
      const ms = (selector) =>
        parseFloat(getComputedStyle(document.querySelector(selector)).animationDelay) * 1000;
      return { copy: ms('#hero .intro-item:last-child'), portrait: ms('.intro-portrait') };
    });
    assert(delays.portrait > delays.copy, `portrait ${delays.portrait}ms, copy ${delays.copy}ms`);
    return `copy ${Math.round(delays.copy)}ms, portrait ${Math.round(delays.portrait)}ms`;
  });

  await check('preloader is skipped on reload in the same tab', async () => {
    await page.reload({ waitUntil: 'commit' });
    await page.waitForSelector('.preloader', { state: 'attached' });
    const state = await page.evaluate(() => ({
      intro: document.documentElement.getAttribute('data-intro'),
      display: getComputedStyle(document.querySelector('.preloader')).display,
    }));
    assert(state.intro === 'skip', `data-intro is ${state.intro}`);
    assert(state.display === 'none', `preloader display is ${state.display}`);
  });

  await context.close();

  const reduced = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const reducedPage = await reduced.newPage();

  await check('reduced motion: no preloader and content visible immediately', async () => {
    await reducedPage.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    const state = await reducedPage.evaluate(() => {
      const opacity = (selector) => Number(getComputedStyle(document.querySelector(selector)).opacity);
      return {
        preloader: getComputedStyle(document.querySelector('.preloader')).display,
        heading: opacity('#hero-heading .intro-item'),
        portrait: opacity('.intro-portrait'),
        header: opacity('header'),
      };
    });
    assert(state.preloader === 'none', `preloader display ${state.preloader}`);
    assert(
      state.heading === 1 && state.portrait === 1 && state.header === 1,
      JSON.stringify(state),
    );
  });

  await check('reduced motion: below-the-fold content becomes visible', async () => {
    await reducedPage.waitForLoadState('networkidle');
    await revealAll(reducedPage);
    const hidden = await reducedPage.evaluate(
      () =>
        [...document.querySelectorAll('main h2, main h3')].filter((el) => {
          let node = el;
          while (node instanceof Element) {
            if (Number(getComputedStyle(node).opacity) < 0.99) return true;
            node = node.parentElement;
          }
          return false;
        }).length,
    );
    assert(hidden === 0, `${hidden} headings still transparent`);
  });

  await reduced.close();
}

async function navigationChecks(browser) {
  const desktop = await settledContext(browser, { width: 1440, height: 900 });
  const page = await desktop.newPage();
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);

  await check('desktop nav shows the five expected links in order', async () => {
    const labels = await page.locator('header nav ul a').allTextContents();
    const expected = ['About', 'Expertise', 'Projects', 'GitHub', 'Contact'];
    assert(JSON.stringify(labels) === JSON.stringify(expected), labels.join(', '));
  });

  await check('GitHub CTA points at the profile and opens safely in a new tab', async () => {
    const link = page.locator(`#hero a[href="${GITHUB_URL}"]`);
    assert((await link.count()) === 1, 'CTA not found');
    assert((await link.getAttribute('target')) === '_blank', 'target is not _blank');
    assert((await link.getAttribute('rel'))?.includes('noopener'), 'rel is missing noopener');
  });

  await check('"View Projects" scrolls to the projects section', async () => {
    await page.locator('#hero a[href="#projects"]').click();
    await waitForScrollEnd(page);
    const top = await sectionTop(page, 'projects');
    assert(top >= 0 && top <= 100, `projects top at ${top}px`);
    return `section top at ${top}px`;
  });

  for (const id of NAV_SECTIONS) {
    await check(`nav link "${id}" scrolls to its section and is marked current`, async () => {
      await page.locator(`header nav ul a[href="#${id}"]`).click();
      await waitForScrollEnd(page);
      const top = await sectionTop(page, id);
      assert(top >= -2 && top <= 100, `section top at ${top}px`);
      await page.waitForFunction(
        (sectionId) =>
          document
            .querySelector(`header nav ul a[href="#${sectionId}"]`)
            ?.getAttribute('aria-current') === 'true',
        id,
        { timeout: 3000 },
      );
      return `section top at ${top}px`;
    });
  }

  await check('"Show all projects" reveals the remaining cards', async () => {
    await page.locator('header nav ul a[href="#projects"]').click();
    await waitForScrollEnd(page);
    const before = await page.locator('#projects article').count();
    await page.locator('#projects button[aria-expanded="false"]', { hasText: 'Show all' }).click();
    await page.waitForTimeout(400);
    const after = await page.locator('#projects article').count();
    assert(before === 6 && after > before, `before ${before}, after ${after}`);
    return `${before} -> ${after} cards`;
  });

  await check('every project card has a title, description, stack, and a source or live link', async () => {
    const cards = await page.locator('#projects article').evaluateAll((nodes) =>
      nodes.map((node) => ({
        title: node.querySelector('h3')?.textContent ?? '',
        description: node.querySelector('h3 + p')?.textContent ?? '',
        chips: node.querySelectorAll('.chip-mono').length,
        links: [...node.querySelectorAll('a[href^="http"]')].map((a) => a.getAttribute('href')),
      })),
    );
    const bad = cards.filter(
      (card) => !card.title || card.description.length < 40 || card.chips < 3 || card.links.length < 1,
    );
    assert(bad.length === 0, `incomplete: ${bad.map((card) => card.title).join(', ')}`);
    return `${cards.length} cards`;
  });

  await desktop.close();

  const mobile = await settledContext(browser, { width: 390, height: 844 }, { hasTouch: true });
  const mobilePage = await mobile.newPage();
  await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(1200);
  const toggle = mobilePage.locator('header button[aria-controls="mobile-menu"]');

  await check('mobile menu opens, moves focus inside, and exposes ARIA state', async () => {
    assert((await toggle.getAttribute('aria-expanded')) === 'false', 'menu should start closed');
    await toggle.click();
    await mobilePage.waitForTimeout(450);
    assert((await toggle.getAttribute('aria-expanded')) === 'true', 'aria-expanded not true');
    assert(await mobilePage.locator('#mobile-menu').isVisible(), 'menu not visible');
    const focused = await mobilePage.evaluate(() => document.activeElement?.getAttribute('href'));
    assert(focused === '#about', `focus is on ${focused}`);
    await mobilePage.screenshot({ path: path.join(OUT_DIR, 'mobile-menu-390.png') });
  });

  await check('mobile menu keeps Tab focus inside the menu', async () => {
    for (let i = 0; i < 9; i += 1) {
      await mobilePage.keyboard.press('Tab');
      const inside = await mobilePage.evaluate(() => {
        const active = document.activeElement;
        return (
          active?.closest('#mobile-menu') !== null ||
          active?.getAttribute('aria-controls') === 'mobile-menu'
        );
      });
      assert(inside, `focus escaped the menu on Tab ${i + 1}`);
    }
  });

  await check('Escape closes the mobile menu and returns focus to the toggle', async () => {
    await mobilePage.keyboard.press('Escape');
    await mobilePage.waitForTimeout(450);
    assert((await toggle.getAttribute('aria-expanded')) === 'false', 'menu still open');
    assert(!(await mobilePage.locator('#mobile-menu').isVisible()), 'menu still visible');
    const onToggle = await mobilePage.evaluate(
      () => document.activeElement?.getAttribute('aria-controls') === 'mobile-menu',
    );
    assert(onToggle, 'focus did not return to the toggle');
  });

  await check('mobile menu link closes the menu and scrolls to the section', async () => {
    await toggle.click();
    await mobilePage.waitForTimeout(450);
    await mobilePage.locator('#mobile-menu a[href="#projects"]').click();
    await waitForScrollEnd(mobilePage);
    assert((await toggle.getAttribute('aria-expanded')) === 'false', 'menu still open');
    const top = await sectionTop(mobilePage, 'projects');
    assert(top >= -2 && top <= 100, `projects top at ${top}px`);
    const locked = await mobilePage.evaluate(() =>
      document.documentElement.classList.contains('scroll-locked'),
    );
    assert(!locked, 'page scroll is still locked');
  });

  await mobile.close();
}

async function metadataAndLinkChecks(browser) {
  const context = await settledContext(browser, { width: 1280, height: 800 });
  const page = await context.newPage();
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });

  await check('document metadata and structured data', async () => {
    const meta = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content'),
      theme: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      h1Count: document.querySelectorAll('h1').length,
      jsonLd: document.querySelector('script[type="application/ld+json"]')?.textContent,
      lang: document.documentElement.lang,
    }));
    assert(meta.title === 'Salman Joyia | Full-Stack AI Engineer and Python Developer', meta.title);
    assert(meta.description?.includes('Muhammad Salman Iqbal'), 'description missing legal name');
    assert(meta.theme?.toLowerCase() === '#0b0b0f', `theme-color ${meta.theme}`);
    assert(meta.h1Count === 1, `${meta.h1Count} h1 elements`);
    assert(meta.lang === 'en', `lang ${meta.lang}`);
    const person = JSON.parse(meta.jsonLd)['@graph'].find((node) => node['@type'] === 'Person');
    assert(person.name === 'Muhammad Salman Iqbal', person.name);
    assert(person.alternateName === 'Salman Joyia', person.alternateName);
    assert(person.jobTitle === 'Full-Stack AI Engineer', person.jobTitle);
  });

  await check('no mention of years of experience or removed claims', async () => {
    await revealAll(page);
    const showAll = page.locator('#projects button[aria-expanded="false"]', { hasText: 'Show all' });
    if (await showAll.count()) await showAll.click();
    const text = await page.evaluate(() => document.body.innerText);
    const banned = [/\d+\+?\s*years?/i, /years?\s+of\s+experience/i, /reinforcement learning/i];
    const hits = banned.filter((pattern) => pattern.test(text)).map(String);
    assert(hits.length === 0, `found: ${hits.join(', ')}`);
  });

  await check('images have alt text', async () => {
    const missing = await page.locator('img').evaluateAll(
      (images) => images.filter((img) => !img.hasAttribute('alt')).length,
    );
    assert(missing === 0, `${missing} images without alt`);
  });

  const links = await page
    .locator('a[href^="http"]')
    .evaluateAll((anchors) => [...new Set(anchors.map((a) => a.href))]);
  await context.close();

  for (const url of links) {
    await check(`external link responds: ${url}`, async () => {
      const response = await fetch(url, {
        redirect: 'follow',
        headers: { 'user-agent': 'Mozilla/5.0 (portfolio link check)' },
        signal: AbortSignal.timeout(25000),
      });
      // LinkedIn answers automated requests with 999; that is not a broken link.
      if (response.status === 999) return 'status 999 (bot wall, not verifiable)';
      assert(response.status < 400, `status ${response.status}`);
      return `status ${response.status}`;
    });
  }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  try {
    await layoutChecks(browser);
    await preloaderChecks(browser);
    await navigationChecks(browser);
    await metadataAndLinkChecks(browser);
  } finally {
    await browser.close();
  }

  const failed = results.filter((result) => !result.pass);
  await writeFile(
    path.join(OUT_DIR, 'report.json'),
    JSON.stringify({ baseUrl: BASE_URL, total: results.length, failed: failed.length, results }, null, 2),
  );

  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  if (failed.length > 0) {
    console.log('Failed checks:');
    failed.forEach((result) => console.log(`  - ${result.name}: ${result.detail}`));
    process.exitCode = 1;
  }
}

main();
