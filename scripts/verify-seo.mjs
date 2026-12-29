import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const distDir = path.join(projectRoot, 'dist');
const SITE_ORIGIN = 'https://dev.dadg.ru';

const EN_TITLE = 'DADG Labs — Open-Source macOS, Local AI & Developer Tools';
const RU_TITLE = 'DADG Labs — Open-source приложения для macOS, локальный ИИ и инструменты разработчика';
const EN_DESCRIPTION = 'DADG Labs builds open-source macOS apps (ShotSnap, LocalLLMBar), offline Apple Silicon voice dictation (handy-ru-mlx), Check-in car log, and MCP developer tools.';
const RU_DESCRIPTION = 'DADG Labs делает open-source приложения для macOS (ShotSnap, LocalLLMBar), офлайн-диктовку на Apple Silicon (handy-ru-mlx), автодневник Чек-ин и MCP-инструменты.';
const OLD_SLOGANS = [
  'we just build what we enjoy',
  'просто делаем в кайф',
  'Small indie lab building AI tools',
];

const failures = [];
let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) failures.push(message);
}

const decodeEntities = (value) => value
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&amp;/g, '&');

function attrs(tag) {
  const map = {};
  for (const match of tag.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)) {
    map[match[1]] = decodeEntities(match[2]);
  }
  return map;
}

function readMeta(html, attr, key) {
  const re = new RegExp(`<meta\\s+[^>]*${attr}="${key}"[^>]*>`, 'i');
  const match = html.match(re);
  return match ? attrs(match[0]).content ?? null : null;
}

function readCanonical(html) {
  const match = html.match(/<link\s+[^>]*rel="canonical"[^>]*>/i);
  return match ? attrs(match[0]).href ?? null : null;
}

function readHreflangs(html) {
  const map = {};
  for (const match of html.matchAll(/<link\s+[^>]*rel="alternate"[^>]*>/gi)) {
    const tagAttrs = attrs(match[0]);
    if (tagAttrs.hreflang) map[tagAttrs.hreflang] = tagAttrs.href;
  }
  return map;
}

function readTitle(html) {
  const match = html.match(/<title>([\s\S]*?)<\/title>/i);
  return match ? decodeEntities(match[1]) : null;
}

async function readDist(relativePath) {
  try {
    return await readFile(path.join(distDir, relativePath), 'utf8');
  } catch (error) {
    check(false, `Missing ${relativePath}: ${error.message}`);
    return '';
  }
}

function readRootAnchors(html) {
  const open = '<div id="root">';
  const start = html.indexOf(open);
  if (start === -1) return null;
  const contentStart = start + open.length;
  const limits = [html.indexOf('<script', contentStart), html.indexOf('</body>', contentStart)]
    .filter((index) => index !== -1);
  const limit = limits.length > 0 ? Math.min(...limits) : html.length;
  const slice = html.slice(contentStart, limit);
  const closing = slice.lastIndexOf('</div>');
  if (closing === -1) return null;
  const hrefs = new Set();
  for (const match of slice.slice(0, closing).matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)) {
    hrefs.add(decodeEntities(match[1]));
  }
  return hrefs;
}

