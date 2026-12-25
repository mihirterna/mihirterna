import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const assetsDir = path.join(root, 'assets');
const shotsDir = path.join(assetsDir, 'screenshots');

fs.mkdirSync(assetsDir, { recursive: true });

const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`;

const themes = {
  dark: {
    bg: '#161b22',
    bgAlt: '#0d1117',
    bgChip: '#21262d',
    border: '#30363d',
    borderSubtle: '#21262d',
    text: '#e6edf3',
    muted: '#8b949e',
    dim: '#6e7681',
    amber: '#f59e0b',
    amberText: '#fbbf24',
    amberSoft: '#2d220e',
    amberBorder: '#6e4f16',
    blue: '#58a6ff',
    blueSoft: '#12263f',
    blueBorder: '#1f4e87',
    cyan: '#39c5cf',
    green: '#3fb950',
    greenSoft: '#12291c',
    greenBorder: '#235c35',
    orange: '#f97316',
    slate: '#7c93b0',
    barOff: '#272e37',
    rail: '#30363d',
    monoBadgeBg: '#0d1117',
    shotBorder: '#30363d',
  },
  light: {
    bg: '#f6f8fa',
    bgAlt: '#ffffff',
    bgChip: '#eaeef2',
    border: '#d0d7de',
    borderSubtle: '#d8dee4',
    text: '#1f2328',
    muted: '#57606a',
    dim: '#6e7781',
    amber: '#b45309',
    amberText: '#92400e',
    amberSoft: '#fef3c7',
    amberBorder: '#f5c76b',
    blue: '#0969da',
    blueSoft: '#ddf4ff',
    blueBorder: '#80ccff',
    cyan: '#0891b2',
    green: '#1a7f37',
    greenSoft: '#dafbe1',
    greenBorder: '#82cf9a',
    orange: '#c2410c',
    slate: '#546e8a',
    barOff: '#dce1e6',
    rail: '#d0d7de',
    monoBadgeBg: '#ffffff',
    shotBorder: '#d0d7de',
  },
};

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function readDataUri(filename) {
  const buf = fs.readFileSync(path.join(shotsDir, filename));
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

const gpShot = readDataUri('greetprompt.jpg');
const mdShot = readDataUri('mandate.jpg');

function svgWrap(w, h, title, body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>${defs ? `\n  <defs>${defs}\n  </defs>` : ''}
${body}
</svg>\n`;
}

// Row 1 Left: Hero Card (492 x 196; visual card 479px + 12px transparent right gutter)
function renderHero(t, name) {
  const defs = `
    <linearGradient id="heroAvatarGrad-${name}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.amber}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${t.blue}" stop-opacity="0.22"/>
    </linearGradient>`;
  const body = `  <rect x="0.75" y="0.75" width="478.5" height="194.5" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2"/>

  <!-- Monogram avatar -->
  <circle cx="48" cy="48" r="24" fill="url(#heroAvatarGrad-${name})" stroke="${t.border}" stroke-width="1.2"/>
  <text x="48" y="55" font-family="${SANS}" font-size="22" font-weight="700" text-anchor="middle" fill="${t.text}">M</text>
  <circle cx="65" cy="64" r="5" fill="${t.amber}" stroke="${t.bg}" stroke-width="2"/>

  <!-- Name + handle -->
  <text x="84" y="44" font-family="${SANS}" font-size="22" font-weight="700" letter-spacing="-0.3" fill="${t.text}">Mihir Kulkarni</text>
  <text x="245" y="44" font-family="${MONO}" font-size="13" fill="${t.muted}">@mihirterna</text>

  <!-- Role pill -->
  <rect x="84" y="53" width="224" height="22" rx="11" fill="${t.amberSoft}" stroke="${t.amberBorder}" stroke-width="1"/>
  <text x="196" y="68" font-family="${SANS}" font-size="11.5" font-weight="600" text-anchor="middle" fill="${t.amberText}">Full-Stack &amp; AI Product Engineer</text>

  <!-- Summary -->
  <text x="24" y="106" font-family="${SANS}" font-size="13.5" fill="${t.muted}">Shipping AI-powered web products, interactive Next.js</text>
  <text x="24" y="126" font-family="${SANS}" font-size="13.5" fill="${t.muted}">experiences, and clean Java / Spring Boot backends.</text>

  <!-- Single contact pill: LinkedIn only -->
  <rect x="24" y="146" width="124" height="32" rx="8" fill="${t.bgAlt}" stroke="${t.border}" stroke-width="1"/>
  <rect x="36" y="154" width="16" height="16" rx="3" fill="${t.blue}"/>
  <text x="44" y="166" font-family="${SANS}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">in</text>
  <text x="61" y="166.5" font-family="${SANS}" font-size="12.5" font-weight="600" fill="${t.text}">LinkedIn &#8599;</text>`;
  return svgWrap(492, 196, 'Mihir Kulkarni — Full-Stack and AI Product Engineer', body, defs);
}

