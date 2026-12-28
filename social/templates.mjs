// Slide templates for Wicked Simple AI Instagram posts.
// Brand rules come from the design system: cream paper, navy ink, one orange accent,
// Bricolage Grotesque 800 headlines, Inter body text, navy band to close each piece.

const C = {
  navy: '#0F2A3F',
  cream: '#FBF7F0',
  white: '#FFFFFF',
  orange: '#E8622C',
  rust: '#9A3412',
  peach: '#F2B58F',
  slate: '#33485A',
  slateSoft: '#4A5D6C',
  mist: '#EAF0F4',
  fog: '#D5DEE5',
  sand: '#E6DED0',
};

const MARK = `<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="${C.navy}"/><path d="M20 6.5C21 12.6 22.9 14.5 29 15.5C22.9 16.5 21 18.4 20 24.5C19 18.4 17.1 16.5 11 15.5C17.1 14.5 19 12.6 20 6.5Z" fill="#FFFFFF"/><path d="M9 30.5c2.6-2.6 5.2-2.6 7.6 0s5 2.6 7.6 0 5-2.6 7.6 0" fill="none" stroke="${C.orange}" stroke-width="2.8" stroke-linecap="round"/></svg>`;

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// *phrase* becomes <em>: orange in headlines, bold navy in body text. Newlines become <br>.
const md = (s = '') =>
  esc(s)
    // keep hyphenated words like 20-minute on one line
    .replace(/(\S+-\S+)/g, '<span class="nw">$1</span>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');

const css = (assets) => `
@font-face{font-family:'Bricolage Grotesque';src:url('${assets.base}assets/fonts/bricolage-grotesque-latin-wght.woff2') format('woff2');font-weight:200 800}
@font-face{font-family:'Inter';src:url('${assets.base}assets/fonts/inter-latin-wght.woff2') format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%}
body{background:${C.cream};color:${C.navy};font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.slide{width:100%;height:100%;display:flex;flex-direction:column;padding:72px 80px 0}
.top{display:flex;justify-content:space-between;align-items:center;height:56px;flex:none}
.brand{display:flex;align-items:center;gap:16px;font-family:'Bricolage Grotesque';font-weight:800;font-size:30px;letter-spacing:-.01em}
.mark{width:52px;height:52px}
.count{font-weight:600;font-size:26px;color:${C.slateSoft};letter-spacing:.04em}
.main{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding:40px 0 56px;overflow:hidden}
.stripe{height:16px;background:${C.orange};margin:0 -80px;flex:none}
.eyebrow{font-weight:600;font-size:30px;letter-spacing:.06em;text-transform:uppercase;color:${C.rust};margin-bottom:32px}
.title{font-family:'Bricolage Grotesque';font-weight:800;line-height:1;letter-spacing:-.025em}
.title em{font-style:normal;color:${C.orange}}
.nw{white-space:nowrap}
.sub{font-size:38px;line-height:1.45;color:${C.slate};margin-top:40px;max-width:880px}
.body{font-size:42px;line-height:1.5;color:${C.slate};margin-top:36px}
.body em,.sub em,li em{font-style:normal;font-weight:700;color:${C.navy}}
.num{font-family:'Bricolage Grotesque';font-weight:800;font-size:120px;line-height:1;color:${C.orange};margin-bottom:24px}
ul.items{list-style:none;margin-top:44px;display:flex;flex-direction:column;gap:28px}
ul.items li{display:flex;gap:24px;align-items:flex-start;font-size:42px;line-height:1.4;color:${C.slate}}
ul.items li svg{flex:none;width:48px;height:48px;margin-top:2px}
.card{background:${C.white};border:2px solid ${C.sand};border-radius:20px;padding:40px 44px}
.card.mist{background:${C.mist};border-color:${C.mist}}
.label{display:inline-block;font-weight:700;font-size:24px;letter-spacing:.06em;text-transform:uppercase;padding:10px 22px;border-radius:999px;margin-bottom:22px}
.label.quiet{background:${C.fog};color:${C.navy}}
.label.strong{background:${C.navy};color:${C.white}}
.prompt{font-size:34px;line-height:1.5;color:${C.navy}}
.prompt .slot{color:${C.rust};font-weight:600}
.note{font-size:30px;line-height:1.45;color:${C.slateSoft};margin-top:32px}
.quote{font-size:34px;line-height:1.5;color:${C.navy}}
.stack{display:flex;flex-direction:column;gap:28px;margin-top:36px}
.photo-wrap{display:flex;gap:56px;align-items:center;margin-top:8px}
.photo{width:420px;height:525px;border-radius:20px;object-fit:cover;flex:none}
/* closing slide on navy */
.slide.inverse{background:${C.navy};color:${C.white}}
.inverse .brand{color:${C.white}}
.inverse .count{color:${C.fog}}
.inverse .title{color:${C.white}}
.inverse .title em{color:${C.orange}}
.inverse .sub{color:${C.fog}}
.url{font-family:'Bricolage Grotesque';font-weight:800;font-size:60px;letter-spacing:-.01em;margin-top:72px}
.langs{font-size:32px;color:${C.peach};margin-top:24px;font-weight:500}
`;