function verifyPage({ file, locale, title, description, canonical, names, hrefs }) {
  const html = htmlCache[file] ?? '';
  check(html.trim().length > 0, `${file}: HTML file is empty`);
  if (!html.trim()) return;

  check(/<div id="root">\s*\S/.test(html) && !/<div id="root">\s*<\/div>/.test(html), `${file}: #root is empty`);

  const h1 = html.match(/<h1[^>]*>DADG Labs<\/h1>/);
  check(Boolean(h1), `${file}: missing <h1>DADG Labs</h1>`);

  const ogreLabel = locale === 'ru' ? 'Огр-режим' : 'Ogre Mode';
  const ogreIndex = html.indexOf(ogreLabel);
  check(ogreIndex !== -1, `${file}: missing "${ogreLabel}"`);
  if (h1) {
    check(html.indexOf(h1[0]) < ogreIndex, `${file}: <h1> appears after ${ogreLabel} in DOM order`);
  }

  for (const name of names) {
    check(html.includes(name), `${file}: missing product name "${name}"`);
  }
  const rootHrefs = readRootAnchors(html);
  check(Boolean(rootHrefs), `${file}: could not extract #root anchors`);
  for (const href of hrefs) {
    check(rootHrefs?.has(href) ?? false, `${file}: missing #root link href="${href}"`);
  }

  const actualTitle = readTitle(html);
  check(actualTitle === title, `${file}: <title> is "${actualTitle}", expected "${title}"`);
  for (const slogan of OLD_SLOGANS) {
    check(!(actualTitle ?? '').includes(slogan), `${file}: <title> contains old slogan "${slogan}"`);
  }

  const actualDescription = readMeta(html, 'name', 'description');
  check(actualDescription === description, `${file}: meta description is "${actualDescription}", expected "${description}"`);
  for (const slogan of OLD_SLOGANS) {
    check(!(actualDescription ?? '').includes(slogan), `${file}: meta description contains old slogan "${slogan}"`);
  }

  const actualCanonical = readCanonical(html);
  check(actualCanonical === canonical, `${file}: canonical is "${actualCanonical}", expected "${canonical}"`);

  const hreflangs = readHreflangs(html);
  check(hreflangs.en === `${SITE_ORIGIN}/`, `${file}: hreflang en is "${hreflangs.en}"`);
  check(hreflangs.ru === `${SITE_ORIGIN}/ru/`, `${file}: hreflang ru is "${hreflangs.ru}"`);
  check(hreflangs['x-default'] === `${SITE_ORIGIN}/`, `${file}: hreflang x-default is "${hreflangs['x-default']}"`);

  for (const forbidden of ['/main.tsx', '/src/main.tsx', 'dadg-tech.github.io']) {
    check(!html.includes(forbidden), `${file}: contains forbidden string "${forbidden}"`);
  }
}

const htmlCache = {};
htmlCache['index.html'] = await readDist('index.html');
htmlCache['ru/index.html'] = await readDist('ru/index.html');

const robots = await readDist('robots.txt');
const sitemap = await readDist('sitemap.xml');
const reposJson = await readDist('data/repos.json');

verifyPage({
  file: 'index.html',
  locale: 'en',
  title: EN_TITLE,
  description: EN_DESCRIPTION,
  canonical: `${SITE_ORIGIN}/`,
  names: ['ShotSnap', 'LocalLLMBar', 'handy-ru-mlx', 'Check-in', 'Skazka obo mne', 'local-kb'],
  hrefs: ['https://dev.dadg.ru/ShotSnap/', 'https://drivein.dadg.ru/', 'https://github.com/dadg-tech', '/ru/'],
});

verifyPage({
  file: 'ru/index.html',
  locale: 'ru',
  title: RU_TITLE,
  description: RU_DESCRIPTION,
  canonical: `${SITE_ORIGIN}/ru/`,
  names: ['ShotSnap', 'LocalLLMBar', 'handy-ru-mlx', 'Чек-ин', 'Сказка обо мне', 'local-kb'],
  hrefs: ['https://dev.dadg.ru/ShotSnap/', 'https://drivein.dadg.ru/', 'https://github.com/dadg-tech', '/'],
});

for (const entry of ['User-agent: *', 'Allow: /', `Sitemap: ${SITE_ORIGIN}/sitemap.xml`]) {
  check(robots.includes(entry), `robots.txt: missing "${entry}"`);
}

for (const entry of [
  `<loc>${SITE_ORIGIN}/</loc>`,
  `<loc>${SITE_ORIGIN}/ru/</loc>`,
  `hreflang="en" href="${SITE_ORIGIN}/"`,
  `hreflang="ru" href="${SITE_ORIGIN}/ru/"`,
  `hreflang="x-default" href="${SITE_ORIGIN}/"`,
  `<loc>${SITE_ORIGIN}/ShotSnap/</loc>`,
]) {
  check(sitemap.includes(entry), `sitemap.xml: missing "${entry}"`);
}
for (const forbidden of ['/main.tsx', '/src/main.tsx', 'dadg-tech.github.io']) {
  check(!sitemap.includes(forbidden), `sitemap.xml: contains forbidden string "${forbidden}"`);
  check(!reposJson.includes(forbidden), `data/repos.json: contains forbidden string "${forbidden}"`);
}

try {
  JSON.parse(reposJson);
  checks += 1;
} catch {
  check(false, 'data/repos.json: invalid JSON');
}

if (failures.length > 0) {
  console.error(`SEO verification failed (${failures.length} of ${checks} checks):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`SEO verification passed (${checks} checks).`);
