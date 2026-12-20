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

  for (const asset of ['logo.svg', 'favicon.svg', 'og-image.png']) {
    assert.ok(fs.existsSync(path.join(distDir, asset)), `Expected dist/${asset} to exist`);
  }
  assert.ok(!fs.existsSync(path.join(distDir, 'logo.png')), 'Old dist/logo.png must not exist');
});

test('index.html contains SEO meta tags, contact details, and legal links', () => {
  const html = readDistFile('index.html');

  assert.match(html, /<title>.*glusic\.de.*<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.glusic\.de\/">/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /name="twitter:card"/);
  assert.match(html, /property="og:image" content="https:\/\/www\.glusic\.de\/og-image\.png"/);
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg">/);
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

test('pricing CTAs lead to the contact section and pass the selected package', () => {
  const html = readDistFile('index.html');

  assert.match(html, /<section[^>]*id="kontakt"/);
  const packageLinks = html.match(/<a[^>]*data-package="[^"]+"[^>]*>/g) ?? [];
  assert.equal(packageLinks.length, 3, 'Expected one CTA per pricing tier');
  for (const link of packageLinks) {
    assert.match(link, /href="#kontakt"/);
  }
  assert.equal(
    packageLinks.filter((link) => /btn-primary/.test(link)).length,
    1,
    'Only the featured tier should use the orange primary button',
  );
  assert.match(html, /id="contact-package"/);
  assert.match(html, /id="contact-email"/);
});
