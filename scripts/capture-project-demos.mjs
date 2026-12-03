import { createHash } from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'project-demos');

const VIEWPORT = { width: 1280, height: 720 };

/** @type {Array<{ slug: string; url: string; settleMs?: number; scrollSteps: Array<{ y: number; wait: number }>; clickSelectors?: string[]; clipLabels?: string[] }>} */
const SITES = [
  {
    slug: 'pryme-teams',
    url: 'https://prymeteams.com/',
    // The site shows a branded splash on first load; wait for it to clear.
    settleMs: 4500,
    scrollSteps: [
      { y: 0, wait: 2000 },
      { y: 700, wait: 1500 },
      { y: 1400, wait: 1500 },
      { y: 0, wait: 1000 },
    ],
    clipLabels: ['Hero', 'Services', 'Detail'],
  },
  {
    slug: 'urban-saudi',
    url: 'https://www.theurbanrealestate.com/',
    scrollSteps: [
      { y: 0, wait: 2000 },
      { y: 600, wait: 1500 },
      { y: 1200, wait: 1500 },
      { y: 0, wait: 1000 },
    ],
    clipLabels: ['Hero', 'Listings', 'Features'],
  },
  {
    slug: 'dream-state-ai',
    url: 'https://dshelpline.vercel.app/',
    scrollSteps: [
      { y: 0, wait: 2000 },
      { y: 700, wait: 1500 },
      { y: 1400, wait: 1500 },
      { y: 0, wait: 1000 },
    ],
    clipLabels: ['Hero', 'Services', 'Features'],
  },
  {
    slug: 'phoenix-os',
    url: 'https://vetflow-psi.vercel.app/',
    scrollSteps: [
      { y: 0, wait: 2000 },
      { y: 800, wait: 1500 },
      { y: 1600, wait: 1500 },
      { y: 0, wait: 1000 },
    ],
    clipLabels: ['Hero', 'Product', 'Workflow'],
  },
  {
    slug: 'vibe-guard',
    url: 'https://securityorganiztionsprototype.vercel.app/',
    scrollSteps: [
      { y: 0, wait: 2000 },
      { y: 700, wait: 1500 },
      { y: 1400, wait: 1500 },
      { y: 0, wait: 1000 },
    ],
    clipLabels: ['Hero', 'Dashboard', 'Features'],
  },
  {
    slug: 'sheriff-security',
    url: 'https://sheriffsecuritywithai.vercel.app/',
    scrollSteps: [
      { y: 0, wait: 2000 },
      { y: 800, wait: 1500 },
      { y: 1600, wait: 1500 },
      { y: 0, wait: 1000 },
    ],
    clipLabels: ['Hero', 'AI Chat', 'Services'],
  },
  {
    slug: 'iskan-homes',
    url: 'https://iskanhome.vercel.app/',
    scrollSteps: [
      { y: 0, wait: 2000 },
      { y: 700, wait: 1500 },
      { y: 1400, wait: 1500 },
      { y: 0, wait: 1000 },
    ],
    clipLabels: ['Hero', 'Collections', 'Inventory'],
  },
];