const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="${C.orange}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.7 2.7L16 9.8"/></svg>`;

const CROSS = `<svg viewBox="0 0 24 24" fill="none" stroke="${C.rust}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 9l6 6M15 9l-6 6"/></svg>`;

// Shrinks each .fit headline in steps until the slide's main area no longer overflows.
const FIT = `<script>
window.fitText = () => {
  const main = document.querySelector('.main');
  for (const el of document.querySelectorAll('.fit')) {
    let size = Number(el.dataset.max);
    const min = Number(el.dataset.min || 56);
    el.style.fontSize = size + 'px';
    while (main.scrollHeight > main.clientHeight && size > min) {
      size -= 4;
      el.style.fontSize = size + 'px';
    }
  }
};
</script>`;

// [placeholders] in prompts are highlighted so people see what to fill in.
const promptText = (s) => md(s).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');

const title = (s, max = 112, min = 64) => `<h1 class="title fit" data-max="${max}" data-min="${min}">${md(s)}</h1>`;

const CTA_SUB = 'And save this one for later.';

const bodies = {
  cover: (s) => `
    ${s.eyebrow ? `<p class="eyebrow">${md(s.eyebrow)}</p>` : ''}
    ${title(s.title, s.size || 124, 72)}
    ${s.sub ? `<p class="sub">${md(s.sub)}</p>` : ''}`,

  photo: (s, ctx) => `
    ${s.eyebrow ? `<p class="eyebrow">${md(s.eyebrow)}</p>` : ''}
    ${title(s.title, s.size || 100, 64)}
    <div class="photo-wrap" style="margin-top:48px">
      <img class="photo" src="${ctx.assets.base}${esc(s.photo)}" alt="">
      ${s.sub ? `<p class="sub" style="margin-top:0">${md(s.sub)}</p>` : ''}
    </div>`,

  point: (s) => `
    ${s.num ? `<p class="num">${esc(s.num)}</p>` : ''}
    ${title(s.title, s.size || 96, 56)}
    ${s.body ? `<p class="body"${s.lang ? ` lang="${esc(s.lang)}"` : ''}>${md(s.body)}</p>` : ''}`,

  list: (s) => `
    ${s.eyebrow ? `<p class="eyebrow">${md(s.eyebrow)}</p>` : ''}
    ${title(s.title, s.size || 96, 56)}
    <ul class="items">${s.items.map((t) => `<li>${s.icon === 'no' ? CROSS : CHECK}<span>${md(t)}</span></li>`).join('')}</ul>`,

  prompt: (s) => `
    ${s.eyebrow ? `<p class="eyebrow">${md(s.eyebrow)}</p>` : ''}
    ${s.title ? title(s.title, s.size || 72, 52) : ''}
    <div class="card" style="margin-top:36px">
      <span class="label strong">${esc(s.label || 'Copy this prompt')}</span>
      <p class="prompt">${promptText(s.prompt)}</p>
    </div>
    ${s.note ? `<p class="note">${md(s.note)}</p>` : ''}`,

  compare: (s) => `
    ${s.title ? title(s.title, s.size || 72, 52) : ''}
    <div class="stack">
      ${s.context ? `<div class="card mist"><span class="label quiet">${esc(s.contextLabel || 'The review')}</span><p class="quote">${md(s.context)}</p></div>` : ''}
      ${s.before ? `<div class="card mist"><span class="label quiet">${esc(s.beforeLabel || 'Before')}</span><p class="quote">${md(s.before)}</p></div>` : ''}
      ${s.after ? `<div class="card"><span class="label strong">${esc(s.afterLabel || 'After')}</span><p class="quote">${md(s.after)}</p></div>` : ''}
    </div>
    ${s.note ? `<p class="note">${md(s.note)}</p>` : ''}`,

  // Closing slide: a quiet sign-off, not a sales pitch. "sub": "" leaves the small line out.
  cta: (s) => `
    ${title(s.title || 'Found this useful? *Follow* for more.', s.size || 104, 64)}
    ${(s.sub ?? CTA_SUB) ? `<p class="sub">${md(s.sub ?? CTA_SUB)}</p>` : ''}
    <p class="url">wickedsimpleai.com</p>
    <p class="langs"><span lang="es">Hablo español</span> · <span lang="pt">Falo português</span></p>`,

  'reel-cover': (s) => `
    ${s.eyebrow ? `<p class="eyebrow">${md(s.eyebrow)}</p>` : ''}
    ${title(s.title, s.size || 132, 80)}
    ${s.sub ? `<p class="sub">${md(s.sub)}</p>` : ''}`,
};

// Reel screens: one line of text per screen, stitched into a video by render.mjs.
bodies['reel-screen'] = bodies['reel-cover'];
bodies['reel-end'] = bodies.cta;

export function renderSlide(slide, ctx) {
  const body = bodies[slide.type];
  if (!body) throw new Error(`Unknown slide type "${slide.type}" in post ${ctx.post.id}`);
  const inverse = slide.type === 'cta' || slide.type === 'reel-end';
  const reel = slide.type.startsWith('reel');
  const showCount = ctx.total > 1 && !reel;
  // On the navy closing slide the mark stays off (brand rule: keep the mark off navy grounds).
  const brand = inverse
    ? `<div class="brand">Wicked Simple AI</div>`
    : `<div class="brand">${MARK}<span>Wicked Simple AI</span></div>`;
  // Reel covers keep everything inside the centre 1080 x 1350 so the profile grid crop shows it all.
  const pad = reel ? 'padding:285px 80px 285px' : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css(ctx.assets)}</style>${FIT}</head>
<body><div class="slide${inverse ? ' inverse' : ''}" style="${pad}">
  <div class="top">${brand}${showCount ? `<span class="count">${ctx.index} / ${ctx.total}</span>` : ''}</div>
  <div class="main">${body(slide, ctx)}</div>
  ${inverse || reel ? '' : '<div class="stripe"></div>'}
</div></body></html>`;
}