// Row 1 Right: Core Stack Card (300 x 196; visual card 299px)
function renderStack(t) {
  const chips = [
    { x: 20, y: 54, w: 122, label: 'TypeScript', dot: t.blue },
    { x: 152, y: 54, w: 128, label: 'React', dot: t.cyan },
    { x: 20, y: 92, w: 122, label: 'Next.js 16', dot: t.text },
    { x: 152, y: 92, w: 128, label: 'Java 17', dot: t.amber },
    { x: 20, y: 130, w: 122, label: 'Spring Boot', dot: t.green },
    { x: 152, y: 130, w: 128, label: 'Workers AI', dot: t.orange },
  ];
  const chipSvg = chips
    .map(
      (c) => `  <rect x="${c.x}" y="${c.y}" width="${c.w}" height="30" rx="8" fill="${t.bgAlt}" stroke="${t.border}" stroke-width="1"/>
  <circle cx="${c.x + 15}" cy="${c.y + 15}" r="4.2" fill="${c.dot}"/>
  <text x="${c.x + 28}" y="${c.y + 19.5}" font-family="${SANS}" font-size="12.5" font-weight="500" fill="${t.text}">${esc(c.label)}</text>`
    )
    .join('\n');

  const body = `  <rect x="0.6" y="0.75" width="298.6" height="194.5" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2"/>

  <!-- Layers icon + title -->
  <g transform="translate(20, 22)" fill="none" stroke="${t.muted}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="9 2 16 6 9 10 2 6 9 2"/>
    <polyline points="2 10 9 14 16 10"/>
    <polyline points="2 14 9 18 16 14"/>
  </g>
  <text x="45" y="37" font-family="${SANS}" font-size="15.5" font-weight="600" fill="${t.text}">Core Stack</text>

${chipSvg}

  <text x="20" y="178" font-family="${MONO}" font-size="10.8" fill="${t.dim}">Hono · Tailwind · Framer Motion · CI/CD</text>`;
  return svgWrap(300, 196, 'Core Tech Stack', body);
}

// Row 2 Cards (Left: 402x286 with 12px right gutter -> 389px card; Right: 390x286 -> 389px card)
function renderProjectCard({ t, totalW, cardW, id, title, pillText, pillBg, pillBorder, pillColor, subtitle, footer, shot }) {
  const imgX = 16;
  const imgY = 66;
  const imgW = cardW - 32; // 357px
  const imgH = 189; // matches 720x382 aspect ratio cleanly
  const defs = `
    <clipPath id="clip-${id}">
      <rect x="${imgX}" y="${imgY}" width="${imgW}" height="${imgH}" rx="10"/>
    </clipPath>`;
  const pillX = title.length > 9 ? 136 : 104;
  const body = `  <rect x="0.75" y="0.75" width="${cardW}.5" height="284.5" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2"/>

  <!-- Header -->
  <text x="16" y="32" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="-0.2" fill="${t.text}">${esc(title)}</text>
  <rect x="${pillX}" y="17" width="54" height="20" rx="10" fill="${pillBg}" stroke="${pillBorder}" stroke-width="1"/>
  <circle cx="${pillX + 11}" cy="27" r="3" fill="${pillColor}"/>
  <text x="${pillX + 32}" y="31" font-family="${MONO}" font-size="10.5" font-weight="600" text-anchor="middle" fill="${pillColor}">${esc(pillText)}</text>
  <text x="${cardW - 18}" y="31" font-family="${SANS}" font-size="15" text-anchor="end" fill="${t.muted}">&#8599;</text>

  <!-- Subtitle -->
  <text x="16" y="52" font-family="${SANS}" font-size="12" fill="${t.muted}">${esc(subtitle)}</text>

  <!-- Real live screenshot -->
  <rect x="${imgX - 0.5}" y="${imgY - 0.5}" width="${imgW + 1}" height="${imgH + 1}" rx="10.5" fill="${t.bgAlt}" stroke="${t.shotBorder}" stroke-width="1"/>
  <image x="${imgX}" y="${imgY}" width="${imgW}" height="${imgH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-${id})" href="${shot}"/>

  <!-- Footer -->
  <text x="16" y="273" font-family="${MONO}" font-size="11" fill="${t.dim}">${esc(footer)}</text>`;
  return svgWrap(totalW, 286, `${title} — ${subtitle}`, body, defs);
}

