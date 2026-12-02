import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Run after `npm run build`. No network requests or form submissions are made.
const built = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const source = (path) => readFile(new URL(`../src/${path}`, import.meta.url), 'utf8');
const settings = await source('lib/privacy.ts');
const version = settings.match(/PRIVACY_VERSION = '([^']+)'/)?.[1];
assert.ok(version, 'A shared policy version must be defined.');

const routes = [
  'index.html',
  'nosotros/index.html',
  'consultoria/index.html',
  'construccion/index.html',
  'contacto/index.html',
  'proyectos/index.html',
  'servicios/index.html',
  'equipo/index.html',
  'politica-de-datos/index.html',
  'politica-de-cookies/index.html',
  '404.html',
];

for (const route of routes) {
  const html = await built(route);
  assert.doesNotMatch(html, /hola@ingenium\.com\.co/i, `${route}: obsolete contact address.`);
  assert.match(html, /href="mailto:proyectos@ingeniumingenieria\.com"/, `${route}: missing projects contact.`);
  assert.match(html, /href="mailto:gerencia@ingeniumingenieria\.com"/, `${route}: missing management contact.`);
  assert.match(html, /href="\/politica-de-datos"/, `${route}: missing data policy link.`);
  assert.match(html, /href="\/politica-de-cookies"/, `${route}: missing cookie policy link.`);
  assert.match(html, /data-privacy-open/, `${route}: missing notice reopening control.`);
  const notice = html.match(/<section\b[^>]*class="privacy-notice"[^>]*>/)?.[0];
  assert.ok(notice, `${route}: missing privacy notice.`);
  assert.match(notice, /\bhidden(?:\s|>)/, `${route}: notice must default to hidden without JS.`);
  assert.ok(notice.includes(`data-version="${version}"`), `${route}: notice version mismatch.`);
}

const home = await built('index.html');
const checkbox = home.match(/<input\b[^>]*id="contact-privacy"[^>]*>/)?.[0];
assert.ok(checkbox, 'Contact form must include an authorization checkbox.');
assert.match(checkbox, /type="checkbox"/);
assert.match(checkbox, /\brequired(?:\s|>)/, 'Authorization must be required.');
assert.doesNotMatch(checkbox, /\bchecked(?:\s|=|>)/, 'Authorization must never be preselected.');
assert.match(home, /<label\b[^>]*for="contact-privacy"/, 'Checkbox must have an explicit label.');
assert.match(home, /href="\/politica-de-datos#autorizacion"/, 'Link to the full authorization is required.');
assert.match(home, /name="texto_autorizacion_datos"/, 'Submitted evidence must contain the authorization text.');
const authorization = home.match(/<input\b[^>]*name="texto_autorizacion_datos"[^>]*>/)?.[0];
assert.ok(authorization?.includes('gerencia@ingeniumingenieria.com'), 'Authorization evidence must include the current privacy contact.');
assert.ok(home.includes(`name="version_politica_datos" value="${version}"`), 'Submitted version must match the policy.');
assert.match(home, /name="fecha_autorizacion_datos"/, 'Timestamp field must be available.');
assert.match(home, /action="https:\/\/formsubmit.co\/proyectos@ingeniumingenieria\.com"/, 'Unexpected contact form receiver.');
assert.match(home, /name="_cc" value="gerencia@ingeniumingenieria\.com"/, 'Management must receive a copy.');
assert.match(home, /href="mailto:gerencia@ingeniumingenieria\.com"/, 'Data rights must use the management address.');

for (const route of ['politica-de-datos/index.html', 'politica-de-cookies/index.html']) {
  const html = await built(route);
  assert.match(html, /href="mailto:gerencia@ingeniumingenieria\.com\?subject=/, `${route}: missing privacy request channel.`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, `${route}: duplicate IDs.`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${route}: expected exactly one h1.`);
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
  for (const anchor of anchors) assert.ok(ids.includes(anchor), `${route}: missing #${anchor}.`);
  assert.ok(html.includes(`datetime="${version}"`), `${route}: missing policy date.`);
}

const noticeScript = await source('components/PrivacyNotice.astro');
assert.match(noticeScript, /ingenium:privacy-notice/);
assert.match(noticeScript, /180 \* 24 \* 60 \* 60 \* 1000/, 'Notice retention must match the published 180 days.');
assert.doesNotMatch(noticeScript, /fetch\(|sendBeacon\(|document\.cookie\s*=/, 'The notice must not transmit its local record or create cookies.');
console.log(`Privacy checks passed: ${routes.length} pages, policies, anchors, form authorization and local notice.`);
