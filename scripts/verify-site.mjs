import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

// Run against a completed build; this test never submits forms or calls third parties.
const root = resolve('dist');
const origin = 'https://ingeniumingenieria.com';
const walk = async path => (await Promise.all((await readdir(path, { withFileTypes: true })).map(entry => entry.isDirectory() ? walk(resolve(path, entry.name)) : resolve(path, entry.name)))).flat();
const files = (await walk(root)).filter(file => file.endsWith('.html'));
const pages = new Map();
for (const file of files) {
  const path = '/' + relative(root, file).replaceAll('\\', '/').replace(/index\.html$/, '').replace(/\/$/, '');
  pages.set(path || '/', await readFile(file, 'utf8'));
}
const required = ['/', '/servicios', '/consultoria', '/construccion', '/proyectos', '/nosotros', '/equipo', '/contacto', '/mapa-del-sitio', '/politica-de-datos', '/politica-de-cookies'];
for (const path of required) assert.ok(pages.has(path), `Missing page ${path}`);

const sitemapIndex = await readFile(resolve(root, 'sitemap-index.xml'), 'utf8');
assert.ok(sitemapIndex.includes(origin), 'Sitemap must use the confirmed production domain.');
const sitemapFiles = (await readdir(root)).filter(file => /^sitemap-\d+\.xml$/.test(file));
const sitemap = (await Promise.all(sitemapFiles.map(file => readFile(resolve(root, file), 'utf8')))).join('');
const titles = new Set();
for (const [path, html] of pages) {
  assert.ok(html.includes('/assets/logos/ingenium-footer-geometric.webp'), `${path}: missing the white geometric footer logo.`);
  assert.doesNotMatch(html, /href="\/?#(?:servicios|proyectos|equipo|contacto|nosotros|inicio)"/, `${path}: legacy homepage section link.`);
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    if (!href.startsWith('/')) continue;
    const url = new URL(href.replaceAll('&amp;', '&'), origin);
    const target = url.pathname.replace(/\/$/, '') || '/';
    if (pages.has(target)) {
      if (url.hash) assert.ok(pages.get(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${path}: missing anchor ${href}`);
    } else {
      await access(resolve(root, decodeURIComponent(url.pathname.slice(1)))).catch(() => assert.fail(`${path}: broken link ${href}`));
    }
  }
  const h1Count = [...html.matchAll(/<h1\b/g)].length;
  assert.equal(h1Count, 1, `${path}: expected one h1.`);
  if (path === '/404.html') {
    assert.match(html, /name="robots" content="noindex, follow"/);
    continue;
  }
  const expected = origin + path;
  assert.ok(html.includes(`<link rel="canonical" href="${expected}"`), `${path}: incorrect canonical.`);
  assert.ok(sitemap.includes(`<loc>${expected}</loc>`), `${path}: missing from sitemap.`);
  assert.match(html, /property="og:title"/);
  assert.match(html, /property="og:image"/);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `${path}: missing or duplicate title.`);
  titles.add(title);
  const json = html.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  const graph = JSON.parse(json || '{}')['@graph'];
  assert.ok(graph?.some(node => node['@type'] === 'ProfessionalService'), `${path}: missing business data.`);
  assert.ok(graph?.some(node => node['@type'] === 'BreadcrumbList'), `${path}: missing breadcrumbs.`);
}
const projectPaths = [...pages.keys()].filter(path => path.startsWith('/proyectos/'));
assert.equal(projectPaths.length, 18, 'Expected 11 work/supervision projects and 7 design projects.');
const designSlugs = ['casa-zolea-homesuites', 'porteria-campanario', 'torre-mucura', 'casa-paipa', 'torre-macuira', 'ascensor-origen', 'club-house'];
for (const slug of designSlugs) {
  const path = `/proyectos/${slug}`;
  assert.ok(pages.get('/proyectos').includes(`href="${path}"`), `Portfolio missing ${slug}`);
  assert.ok(pages.get('/consultoria').includes(`href="${path}"`), `Consulting missing design project ${slug}`);
  assert.ok(!pages.get('/construccion').includes(`href="${path}"`), `Design project misclassified as construction: ${slug}`);
  assert.ok(pages.get(path)?.includes('Sin ejecución de obra'), `Design scope missing for ${slug}`);
}
assert.ok(!pages.get('/contacto').includes('contact-brand-img'), 'Contact logo must not reserve layout space.');
const consulting = pages.get('/consultoria');
assert.ok(consulting.includes('service-detail__hero--centered'), 'Consulting hero must be centered vertically.');
const designGalleries = [...consulting.matchAll(/<project-gallery\b[^>]*>/g)].map(match => match[0]);
assert.equal(designGalleries.length, 7, 'All seven design references must remain available.');
assert.ok(designGalleries.every(tag => tag.includes('image-gallery--compact') && !tag.includes('image-gallery--contain')), 'Design reference images must fill their frames, without contain letterboxing.');
assert.doesNotMatch(consulting, /<span[^>]*>Diseño de ingeniería<\/span>/, 'Design cards must not repeat the engineering-design caption.');
const robots = await readFile(resolve(root, 'robots.txt'), 'utf8');
assert.ok(robots.includes(`${origin}/sitemap-index.xml`));
assert.ok(!sitemap.includes('/404'), '404 pages must not be indexed.');
console.log(`Site checks passed: ${pages.size} pages, ${projectPaths.length} project URLs, internal links, design classification, metadata and sitemap.`);
