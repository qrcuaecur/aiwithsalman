import { createHash } from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'github-demos');
const USER = 'salmanjoyiaa';
const BRANCH = 'main';

const ASSETS = [
  {
    slug: 'support-atlas',
    files: [
      'docs/screenshots/support-atlas-01-dashboard.png',
      'docs/screenshots/support-atlas-02-upload.png',
      'docs/screenshots/support-atlas-03-answer.png',
      'docs/screenshots/support-atlas-04-feedback.png',
      'docs/screenshots/support-atlas-demo.gif',
    ],
    repo: 'Support-Atlas',
  },
  {
    slug: 'ai-operational-support',
    files: ['demo/demo.gif'],
    repo: 'AI-Operational-Support-with-Dashboard',
  },
  {
    slug: 'agent-evals-benchmarklab',
    files: ['docs/assets/demo-top.png', 'docs/assets/demo-bottom.png'],
    repo: 'AgentEvals-Benchmarklab',
  },
  {
    slug: 'constructiq-agentops',
    files: ['public/constructiq_header.png', 'public/constructiq_demo.webp'],
    repo: 'ConstructIQ-AgentOps',
  },
  {
    slug: 'urban-realestate-saudi',
    files: ['docs/screenshots/urbansaudi_header.png'],
    repo: 'TheUrbanRealEstateSaudi',
  },
];

async function fileHash(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

async function downloadAsset(repo, remotePath, destPath) {
  const url = `https://raw.githubusercontent.com/${USER}/${repo}/${BRANCH}/${remotePath}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const nextHash = await fileHash(buffer);

  try {
    const existing = await readFile(destPath);
    const existingHash = await fileHash(existing);
    if (existingHash === nextHash) {
      return 'skipped';
    }
  } catch {
    // file missing — write fresh
  }

  await writeFile(destPath, buffer);
  return 'downloaded';
}

async function main() {
  let downloaded = 0;
  let skipped = 0;
  const failures = [];

  for (const { slug, repo, files } of ASSETS) {
    const dir = path.join(OUT_DIR, slug);
    await mkdir(dir, { recursive: true });

    for (const remotePath of files) {
      const filename = path.basename(remotePath);
      const destPath = path.join(dir, filename);

      try {
        const result = await downloadAsset(repo, remotePath, destPath);
        if (result === 'downloaded') {
          downloaded += 1;
          console.log(`✓ ${slug}/${filename}`);
        } else {
          skipped += 1;
          console.log(`· ${slug}/${filename} (unchanged)`);
        }
      } catch (error) {
        failures.push({ slug, remotePath, error: error.message });
        console.error(`✗ ${slug}/${filename}: ${error.message}`);
      }
    }
  }

  console.log(`\nDone: ${downloaded} downloaded, ${skipped} unchanged`);

  if (failures.length > 0) {
    console.error(`\n${failures.length} asset(s) failed to sync.`);
    process.exitCode = 1;
  }
}

main();
