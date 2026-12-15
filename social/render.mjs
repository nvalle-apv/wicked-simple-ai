// Renders Instagram slides for Wicked Simple AI from social/posts/*.json.
//
//   node social/render.mjs            render every post
//   node social/render.mjs 04 05      render only posts whose file name starts with 04 or 05
//
// Output: social/out/<post id>/<nn>.jpg (1080 x 1350 feed slides, 1080 x 1920 reel covers)
// plus social/out/<post id>/caption.txt. JPEG because the Instagram API only accepts JPEG images.

import { readFileSync, readdirSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { renderSlide } from './templates.mjs';

// createRequire also finds a globally installed Playwright (NODE_PATH), which ESM import does not.
const { chromium } = createRequire(import.meta.url)('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const postsDir = join(here, 'posts');
const outDir = join(here, 'out');

const filters = process.argv.slice(2);
const files = readdirSync(postsDir)
  .filter((f) => f.endsWith('.json'))
  .filter((f) => filters.length === 0 || filters.some((p) => f.startsWith(p)))
  .sort();

const assets = {
  base: pathToFileURL(root + '/').href,
};

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
const tmp = join(outDir, `.slide-${process.pid}.html`);

async function shoot(slide, ctx, path, type) {
  const vertical = slide.type.startsWith('reel');
  await page.setViewportSize(vertical ? { width: 1080, height: 1920 } : { width: 1080, height: 1350 });
  // Written inside the repo so relative font and image paths resolve.
  writeFileSync(tmp, renderSlide(slide, ctx));
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.fitText && window.fitText());
  await page.screenshot(type === 'png' ? { path, type } : { path, type, quality: 92 });
}

// Stitches text screens into a silent 1080 x 1920 MP4 with short fades through white (no overlapping text) (needs ffmpeg).
function stitch(frames, durations, dest) {
  const fade = 0.4;
  const args = ['-y', '-loglevel', 'error'];
  frames.forEach((f, i) => args.push('-loop', '1', '-t', String(durations[i]), '-i', f));
  const parts = [];
  let last = '[0:v]';
  let offset = 0;
  for (let i = 1; i < frames.length; i++) {
    offset += durations[i - 1] - fade;
    const label = i === frames.length - 1 ? '[v]' : `[x${i}]`;
    parts.push(`${last}[${i}:v]xfade=transition=fadewhite:duration=${fade}:offset=${offset.toFixed(2)}${label}`);
    last = label;
  }
  args.push('-filter_complex', parts.join(';'), '-map', '[v]', '-r', '30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dest);
  const run = spawnSync('ffmpeg', args, { stdio: 'inherit' });
  if (run.status !== 0) throw new Error('ffmpeg failed while making ' + dest);
}

for (const file of files) {
  const post = JSON.parse(readFileSync(join(postsDir, file), 'utf8'));
  const dir = join(outDir, post.id);
  mkdirSync(dir, { recursive: true });
  const total = post.slides.length;

  for (const [i, slide] of post.slides.entries()) {
    const name = String(i + 1).padStart(2, '0') + '.jpg';
    await shoot(slide, { index: i + 1, total, post, assets }, join(dir, name), 'jpeg');
  }

  if (post.scenes) {
    const sceneDir = join(dir, 'scenes');
    mkdirSync(sceneDir, { recursive: true });
    const frames = [];
    for (const [i, scene] of post.scenes.entries()) {
      const path = join(sceneDir, String(i + 1).padStart(2, '0') + '.png');
      await shoot(scene, { index: i + 1, total: post.scenes.length, post, assets }, path, 'png');
      frames.push(path);
    }
    stitch(frames, post.scenes.map((s) => s.seconds || 3.5), join(dir, 'reel.mp4'));
  }

  const caption = [post.caption.trim(), '', post.hashtags.join(' ')].join('\n');
  writeFileSync(join(dir, 'caption.txt'), caption + '\n');
  if (post.alt) writeFileSync(join(dir, 'alt-text.txt'), post.alt.trim() + '\n');
  if (post.script) writeFileSync(join(dir, 'reel-script.md'), post.script.trim() + '\n');
  console.log(`${post.id}: ${total} slide(s)`);
}

await browser.close();
rmSync(tmp, { force: true });