// Row 3 Left: Inventory API (402x108 -> 389px visual card + 12px gutter)
function renderInventory(t) {
  const body = `  <rect x="0.75" y="0.75" width="389.5" height="106.5" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2"/>

  <!-- API brackets icon -->
  <g transform="translate(18, 18)" fill="none" stroke="${t.muted}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5 3c-2 0-2 2-2 4s-1 2-2 2c1 0 2 0 2 2s0 4 2 4"/>
    <path d="M13 3c2 0 2 2 2 4s1 2 2 2c-1 0-2 0-2 2s0 4-2 4"/>
  </g>
  <text x="43" y="32" font-family="${SANS}" font-size="15.5" font-weight="700" fill="${t.text}">Inventory Valuation API</text>
  <rect x="234" y="17" width="66" height="20" rx="10" fill="${t.bgAlt}" stroke="${t.border}" stroke-width="1"/>
  <text x="267" y="30.5" font-family="${MONO}" font-size="10" font-weight="600" text-anchor="middle" fill="${t.muted}">BACKEND</text>
  <text x="372" y="31" font-family="${SANS}" font-size="14" text-anchor="end" fill="${t.muted}">&#8599;</text>

  <text x="18" y="56" font-family="${SANS}" font-size="12.5" fill="${t.muted}">Java 17 · Spring Boot 3.2 · Spring Data JPA · H2</text>

  <!-- Endpoint pill -->
  <rect x="18" y="68" width="218" height="24" rx="6" fill="${t.monoBadgeBg}" stroke="${t.border}" stroke-width="1"/>
  <rect x="23" y="72" width="34" height="16" rx="4" fill="${t.blueSoft}"/>
  <text x="40" y="83.5" font-family="${MONO}" font-size="10" font-weight="700" text-anchor="middle" fill="${t.blue}">GET</text>
  <text x="65" y="84" font-family="${MONO}" font-size="11.5" fill="${t.text}">/api/inventory/value</text>
  <text x="372" y="84" font-family="${MONO}" font-size="11" text-anchor="end" fill="${t.dim}">Sep 2025</text>`;
  return svgWrap(402, 108, 'Inventory Valuation API — Java 17 and Spring Boot 3.2', body);
}

// Row 3 Right: 5 Merged OSS PRs (390x108 -> 389px visual card)
function renderOss(t) {
  const body = `  <rect x="0.6" y="0.75" width="388.6" height="106.5" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2"/>

  <!-- Git merge icon -->
  <g transform="translate(18, 17)" fill="none" stroke="${t.green}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="5" cy="4" r="2.2"/>
    <circle cx="5" cy="14" r="2.2"/>
    <circle cx="14" cy="12" r="2.2"/>
    <line x1="5" y1="6.2" x2="5" y2="11.8"/>
    <path d="M5 6.5c0 4 4.5 5.5 6.8 5.5"/>
  </g>
  <text x="43" y="32" font-family="${SANS}" font-size="15.5" font-weight="700" fill="${t.green}">5 Merged OSS PRs</text>
  <rect x="190" y="17" width="60" height="20" rx="10" fill="${t.greenSoft}" stroke="${t.greenBorder}" stroke-width="1"/>
  <text x="220" y="30.5" font-family="${MONO}" font-size="10" font-weight="600" text-anchor="middle" fill="${t.green}">MERGED</text>
  <text x="372" y="31" font-family="${SANS}" font-size="14" text-anchor="end" fill="${t.muted}">&#8599;</text>

  <text x="18" y="56" font-family="${MONO}" font-size="11.5" fill="${t.text}">eclipse-jkube · asyncapi/cli · Quelea</text>
  <text x="18" y="84" font-family="${MONO}" font-size="11.5" fill="${t.muted}">starlink-outages · CoronaApiInJava</text>
  <text x="372" y="84" font-family="${MONO}" font-size="11" text-anchor="end" fill="${t.dim}">Oct 2021</text>`;
  return svgWrap(390, 108, 'Open Source — 5 Merged Upstream Pull Requests', body);
}

