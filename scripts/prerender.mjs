import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

// Polyfill browser globals used optionally by utilities during SSR
const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.DOMParser = dom.window.DOMParser;
globalThis.Node = dom.window.Node;

const template = fs.readFileSync(templatePath, 'utf-8');
const { renderPageHtml, PAGE_LIST, buildStructuredData } = await import(
  pathToFileUrl(path.join(ssrDir, 'entry-server.js'))
);

function pathToFileUrl(p) {
  let resolved = path.resolve(p).replace(/\\/g, '/');
  if (!resolved.startsWith('/')) resolved = '/' + resolved;
  return 'file://' + resolved;
}

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const page of PAGE_LIST) {
  const appHtml = renderPageHtml(page.path);
  const ldJson = JSON.stringify(buildStructuredData(page));

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(page.title)}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${escapeAttr(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeAttr(page.keywords)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(page.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(page.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapeAttr(page.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${ldJson}</script>`
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  if (page.path === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
  } else {
    const outSubDir = path.join(distDir, page.path.replace(/^\//, ''));
    fs.mkdirSync(outSubDir, { recursive: true });
    fs.writeFileSync(path.join(outSubDir, 'index.html'), html, 'utf-8');
  }
  console.log(`Prerendered ${page.path} (${appHtml.length} chars)`);
}

// Generate real HTTP 404 page (prevents Soft 404 indexing penalties)
const notFoundHtml = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 — Page Not Found | PasteMagic by Tria Morph Systems</title>
    <meta name="robots" content="noindex, nofollow" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; background: #F7F4EE; color: #1F1B16; margin: 0; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 1.5rem; }
      .card { max-width: 460px; background: #FDFBF7; border: 1px solid rgba(31,27,22,0.1); border-radius: 16px; padding: 2rem; text-align: center; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; font-weight: 500; }
      p { font-size: 0.875rem; color: #5E554A; line-height: 1.6; margin: 0 0 1.25rem; }
      a.btn { display: inline-block; background: #1F1B16; color: #FDFBF7; text-decoration: none; padding: 0.6rem 1.2rem; border-radius: 8px; font-size: 0.875rem; font-weight: 500; }
      .links { margin-top: 1.25rem; font-size: 0.8rem; color: #7B7266; }
      .links a { color: #B84A27; text-decoration: none; }
    </style>
  </head>
  <body>
    <main class="card">
      <h1>Page not found (404)</h1>
      <p>The PasteMagic URL you requested does not exist. Return to the clipboard sanitizer or explore one of our cleaning guides.</p>
      <a class="btn" href="/">Open PasteMagic</a>
      <div class="links">
        <a href="/google-docs-cleaner">Google Docs Cleaner</a> ·
        <a href="/word-formatting-cleaner">Word Cleaner</a> ·
        <a href="/faq">FAQ</a> ·
        <a href="https://triamorphsystems.com/">Tria Morph Systems</a>
      </div>
    </main>
  </body>
</html>
`;
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
console.log('Generated dist/404.html');

// Clean temporary SSR build directory
fs.rmSync(ssrDir, { recursive: true, force: true });
