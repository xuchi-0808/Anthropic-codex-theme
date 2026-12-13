// Generates the bilingual landing site in docs/ from share/*.txt
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { desktopSizes, serifThemes, shareThemes } from '../src/theme-spec.mjs';

const BASE = 'https://xuchi-0808.github.io/Anthropic-codex-theme/';
const REPO = 'https://github.com/xuchi-0808/Anthropic-codex-theme';
const noto = 'https://github.com/notofonts/noto-cjk/tree/main/Serif/OTF/SimplifiedChinese';
const { sansFontSize, codeFontSize } = desktopSizes;
const themes = [
  ['Anthropic', 'claude-desktop-light', 'claude-desktop-dark', 'anthropic', '#F8F6F1', '#1E1D1B', '#CA7554'],
  ['Catppuccin', 'catppuccin-latte', 'catppuccin-mocha', 'catppuccin', '#EFF1F5', '#1E1E2E', '#FAB387'],
  ['Nord', 'nord-light', 'nord-dark', 'nord', '#ECEFF4', '#2E3440', '#88C0D0'],
  ['Tokyo Night', 'tokyo-night-light', 'tokyo-night-dark', 'tokyo-night', '#E1E2E7', '#1A1B26', '#7AA2F7'],
  ['Gruvbox', 'gruvbox-light', 'gruvbox-dark', 'gruvbox', '#FBF1C7', '#282828', '#FE8019'],
  ['One Dark / Light', 'one-light', 'one-dark', 'one-dark', '#FAFAFA', '#282C34', '#61AFEF'],
];
const esc = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const imports = new Map(shareThemes.map(({ slug }) => {
  const text = fs.readFileSync(`share/${slug}.txt`, 'utf8').trim();
  return [slug, esc(text)];
}));
const T = {
  en: {
    lang: 'en', path: '', other: 'zh/index.html', otherLabel: '中文',
    title: 'Claude Desktop Serif for Codex | Anthropic Codex Theme',
    desc: 'Preview light and dark Codex themes with serif text in the sidebar and chat. Copy either theme for Codex desktop.',
    sub: 'Preview the fonts available on this computer. The sidebar and chat prefer Charter for English and Songti SC for Chinese.',
    cta: { light: 'Copy light theme', dark: 'Copy dark theme' },
    how: 'Import in Codex',
    steps: [
      'Copy the light theme. In <b>Settings → Appearance</b>, choose <b>Import</b> under Light Theme and paste.',
      'Copy the dark theme and import it under <b>Dark Theme</b>. The two appearances are saved separately.',
      `Set <b>UI font size</b> to ${sansFontSize} px and <b>Code font size</b> to ${codeFontSize} px. Leave Code font on System.`
    ],
    gallery: 'Other themes', light: 'Light', dark: 'Dark', copy: 'Copy', copied: 'Copied',
    manual: 'Select and copy the theme text manually',
    before: 'Before and after', beforeL: 'Codex default', afterL: 'With Anthropic theme',
    fonts: `Missing a Chinese serif font? Enable Songti SC in Font Book on macOS, or install <a href="${noto}">Noto Serif CJK SC</a>. Reopen Codex after installing fonts.`,
    foot: 'Open source under MIT. Not affiliated with Anthropic or OpenAI.',
  },
  zh: {
    lang: 'zh-CN', path: 'zh/', other: '../index.html', otherLabel: 'English',
    title: 'Claude Desktop Serif | Codex 中英文衬线主题',
    desc: '预览并复制 Codex 桌面端的浅色和深色主题，让侧边栏和聊天正文都使用衬线字体。',
    sub: '预览使用这台电脑上的字体。侧边栏和聊天正文的中文优先用宋体，英文优先用 Charter。',
    cta: { light: '复制浅色主题', dark: '复制深色主题' },
    how: '导入到 Codex',
    steps: [
      '复制浅色主题，在 <b>Settings → Appearance</b> 的 Light Theme 下点 <b>Import</b>，粘贴并确认。',
      '复制深色主题，在 <b>Dark Theme</b> 下单独导入。这样切换外观时也能用上衬线字体。',
      `把 <b>UI font size</b> 设为 ${sansFontSize} px，<b>Code font size</b> 设为 ${codeFontSize} px。代码字体使用 System。`
    ],
    gallery: '其他主题', light: '浅色', dark: '深色', copy: '复制', copied: '已复制',
    manual: '请选择并手动复制主题文本',
    before: '换前换后', beforeL: 'Codex 默认', afterL: '换上 Anthropic 主题',
    fonts: `如果中文没有显示为衬线字体，可在 macOS「字体册」中启用宋体，或安装 <a href="${noto}">Noto Serif CJK SC</a>，再重新打开 Codex。`,
    foot: 'MIT 开源。与 Anthropic、OpenAI 没有任何关联。',
  },
};
function page(L) {
  const r = L.path ? '../' : '';
  const url = BASE + L.path;
  const previews = serifThemes.map(({ slug, data }) => {
    const { surface, ink, fonts } = data.theme;
    return `
    <article class="sample" style="background:${surface};color:${ink};font-family:${esc(fonts.ui)}">
      <h2>${L[data.variant]}</h2>
      <div style="font-family:${esc(fonts.content)}">
        <p lang="zh-CN">窗外的雨停了，天边露出一弯新月。</p>
        <p lang="en">The rain has stopped. A crescent moon appears.</p>
      </div>
      <code>print("Hello, Codex!")</code>
      <button data-s="${imports.get(slug)}">${L.cta[data.variant]}</button>
    </article>`;
  }).join('');
  const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Anthropic Codex Theme', applicationCategory: 'DeveloperApplication', operatingSystem: 'macOS, Windows, Linux', description: L.desc, url, inLanguage: L.lang, license: 'https://opensource.org/licenses/MIT', codeRepository: REPO, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } };
  const cards = themes.map(([n, l, d, shot, sl, sd, ac]) => `
      <article class="card">
        <img src="${r}assets/codex_${shot}.jpg" alt="${n} theme in Codex" loading="lazy">
        <div class="meta"><h3><span class="dot" style="background:${ac}"></span>${n}</h3>
          <div class="btns">
            <button data-s="${imports.get(l)}"><i style="background:${sl}"></i>${L.light} · ${L.copy}</button>
            <button data-s="${imports.get(d)}"><i style="background:${sd}"></i>${L.dark} · ${L.copy}</button>
          </div></div>
      </article>`).join('');
  return `<!doctype html>
<html lang="${L.lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${L.title}</title>
<meta name="description" content="${esc(L.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${BASE}">
<link rel="alternate" hreflang="zh-CN" href="${BASE}zh/">
<link rel="alternate" hreflang="x-default" href="${BASE}">
<meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(L.title)}"><meta property="og:description" content="${esc(L.desc)}">
<meta property="og:image" content="${BASE}assets/og.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F8F6F1">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='13' fill='%23CA7554'/></svg>">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{--bg:#F8F6F1;--ink:#38342E;--soft:#6B6459;--ac:#CA7554;--card:#FFFDF9;--line:#E8E2D6;--serif:${serifThemes[0].data.theme.fonts.ui}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.6 "DM Sans",ui-sans-serif,system-ui,-apple-system,"PingFang SC","Noto Sans SC",sans-serif}
a{color:#934328}.wrap{max-width:1120px;margin:0 auto;padding:0 28px}
nav{display:flex;justify-content:space-between;align-items:center;padding:26px 0}nav b{font-size:18px}nav a{text-decoration:none;color:var(--ink);margin-left:22px;font-size:16px}
.hero{padding:40px 0 0;border-top:1px solid var(--line)}
h1{font:400 clamp(36px,6.6vw,76px)/1.08 var(--serif);margin:0 0 18px;letter-spacing:-.025em}
.sub{color:var(--soft);max-width:75ch;margin:0 0 32px}
.previews{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border:1px solid #d5ccbd;border-radius:16px;overflow:hidden}
.sample{padding:clamp(22px,3vw,40px);font-size:${sansFontSize}px;line-height:1.7}
.sample h2{font:inherit;font-size:28px;margin:0 0 14px}
.sample p{margin:0 0 4px;text-wrap:balance}
.sample code{display:block;width:fit-content;margin:18px 0 32px;padding:5px 10px;border-radius:6px;background:color-mix(in srgb,currentColor 7%,transparent);font:${codeFontSize}px/1.6 ui-monospace,"SFMono-Regular","SF Mono",Menlo,Consolas,"Liberation Mono",monospace}
.sample button{border:0;background:#934328;color:#fff;font:600 15px/1.5 system-ui;cursor:pointer;border-radius:9px;padding:11px 20px}
.sample:last-child button{background:#efac8e;color:#321b11}
.sample button:hover{filter:brightness(1.12)}
:focus-visible{outline:3px solid var(--ac);outline-offset:4px}
section{padding:52px 0 12px}h2{font:400 clamp(28px,4vw,40px)/1.2 var(--serif);margin:0 0 24px}
ol.steps{padding:0 0 0 22px;display:grid;gap:8px;font-size:16px}
ol.steps li{padding-left:6px}
ol.steps li::marker{font-weight:600;color:#934328}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:26px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden}.card img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top left;display:block;border-bottom:1px solid var(--line)}
.meta{padding:20px 22px 24px}.meta h3{margin:0 0 14px;font-size:21px;font-weight:600}.dot{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:10px}
.btns{display:flex;gap:10px;flex-wrap:wrap}.btns button{font:inherit;font-size:15px;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:9px 14px;cursor:pointer;color:var(--ink)}
.btns button:hover{border-color:var(--ac)}.btns i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:8px;border:1px solid #0002;vertical-align:-1px}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:24px}.ba figure{margin:0}.ba img{width:100%;border-radius:14px;border:1px solid var(--line)}.ba figcaption{color:var(--soft);margin-top:10px;font-size:16px}
@media(max-width:760px){
  .previews,.ba{grid-template-columns:1fr}
  .wrap{padding:0 18px}
  nav{flex-wrap:wrap;gap:10px;padding:18px 0}
  nav b{font-size:16px}
  nav a{margin:0 0 0 12px;font-size:14px}
  nav a:first-child{margin-left:0}
  .hero{padding-top:28px}
  .sub{font-size:16px;margin-bottom:22px}
  .sample code{margin:12px 0 20px}
}
.note{color:var(--soft);font-size:17px}footer{padding:48px 0 64px;color:var(--soft);font-size:15px;border-top:1px solid var(--line)}
.toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 18px;border-radius:10px;pointer-events:none}
.toast:empty{display:none}
.manual{display:block;max-width:100%;width:100%;margin-top:12px;font:13px/1.5 monospace}
</style>
</head>
<body>
<div class="wrap">
<nav><b>Anthropic Codex Theme</b><div><a href="${REPO}">GitHub</a><a href="${L.other}" hreflang="${L.lang === 'en' ? 'zh-CN' : 'en'}">${L.otherLabel}</a></div></nav>
<header class="hero">
  <h1>Claude Desktop Serif</h1><p class="sub">${L.sub}</p>
  <div class="previews">${previews}</div>
</header>
<section><h2>${L.how}</h2><ol class="steps">${L.steps.map((step) => `<li>${step}</li>`).join('')}</ol><p class="note">${L.fonts}</p></section>
<section><h2>${L.gallery}</h2><div class="grid">${cards}</div></section>
<section><h2>${L.before}</h2><div class="ba"><figure><img src="${r}assets/codex_default.jpg" alt="${L.beforeL}" loading="lazy"><figcaption>${L.beforeL}</figcaption></figure><figure><img src="${r}assets/codex_anthropic.jpg" alt="${L.afterL}" loading="lazy"><figcaption>${L.afterL}</figcaption></figure></div></section>
<footer>${L.foot} · <a href="${REPO}">GitHub</a></footer>
</div>
<div class="toast" role="status"></div>
<script>
const toast = document.querySelector('.toast');
let toastTimer;
for (const button of document.querySelectorAll('[data-s]')) {
  button.addEventListener('click', async () => {
    clearTimeout(toastTimer);
    toast.textContent = '';
    document.querySelector('.manual')?.remove();
    try {
      await navigator.clipboard.writeText(button.dataset.s);
    } catch {
      const field = document.createElement('textarea');
      field.className = 'manual';
      field.readOnly = true;
      field.value = button.dataset.s;
      field.setAttribute('aria-label', '${L.manual}');
      button.after(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand?.('copy');
      } catch {
        copied = false;
      }
      if (!copied) {
        toast.textContent = '${L.manual}';
        return;
      }
      field.remove();
      button.focus();
    }
    toast.textContent = '${L.copied}';
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 1600);
  });
}
</script>
</body></html>
`;
}
const check = process.argv.includes('--check');
if (!check) {
  fs.mkdirSync('docs/zh', { recursive: true });
  fs.mkdirSync('docs/assets', { recursive: true });
  for (const name of fs.readdirSync('screenshots')) {
    fs.copyFileSync(`screenshots/${name}`, `docs/assets/${name}`);
  }
}

function emit(path, content) {
  if (check) {
    const actual = fs.readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
    assert.ok(actual === content, `${path} is out of date. Run npm run build.`);
  } else {
    fs.writeFileSync(path, content);
  }
}

const expected = [...imports.values()].sort();
const featured = serifThemes.map(({ slug }) => imports.get(slug));
for (const language of Object.values(T)) {
  const html = page(language);
  const buttons = Array.from(html.matchAll(/<button data-s="([^"]+)"/g), match => match[1]);
  assert.deepEqual(buttons.slice(0, 2), featured, `${language.lang}: feature Serif Light and Dark first`);
  assert.deepEqual(buttons.sort(), expected, `${language.lang}: include every theme exactly once`);
  emit(`docs/${language.path}index.html`, html);
}
emit('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', 'zh/'].map((path) => `  <url><loc>${BASE}${path}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${BASE}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${BASE}zh/"/></url>`).join('\n')}
</urlset>
`);
emit('docs/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
emit('docs/.nojekyll', '');
console.log(`${check ? 'Verified' : 'Built'} both pages with ${expected.length} copy buttons each.`);