// Row 4: Full-width Active-Milestone Timeline Ribbon (792 x 176) — NO employment role
function renderTimeline(t, name) {
  const milestones = [
    {
      x: 74,
      date: '2017–18',
      label: 'Java & Android',
      sub: 'Terna TPC · localCloud',
      color: t.slate,
      glow: false,
      bars: [
        { h: 10, on: true },
        { h: 16, on: true },
        { h: 12, on: true },
        { h: 20, on: true },
        { h: 14, on: true },
      ],
    },
    {
      x: 203,
      date: '2018–19',
      label: 'myCloudSite',
      sub: 'React · Express · Flutter',
      color: t.blue,
      glow: false,
      bars: [
        { h: 14, on: true },
        { h: 9, on: true },
        { h: 18, on: true },
        { h: 11, on: true },
      ],
    },
    {
      x: 332,
      date: 'Oct 2021',
      label: '5 OSS PRs',
      sub: 'JKube · AsyncAPI · Quelea',
      color: t.green,
      glow: true,
      bars: [
        { h: 6, on: false },
        { h: 10, on: false },
        { h: 30, on: true },
        { h: 6, on: false },
      ],
    },
    {
      x: 461,
      date: 'Sep 2025',
      label: 'Spring API',
      sub: 'Inventory Valuation',
      color: t.slate,
      glow: false,
      bars: [
        { h: 6, on: false },
        { h: 16, on: true },
        { h: 6, on: false },
      ],
    },
    {
      x: 590,
      date: 'Nov–Dec 2025',
      label: 'Mandate',
      sub: 'Next.js 16 Game',
      color: t.blue,
      glow: true,
      bars: [
        { h: 6, on: false },
        { h: 24, on: true },
        { h: 12, on: true },
      ],
    },
    {
      x: 718,
      date: 'Sep–Oct 2026',
      label: 'GreetPrompt',
      sub: 'AI SaaS · 6 PRs',
      color: t.amber,
      glow: true,
      bars: [
        { h: 6, on: false },
        { h: 16, on: true },
        { h: 38, on: true },
      ],
    },
  ];

  const railY = 104;
  const defs = `
    <linearGradient id="railGrad-${name}" gradientUnits="userSpaceOnUse" x1="74" y1="0" x2="718" y2="0">
      <stop offset="0%" stop-color="${t.slate}"/>
      <stop offset="25%" stop-color="${t.blue}"/>
      <stop offset="50%" stop-color="${t.green}"/>
      <stop offset="78%" stop-color="${t.blue}"/>
      <stop offset="100%" stop-color="${t.amber}"/>
    </linearGradient>`;

  const nodesSvg = milestones
    .map((m) => {
      const barW = 7;
      const gap = 3;
      const totalBarW = m.bars.length * barW + (m.bars.length - 1) * gap;
      const startX = m.x - totalBarW / 2;
      const barsSvg = m.bars
        .map((b, i) => {
          const bx = startX + i * (barW + gap);
          const by = railY - 14 - b.h;
          const fill = b.on ? m.color : t.barOff;
          const opacity = b.on ? '0.95' : '0.7';
          return `    <rect x="${bx}" y="${by}" width="${barW}" height="${b.h}" rx="2" fill="${fill}" opacity="${opacity}"/>`;
        })
        .join('\n');

      const halo = m.glow
        ? `    <circle cx="${m.x}" cy="${railY}" r="11" fill="${m.color}" opacity="0.22"/>\n`
        : '';

      return `${barsSvg}
${halo}    <circle cx="${m.x}" cy="${railY}" r="5.5" fill="${m.color}" stroke="${t.bg}" stroke-width="2"/>
    <text x="${m.x}" y="${railY + 24}" font-family="${MONO}" font-size="11" text-anchor="middle" fill="${m.glow && m.color === t.amber ? t.amberText : t.muted}">${esc(m.date)}</text>
    <text x="${m.x}" y="${railY + 41}" font-family="${SANS}" font-size="13" font-weight="700" text-anchor="middle" fill="${t.text}">${esc(m.label)}</text>
    <text x="${m.x}" y="${railY + 56}" font-family="${SANS}" font-size="10.5" text-anchor="middle" fill="${t.dim}">${esc(m.sub)}</text>`;
    })
    .join('\n');

  const body = `  <rect x="0.75" y="0.75" width="790.5" height="174.5" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2"/>

  <!-- Title & legend -->
  <g transform="translate(20, 20)" fill="none" stroke="${t.muted}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="1 7 4 7 6 2 9 12 11 7 15 7"/>
  </g>
  <text x="42" y="31" font-family="${MONO}" font-size="11.5" font-weight="600" letter-spacing="1.1" fill="${t.muted}">MILESTONE RIBBON  &#183;  2017 &#8212; 2026</text>
  <text x="772" y="31" font-family="${MONO}" font-size="11" text-anchor="end" fill="${t.dim}">bars reflect active months (public repos &amp; merged PRs)</text>

  <!-- Main horizontal rail -->
  <line x1="74" y1="${railY}" x2="718" y2="${railY}" stroke="url(#railGrad-${name})" stroke-width="2.5" stroke-linecap="round"/>

${nodesSvg}`;
  return svgWrap(792, 176, 'Public Project & Open-Source Milestone Ribbon 2017 to 2026', body, defs);
}

