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

for (const file of files) {
  const post = JSON.parse(readFileSync(join(postsDir, file), 'utf8'));
  const dir = join(outDir, post.id);
  mkdirSync(dir, { recursive: true });
  const total = post.slides.length;

  for (const [i, slide] of post.slides.entries()) {
    const size = slide.type === 'reel-cover' ? { width: 1080, height: 1920 } : { width: 1080, height: 1350 };
    await page.setViewportSize(size);
    const html = renderSlide(slide, { index: i + 1, total, post, assets });
    // Write next to the repo root so relative font and image paths resolve.
    const tmp = join(outDir, `.slide-${process.pid}.html`);
    writeFileSync(tmp, html);
    await page.goto(pathToFileURL(tmp).href);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => window.fitText && window.fitText());
    const name = String(i + 1).padStart(2, '0') + '.jpg';
    await page.screenshot({ path: join(dir, name), type: 'jpeg', quality: 92 });
  }

  const caption = [post.caption.trim(), '', post.hashtags.join(' ')].join('\n');
  writeFileSync(join(dir, 'caption.txt'), caption + '\n');
  if (post.alt) writeFileSync(join(dir, 'alt-text.txt'), post.alt.trim() + '\n');
  if (post.script) writeFileSync(join(dir, 'reel-script.md'), post.script.trim() + '\n');
  console.log(`${post.id}: ${total} slide(s)`);
}

await browser.close();
rmSync(join(outDir, `.slide-${process.pid}.html`), { force: true });
