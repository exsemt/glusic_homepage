import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');

function readDistFile(relativePath) {
  const fullPath = path.join(distDir, relativePath);
  assert.ok(fs.existsSync(fullPath), `Expected ${relativePath} to exist in dist/`);
  return fs.readFileSync(fullPath, 'utf8');
}

test('static assets and CNAME exist in dist/', () => {
  const cname = readDistFile('CNAME').trim();
  assert.equal(cname, 'www.glusic.de');

  const logoPath = path.join(distDir, 'logo.png');
  assert.ok(fs.existsSync(logoPath), 'Expected dist/logo.png to exist');
});

test('index.html contains SEO meta tags, contact details, and legal links', () => {
  const html = readDistFile('index.html');

  assert.match(html, /<title>.*glusic\.de.*<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.glusic\.de\/">/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /name="twitter:card"/);
  assert.match(html, /info@glusic\.de/);
  assert.match(html, /\+49 \(0\) 40 41 355 264/);
  assert.match(html, /href="\/impressum"/);
  assert.match(html, /href="\/datenschutz"/);
});

test('impressum and datenschutz pages contain required legal details', () => {
  const impressum = readDistFile('impressum/index.html');
  assert.match(impressum, /Vladimir Glusic/);
  assert.match(impressum, /Brookdeich 248a/);
  assert.match(impressum, /DE465193430/);

  const datenschutz = readDistFile('datenschutz/index.html');
  assert.match(datenschutz, /Datenschutzerklärung/);
  assert.match(datenschutz, /Vladimir Glusic/);
  assert.match(datenschutz, /GitHub Pages/);
});