for (const [name, t] of Object.entries(themes)) {
  fs.writeFileSync(path.join(assetsDir, `hero-${name}.svg`), renderHero(t, name));
  fs.writeFileSync(path.join(assetsDir, `stack-${name}.svg`), renderStack(t));
  fs.writeFileSync(
    path.join(assetsDir, `card-greetprompt-${name}.svg`),
    renderProjectCard({
      t,
      totalW: 402,
      cardW: 389,
      id: `gp-${name}`,
      title: 'GreetPrompt',
      pillText: 'LIVE',
      pillBg: t.amberSoft,
      pillBorder: t.amberBorder,
      pillColor: t.amber,
      subtitle: 'AI Wishing Cards · Cloudflare Workers AI · Hono',
      footer: 'Sep–Oct 2026  ·  6 merged PRs  ·  greetprompt.com',
      shot: gpShot,
    })
  );
  fs.writeFileSync(
    path.join(assetsDir, `card-mandate-${name}.svg`),
    renderProjectCard({
      t,
      totalW: 390,
      cardW: 389,
      id: `md-${name}`,
      title: 'Mandate',
      pillText: 'LIVE',
      pillBg: t.blueSoft,
      pillBorder: t.blueBorder,
      pillColor: t.blue,
      subtitle: 'Political Strategy Game · Next.js 16 · Motion',
      footer: 'Nov–Dec 2025  ·  React 19  ·  mandate-web.vercel.app',
      shot: mdShot,
    })
  );
  fs.writeFileSync(path.join(assetsDir, `card-inventory-${name}.svg`), renderInventory(t));
  fs.writeFileSync(path.join(assetsDir, `card-oss-${name}.svg`), renderOss(t));
  fs.writeFileSync(path.join(assetsDir, `timeline-ribbon-${name}.svg`), renderTimeline(t, name));
}

console.log('Generated assets in', assetsDir);
for (const f of fs.readdirSync(assetsDir).filter((x) => x.endsWith('.svg')).sort()) {
  console.log(' ', f, fs.statSync(path.join(assetsDir, f)).size, 'bytes');
}
