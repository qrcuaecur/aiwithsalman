/**
 * Trim blank lead-in frames from Playwright recordings and re-encode to
 * browser-friendly H.264 MP4 (faststart) so hover previews start on real UI.
 *
 *   node scripts/optimize-project-demos.mjs
 */
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, statSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegPath from '@ffmpeg-installer/ffmpeg';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'project-demos');

/** Seconds of white/splash lead-in measured from frame samples. */
const TRIM = {
  'urban-saudi': 5,
  'pryme-teams': 11.5,
  'sheriff-security': 1.5,
  'vibe-guard': 1.5,
  'dream-state-ai': 2,
  'phoenix-os': 1,
  'iskan-homes': 0.3,
};

function run(args) {
  const result = spawnSync(ffmpegPath.path, args, { encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(result.stderr?.slice(-800) || `ffmpeg failed: ${args.join(' ')}`);
  }
}

for (const [slug, trim] of Object.entries(TRIM)) {
  const dir = path.join(OUT, slug);
  const source = path.join(dir, 'demo.webm');
  const mp4 = path.join(dir, 'demo.mp4');
  const tmp = path.join(dir, 'demo.tmp.mp4');

  if (!existsSync(source) && !existsSync(mp4)) {
    console.warn(`skip ${slug}: no source video`);
    continue;
  }

  const input = existsSync(source) ? source : mp4;
  const before = statSync(input).size;

  // -ss before -i seeks fast; re-encode for accurate keyframes + smaller files.
  run([
    '-y',
    '-ss',
    String(trim),
    '-i',
    input,
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '28',
    '-pix_fmt',
    'yuv420p',
    '-vf',
    'scale=960:-2',
    '-movflags',
    '+faststart',
    tmp,
  ]);

  copyFileSync(tmp, mp4);
  unlinkSync(tmp);

  // Refresh poster from a frame 0.4s into the trimmed clip so it matches playback.
  const poster = path.join(dir, 'poster.png');
  run(['-y', '-ss', '0.4', '-i', mp4, '-frames:v', '1', poster]);

  const after = statSync(mp4).size;
  console.log(
    `✓ ${slug}: trim ${trim}s → demo.mp4 ${(after / 1024 / 1024).toFixed(2)} MB (was ${(before / 1024 / 1024).toFixed(2)} MB)`,
  );
}

console.log('\nDone. Point project previews at demo.mp4');
