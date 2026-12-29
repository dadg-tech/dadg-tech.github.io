import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const distDir = path.join(projectRoot, 'dist');
const snapshotPath = path.join(projectRoot, 'public', 'data', 'repos.json');
const SITE_ORIGIN = 'https://dev.dadg.ru';

const escapeHtml = (value) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Prerender template is missing expected tag: ${pattern}`);
  }
  return html.replace(pattern, () => replacement);
}

function applyHead(template, { locale, pageTitle, metaDescription, canonical, ogLocale }) {
  const title = escapeHtml(pageTitle);
  const description = escapeHtml(metaDescription);
  let html = setTag(template, /<html\s+lang="[^"]*"/, `<html lang="${locale}"`);
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = setTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${description}" />`,
  );
  html = setTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`,
  );
  html = setTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${title}" />`,
  );
  html = setTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${description}" />`,
  );
  html = setTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonical}" />`,
  );
  html = setTag(
    html,
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:locale" content="${ogLocale}" />`,
  );
  return html;
}

function injectRoot(template, body) {
  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) {
    throw new Error('Prerender template is missing <div id="root"></div>');
  }
  return template.replace(marker, () => `<div id="root">${body}</div>`);
}

function collectProductUrls(items, repos) {
  const urls = new Set();
  const add = (href) => {
    if (typeof href !== 'string') return;
    try {
      const url = new URL(href);
      if (url.origin !== SITE_ORIGIN) return;
      if (url.pathname === '/' || url.pathname === '/ru/') return;
      urls.add(`${url.pathname}${url.search}`);
    } catch {
      // Ignore malformed homepage values.
    }
  };
  for (const item of items) {
    for (const link of item.links ?? []) add(link.href);
  }
  for (const repo of repos) add(repo.homepage);
  return [...urls].sort();
}

function buildSitemap(productUrls) {
  const alternates = [
    `    <xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/" />`,
    `    <xhtml:link rel="alternate" hreflang="ru" href="${SITE_ORIGIN}/ru/" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/" />`,
  ].join('\n');
  const pages = [`${SITE_ORIGIN}/`, `${SITE_ORIGIN}/ru/`].map((loc) => [
    '  <url>',
    `    <loc>${escapeHtml(loc)}</loc>`,
    alternates,
    '  </url>',
  ].join('\n'));
  const products = productUrls.map((pathname) => [
    '  <url>',
    `    <loc>${escapeHtml(`${SITE_ORIGIN}${pathname}`)}</loc>`,
    '  </url>',
  ].join('\n'));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...pages,
    ...products,
    '</urlset>',
    '',
  ].join('\n');
}

async function main() {
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
  let repos = [];
  try {
    const snapshot = JSON.parse(await readFile(snapshotPath, 'utf8'));
    repos = Array.isArray(snapshot.repos) ? snapshot.repos : [];
  } catch {
    repos = [];
  }

  const server = await createServer({
    configFile: path.join(projectRoot, 'vite.config.ts'),
    root: path.join(projectRoot, 'src'),
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const { render } = await server.ssrLoadModule('/entry-server.tsx');
    const { SITE_COPY } = await server.ssrLoadModule('/config/site.ts');
    const { SHOWCASE_ITEMS } = await server.ssrLoadModule('/data/showcase.ts');

    const pages = [
      { locale: 'en', outFile: path.join(distDir, 'index.html'), canonical: `${SITE_ORIGIN}/`, ogLocale: 'en_US' },
      { locale: 'ru', outFile: path.join(distDir, 'ru', 'index.html'), canonical: `${SITE_ORIGIN}/ru/`, ogLocale: 'ru_RU' },
    ];

    for (const page of pages) {
      const copy = SITE_COPY[page.locale];
      const body = render(page.locale, repos);
      let html = injectRoot(template, body);
      html = applyHead(html, {
        locale: page.locale,
        pageTitle: copy.pageTitle,
        metaDescription: copy.metaDescription,
        canonical: page.canonical,
        ogLocale: page.ogLocale,
      });
      await mkdir(path.dirname(page.outFile), { recursive: true });
      await writeFile(page.outFile, html);
    }

    const sitemap = buildSitemap(collectProductUrls(SHOWCASE_ITEMS, repos));
    await writeFile(path.join(distDir, 'sitemap.xml'), sitemap);
    console.log('Prerendered EN and RU pages and wrote sitemap.xml.');
  } finally {
    await server.close();
  }
}

await main();
