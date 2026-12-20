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
  assert.match(html, /href="\/impressum\/"/);
  assert.match(html, /href="\/datenschutz\/"/);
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

test('pricing CTAs open an email with the package in the subject', () => {
  const html = readDistFile('index.html');

  const pricing = html.slice(html.indexOf('id="preise"'), html.indexOf('id="faq"'));
  const ctas = pricing.match(/<a[^>]*class="btn[^"]*"[^>]*>/g) ?? [];
  assert.equal(ctas.length, 3, 'Expected one CTA per pricing tier');
  for (const cta of ctas) {
    assert.match(cta, /href="mailto:info@glusic\.de\?subject=Anfrage%3A%20[^"]+"/);
  }
  assert.equal(
    ctas.filter((cta) => /btn-primary/.test(cta)).length,
    1,
    'Only the featured tier should use the orange primary button',
  );
});

test('no third-party scripts, analytics, or external resources are loaded', () => {
  for (const page of ['index.html', 'impressum/index.html', 'datenschutz/index.html']) {
    const html = readDistFile(page);
    assert.doesNotMatch(html, /googletagmanager|google-analytics|gtag\(/, `${page} must not load Google Analytics`);
    const externalSrc = html.match(/<(script|link|img|iframe)[^>]+(src|href)="https?:\/\/(?!www\.glusic\.de)[^"]+"/g) ?? [];
    const externalAssets = externalSrc.filter((tag) => !/rel="canonical"/.test(tag));
    assert.deepEqual(externalAssets, [], `${page} must not load external resources`);
    assert.match(html, /id="cookie-notice"/, `${page} must contain the notice`);
  }
});

test('SEO basics: robots.txt, sitemap, structured data, icons, title length', () => {
  const robots = readDistFile('robots.txt');
  assert.match(robots, /Sitemap: https:\/\/www\.glusic\.de\/sitemap\.xml/);

  const sitemap = readDistFile('sitemap.xml');
  assert.ok(sitemap.includes('<loc>https://www.glusic.de/</loc>'), 'Sitemap must list the start page');
  assert.doesNotMatch(sitemap, /impressum|datenschutz/, 'Legal pages must not be in the sitemap');

  const html = readDistFile('index.html');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  const business = blocks.find((b) => b['@type'] === 'ProfessionalService');
  const faq = blocks.find((b) => b['@type'] === 'FAQPage');
  assert.ok(business, 'Expected ProfessionalService JSON-LD');
  assert.equal(business.address.addressLocality, 'Hamburg');
  assert.equal(business.hasOfferCatalog.itemListElement.length, 3);
  for (const offer of business.hasOfferCatalog.itemListElement) {
    assert.ok(offer.priceSpecification.minPrice > 0, `${offer.name} needs a parsed price`);
  }
  assert.ok(faq && faq.mainEntity.length >= 3, 'Expected FAQPage JSON-LD');

  for (const asset of ['favicon-48.png', 'apple-touch-icon.png']) {
    assert.ok(fs.existsSync(path.join(distDir, asset)), `Expected dist/${asset} to exist`);
  }
  assert.match(html, /property="og:site_name"/);

  const title = html.match(/<title>(.*?)<\/title>/)[1].replace(/&amp;/g, '&');
  assert.ok(title.length <= 60, `Title too long for Google (${title.length} chars)`);
});

test('legal pages are noindex, the start page is indexable', () => {
  for (const page of ['impressum/index.html', 'datenschutz/index.html']) {
    assert.match(readDistFile(page), /<meta name="robots" content="noindex, nofollow">/, `${page} must be noindex`);
  }
  assert.doesNotMatch(readDistFile('index.html'), /name="robots"[^>]*noindex/, 'Start page must stay indexable');
});

test('palette C is applied to tokens, theme color and logos', () => {
  const html = readDistFile('index.html');
  assert.match(html, /--color-primary:\s*#0f766e/i);
  assert.match(html, /name="theme-color" content="#10302b"/i);
  for (const asset of ['logo.svg', 'favicon.svg']) {
    const svg = readDistFile(asset);
    assert.match(svg, /#0F766E/i, `${asset} must use petrol`);
    assert.doesNotMatch(svg, /#2563EB/i, `${asset} must not use the old blue`);
  }
});

test('self-hosted font is bundled', () => {
  const html = readDistFile('index.html');
  assert.match(html, /@font-face\{[^}]*font-family:Plus Jakarta Sans Variable/);
  assert.match(html, /url\(\/_astro\/[^)]+\.woff2\)/);
});

test('reference screenshots are optimized images', () => {
  const html = readDistFile('index.html');
  const refs = html.slice(html.indexOf('id="referenzen"'), html.indexOf('id="preise"'));
  const imgs = refs.match(/<img[^>]*>/g) ?? [];
  assert.ok(imgs.length >= 2, 'Expected at least two reference screenshots');
  for (const img of imgs) {
    assert.match(img, /src="\/_astro\/[^"]+\.webp"/);
    assert.match(img, /width="\d+"/);
    assert.match(img, /height="\d+"/);
    assert.match(img, /alt="[^"]*(XSatz|Malermeister)[^"]*"/);
  }
});

test('hero shows work samples with one high-priority image', () => {
  const html = readDistFile('index.html');
  const hero = html.slice(html.indexOf('class="hero'), html.indexOf('id="vorteile"'));
  const imgs = hero.match(/<img[^>]*>/g) ?? [];
  assert.ok(imgs.length >= 1, 'Hero must show at least one screenshot');
  const priority = imgs.filter((img) => /fetchpriority="high"/.test(img) && /loading="eager"/.test(img));
  assert.equal(priority.length, 1, 'Exactly one hero image is eager with high fetch priority');
  for (const img of imgs) assert.doesNotMatch(img, /loading="lazy"/, 'Hero images must not be lazy');
});

test('process section lists three steps', () => {
  const html = readDistFile('index.html');
  assert.match(html, /<section id="ablauf"/);
  assert.match(html, /So läuft die Zusammenarbeit ab/);
  const section = html.slice(html.indexOf('id="ablauf"'), html.indexOf('id="referenzen"'));
  assert.equal((section.match(/class="process-step/g) ?? []).length, 3);
});

test('reveal animation is progressive and respects reduced motion', () => {
  const html = readDistFile('index.html');
  assert.match(html, /\.js \.reveal/);
  assert.match(html, /prefers-reduced-motion/);
  assert.doesNotMatch(html, /(^|[^s] )\.reveal\s*\{[^}]*opacity:\s*0/, 'Hidden state must be scoped to .js');
  assert.match(html, /classList\.add\(["']js["']\)/);
});

test('final review fixes: aria, reduced motion, print', () => {
  const html = readDistFile('index.html');
  for (const div of html.match(/<div[^>]*aria-label=[^>]*>/g) ?? []) {
    assert.match(div, /role="/, `aria-label needs a role: ${div}`);
  }
  assert.match(html, /@media \(prefers-reduced-motion: ?reduce\)\s*\{[^@]*\.faq-icon/, 'FAQ icon must not animate with reduced motion');
  assert.match(html, /@media print\s*\{[^@]*\.js \.reveal\s*\{[^}]*opacity:\s*1/);
});

test('prices start at "ab" with a struck-through former setup price', () => {
  const html = readDistFile('index.html');
  const pricing = html.slice(html.indexOf('id="preise"'), html.indexOf('id="faq"'));
  for (const price of ['ab 500 €', 'ab 300 €', 'ab 50 €']) {
    assert.ok(pricing.includes(price), `Expected price "${price}"`);
  }
  assert.doesNotMatch(pricing, /1\.500 €|– 500 €/, 'No upper price limits');
  assert.match(pricing, /<s[^>]*>[^<]*ab 1\.000 €<\/s>/, 'Former setup price is struck through');
  assert.match(pricing, /−50 %|-50 %|50 % Rabatt/);
  const offers = JSON.parse(html.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema\.org","@type":"ProfessionalService".*?)<\/script>/)[1]).hasOfferCatalog.itemListElement;
  assert.deepEqual(offers.map((o) => o.priceSpecification.minPrice), [500, 300, 50]);
  for (const offer of offers) assert.equal(offer.priceSpecification.maxPrice, undefined);
});

test('legal pages link back to start-page sections and use the legal layout', () => {
  for (const page of ['impressum/index.html', 'datenschutz/index.html']) {
    const html = readDistFile(page);
    assert.doesNotMatch(html, /href="#(vorteile|ablauf|referenzen|preise|faq|kontakt)"/, `${page}: nav anchors must point to /#…`);
    assert.match(html, /href="\/#preise"/);
    assert.match(html, /class="legal-hero/);
    assert.match(html, /class="legal-section/);
  }
  assert.match(readDistFile('index.html'), /href="#preise"/, 'Start page keeps in-page anchors');
});

test('standard package includes 2 changes per year everywhere', () => {
  const html = readDistFile('index.html');
  assert.match(html, /Bis zu 2 Text- oder Bildänderungen pro Jahr/);
  assert.doesNotMatch(html, /4 (Text-|Änderungen|Inhaltsänderungen)/);
});
