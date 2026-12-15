# Instagram posts

Drafts and slide templates for the Wicked Simple AI Instagram account. Nothing here publishes on its own: every post is reviewed and approved by Nic first.

## How it works

1. Each post is one JSON file in `posts/`: publish date, slot, slides, caption, hashtags and alt text.
2. `node social/render.mjs` turns every post into 1080 x 1350 JPEG slides (1080 x 1920 for reel covers) in `social/out/<post id>/`, with `caption.txt` and `alt-text.txt` beside them. Render one post with `node social/render.mjs 04`.
3. Nic reviews, then the slides and caption are scheduled in Meta Business Suite (later: published through the Instagram API).

Needs Node 18+ and Playwright (`npm i -g playwright && npx playwright install chromium`).

## Weekly slots

| Day | Slot | Format |
| --- | --- | --- |
| Monday | Try this today | Carousel with a copy-and-paste prompt |
| Tuesday | Before and after | Carousel comparing a plain and an AI-drafted version |
| Thursday | Plain-English explainer | Carousel or single image |
| Saturday | Behind the scenes | Short screen-recording reel (no face), with a cover from `reel-cover` |

## Slide types

`cover`, `photo`, `point`, `list` (`"icon": "no"` for a don't-list), `prompt`, `compare`, `cta` (navy closing slide) and `reel-cover`. In any text, `*phrase*` is the orange highlight in headlines and bold navy in body text, and `[placeholder]` is highlighted inside prompts.

Brand rules come from the Wicked Simple AI design system: cream background, navy ink, orange as the only accent, Bricolage Grotesque headlines, Inter text, and every post ends on a quiet navy sign-off slide with the website.

## Content rules

- Useful first, not salesy: no offers or calls to book in the slides or captions, just the website at the end.
- No photos or video of Nic.
- No invented clients, results or stats. Example reviews and notes are labelled as samples.
- Check tool instructions (menu names, settings) before posting; they change often.
- `social/` is left out of the website deploy (`.vercelignore`), so drafts never go public on wickedsimpleai.com.
