// Build the static Agentproof site into ./dist
// Usage: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { layout } from './src/lib.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(fs.readFileSync(path.join(root, 'src/config.json'), 'utf8'));
const out = path.join(root, 'dist');

const PAGES = ['home', 'product', 'how-it-works', 'solutions', 'technology', 'security', 'pricing', 'about', 'demo', 'contact', 'privacy', 'terms', 'not-found'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(root, 'src/assets'), path.join(out, 'assets'), { recursive: true });

const built = [];
for (const name of PAGES) {
  const mod = await import(pathToFileURL(path.join(root, 'src/pages', `${name}.mjs`)).href);
  const page = mod.default(config);
  const html = layout(config, page);
  const file = page.file || (page.path === '/' ? 'index.html' : path.join(page.path.replace(/^\/|\/$/g, ''), 'index.html'));
  const dest = path.join(out, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  built.push({ ...page, file, html });
}

// sitemap.xml + robots.txt
const site = `https://www.${config.domain}`;
const today = new Date().toISOString().slice(0, 10);
const urls = built.filter((p) => !p.noindex).map((p) => `  <url><loc>${site}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

// ---------- QA checks ----------
const problems = [];
const ids = new Map(); // file -> Set(ids)
for (const p of built) ids.set(p.file.replace(/\\/g, '/'), new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));

function resolve(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (clean === '/') return 'index.html';
  const rel = clean.replace(/^\//, '');
  if (fs.existsSync(path.join(out, rel)) && fs.statSync(path.join(out, rel)).isFile()) return rel;
  const idx = path.join(rel, 'index.html').replace(/\\/g, '/');
  return fs.existsSync(path.join(out, idx)) ? idx : null;
}

for (const p of built) {
  for (const [, href] of p.html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    const target = resolve(href);
    if (!target) { problems.push(`${p.file}: broken link ${href}`); continue; }
    const hash = href.includes('#') ? href.split('#')[1] : '';
    if (hash && !hash.startsWith('/') && ids.has(target) && !ids.get(target).has(hash)) problems.push(`${p.file}: missing anchor ${href}`);
  }
  for (const [, hash] of p.html.matchAll(/\shref="#([^"]+)"/g)) {
    if (!ids.get(p.file.replace(/\\/g, '/')).has(hash)) problems.push(`${p.file}: missing in-page anchor #${hash}`);
  }
  const text = p.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  for (const bad of ['lorem', 'TODO', 'TBD', '[Name]', '[name]', 'placeholder', 'XXX', 'undefined', 'NaN']) {
    if (text.includes(bad)) problems.push(`${p.file}: suspicious text "${bad}"`);
  }
  if ((p.html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${p.file}: expected exactly one <h1>`);
}

const missingFacts = [];
if (!config.founders.length) missingFacts.push('founders (About > Team shows no named people)');
if (!config.legalName) missingFacts.push('legalName');
if (!config.registrationCountry) missingFacts.push('registrationCountry (Terms has no governing-law clause)');
if (!config.formEndpoint) missingFacts.push('formEndpoint (contact form falls back to a pre-filled email)');

console.log(`Built ${built.length} pages into dist/`);
if (missingFacts.length) console.log('Facts not yet provided (content omitted, not invented):\n  - ' + missingFacts.join('\n  - '));
if (problems.length) { console.error('QA problems:\n  - ' + problems.join('\n  - ')); process.exitCode = 1; }
else console.log('QA: all internal links, anchors and headings OK; no placeholder text found.');