async function fileHash(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

async function writeIfChanged(destPath, buffer) {
  const nextHash = await fileHash(buffer);
  try {
    const existing = await readFile(destPath);
    if ((await fileHash(existing)) === nextHash) {
      return 'unchanged';
    }
  } catch {
    // file missing
  }
  await writeFile(destPath, buffer);
  return 'written';
}

async function dismissOverlays(page) {
  const selectors = [
    'button:has-text("Accept")',
    'button:has-text("Accept all")',
    'button:has-text("Accept All")',
    'button:has-text("Got it")',
    'button:has-text("I agree")',
    'button:has-text("Allow all")',
    '[id*="cookie" i] button',
    '[class*="cookie" i] button',
    '[aria-label*="cookie" i]',
    '[data-testid*="cookie" i] button',
  ];

  for (const selector of selectors) {
    try {
      const el = page.locator(selector).first();
      if (await el.isVisible({ timeout: 500 })) {
        await el.click({ timeout: 2000 });
        await page.waitForTimeout(500);
      }
    } catch {
      // not found or not clickable
    }
  }

  // Hide fixed cookie banners that can't be dismissed
  await page
    .addStyleTag({
      content: `
        [class*="cookie" i],
        [id*="cookie" i],
        [aria-label*="cookie" i] {
          display: none !important;
        }
      `,
    })
    .catch(() => {});
}

async function captureSite(browser, site) {
  const siteDir = path.join(OUT_DIR, site.slug);
  await mkdir(siteDir, { recursive: true });

  const videoDir = path.join(siteDir, '_video_tmp');
  await mkdir(videoDir, { recursive: true });

  const context = await browser.newContext({
    viewport: VIEWPORT,
    recordVideo: { dir: videoDir, size: VIEWPORT },
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });

  const page = await context.newPage();
  const results = { slug: site.slug, poster: null, video: null, clips: [] };

  try {
    await page.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(site.settleMs ?? 1500);
    await dismissOverlays(page);
    await page.waitForTimeout(500);

    // Poster — above-fold screenshot
    const posterBuffer = await page.screenshot({ type: 'png', fullPage: false });
    const posterPngPath = path.join(siteDir, 'poster.png');
    const posterStatus = await writeIfChanged(posterPngPath, posterBuffer);
    results.poster = posterStatus;

    // Clip stills at scroll positions
    const clipLabels = site.clipLabels ?? ['View 1', 'View 2', 'View 3'];
    for (let i = 0; i < Math.min(site.scrollSteps.length - 1, clipLabels.length); i++) {
      const step = site.scrollSteps[i];
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), step.y);
      await page.waitForTimeout(step.wait);
      const clipBuffer = await page.screenshot({ type: 'png', fullPage: false });
      const clipPath = path.join(siteDir, `clip-${i + 1}.png`);
      const clipStatus = await writeIfChanged(clipPath, clipBuffer);
      results.clips.push({ file: `clip-${i + 1}.png`, status: clipStatus });
    }

    // Scroll recording for video
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(500);

    for (const step of site.scrollSteps) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), step.y);
      await page.waitForTimeout(step.wait);
    }

    if (site.clickSelectors?.length) {
      for (const selector of site.clickSelectors) {
        try {
          await page.click(selector, { timeout: 3000 });
          await page.waitForTimeout(800);
        } catch {
          // optional interaction
        }
      }
    }
  } catch (error) {
    console.error(`✗ ${site.slug}: capture error — ${error.message}`);
  }

  await page.close();
  await context.close();

  // Move recorded video
  const videoFiles = await import('node:fs/promises').then((fs) =>
    fs.readdir(videoDir).catch(() => []),
  );
  const webmFile = videoFiles.find((f) => f.endsWith('.webm'));

  if (webmFile) {
    const srcVideo = path.join(videoDir, webmFile);
    const destVideo = path.join(siteDir, 'demo.webm');
    const videoBuffer = await readFile(srcVideo);
    const videoStatus = await writeIfChanged(destVideo, videoBuffer);
    results.video = videoStatus;
  } else {
    console.warn(`⚠ ${site.slug}: no video recorded`);
  }

  // Cleanup temp video dir
  try {
    const fs = await import('node:fs/promises');
    for (const f of await fs.readdir(videoDir)) {
      await fs.unlink(path.join(videoDir, f));
    }
    await fs.rmdir(videoDir);
  } catch {
    // ignore cleanup errors
  }

  return results;
}

async function main() {
  console.log('Capturing project demos with Playwright...\n');

  // Optional slugs on the command line limit the run, e.g.
  //   node scripts/capture-project-demos.mjs pryme-teams
  const only = process.argv.slice(2);
  const sites = only.length > 0 ? SITES.filter((site) => only.includes(site.slug)) : SITES;
  if (sites.length === 0) {
    console.error(`No matching sites for: ${only.join(', ')}`);
    process.exitCode = 1;
    return;
  }

  const browser = await chromium.launch({ headless: true });

  let downloaded = 0;
  let unchanged = 0;
  let failed = 0;

  for (const site of sites) {
    try {
      const result = await captureSite(browser, site);
      const parts = [];
      if (result.poster === 'written') {
        parts.push('poster');
        downloaded++;
      } else if (result.poster === 'unchanged') {
        parts.push('poster (unchanged)');
        unchanged++;
      }
      if (result.video === 'written') {
        parts.push('video');
        downloaded++;
      } else if (result.video === 'unchanged') {
        parts.push('video (unchanged)');
        unchanged++;
      }
      for (const clip of result.clips) {
        if (clip.status === 'written') {
          parts.push(clip.file);
          downloaded++;
        } else if (clip.status === 'unchanged') {
          unchanged++;
        }
      }
      console.log(`✓ ${site.slug}: ${parts.join(', ') || 'processed'}`);
    } catch (error) {
      failed++;
      console.error(`✗ ${site.slug}: ${error.message}`);
    }
  }

  await browser.close();

  console.log(`\nDone: ${downloaded} written, ${unchanged} unchanged, ${failed} failed`);
  console.log('Next: npm run optimize:demos  (trim blank lead-in + encode demo.mp4)');
  if (failed > 0) process.exitCode = 1;
}

main();
