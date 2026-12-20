# Application State (`APPLICATION.md`) – Glusic Homepage

Kurzer Überblick über den aktuellen Stand von `glusic_homepage` (`https://www.glusic.de`). Vor jeder Aufgabe lesen und **immer vor jedem Commit** direkt (ohne Rückfrage) vollständig aktuell halten – das gilt auch für `memory/CHANGELOG.md` und `memory/plans/`. Neue Features/Änderungen immer auf einem eigenen Branch committen.

---

## Architektur & Tech-Stack

- **Framework:** Astro 4 (`^4.16.18`), `output: 'static'`, `inlineStylesheets: 'always'`, `compressHTML: true`
- **Sprache:** TypeScript (`^5.7.2`, `strict` via `astro/tsconfigs/strict`, Pfadalias `@/* -> src/*`)
- **Node-Version:** `nodejs 24.18.0` (`.tool-versions` für `asdf`, Node `24` in CI)
- **Styling:** Natives CSS (`src/styles/global.css`) mit semantischen CSS-Variablen im `:root`-Block (Rollen wie `--color-ink`, `--color-primary`, `--color-cta`). Palette A „Tiefblau & Orange“: `#0B1F3A` (dunkle Flächen), `#2563EB` (Links/Akzente/Logo), `#F97316` (nur Anfrage-Buttons, dunkle Schrift), `#F8FAFC` (helle Flächen), `#25D366` (WhatsApp). Kein externes CSS-/JS-Framework.
- **Hosting & CI/CD:** GitHub Pages via `.github/workflows/deploy.yml` („CI & Deploy“): Job `test` (`actions/checkout@v7`, `actions/setup-node@v7` mit Node aus `.tool-versions`, `npm ci`, `npm test` = Typecheck, Build, Smoke-Tests in `tests/build.test.mjs`) bei Pull Requests, Push auf `master` und `workflow_dispatch`. Nur auf `master`: Upload des getesteten `dist/` (`actions/upload-pages-artifact@v5`) und Job `deploy` (`actions/deploy-pages@v5`, `concurrency: pages`). Custom Domain über `public/CNAME` (`www.glusic.de`).

## Aktuelle Seiten & Module

- `src/pages/index.astro`: B2B-Startseite (One-Page-Aufbau). Positionierung: „Ihre digitale Lösung aus einer Hand – vom Onepager bis zur individuellen Web-Anwendung“ für Selbstständige, Kanzleien, Beratungen und Handwerksbetriebe.
  - `src/components/Header.astro`: Sticky Navigation + Mobile-Menü, g-Monogramm als Inline-SVG vor dem Schriftzug „glusic.de“.
  - `src/components/HeroSection.astro`: Haupt-Headline, Subline, 2 CTAs, Trust-Bar.
  - `src/components/BenefitsSection.astro`: 3 Vorteile mit Inline-SVGs.
  - `src/components/ReferencesSection.astro`: Referenzen (`xsatz.de`, `malermeister-andres-heidalin.de`).
  - `src/components/PricingSection.astro`: 3 Pakete (empfohlenes mit Etikett und orangem Button, übrige mit `.btn-outline`; Buttons öffnen eine E-Mail an `info@glusic.de` mit Betreff „Anfrage: <Paket>“) (*Setup & Build*, *Care & Hosting Standard*, *Care & Hosting Aktiv*).
  - `src/components/FaqSection.astro`: Natives `<details>`/`<summary>`-Akkordeon.
  - `src/components/ContactSection.astro`: Direkte Kontakt-Karten (Telefon, E-Mail; WhatsApp vorerst auskommentiert).
  - `src/components/Footer.astro`: Footer (schwebender WhatsApp-Button vorerst auskommentiert).
- `src/pages/impressum.astro` (noindex): Vollständiges Impressum (Vladimir Glusic, Brookdeich 248a, 21029 Hamburg, USt-IdNr. DE465193430).
- `src/pages/datenschutz.astro` (noindex): DSGVO-Datenschutzerklärung (Verantwortlicher, GitHub Pages Hosting, Kontakt via Telefon/E-Mail, keine Cookies/Analyse/Drittinhalte, `localStorage` für den Hinweis, Betroffenenrechte).
- `src/components/CookieNotice.astro`: Hinweis „nur technisch notwendige Funktionen“ mit OK-Button; Bestätigung im `localStorage` (`glusic-notice-ok`), Texte in `siteData.cookieNotice`.
- `src/layouts/BaseLayout.astro`: HTML5-Grundgerüst mit SEO-, OpenGraph-/X-Tags (`og:image` = `/og-image.png`, 1200×630), SVG-Favicon und Canonical-URL. **Kein Google Analytics, keine Cookies, keine Drittanbieter-Ressourcen** (per Smoke-Test abgesichert). Bindet `CookieNotice.astro` auf allen Seiten ein.
- `src/data/siteData.ts`: Typisierte Single Source of Truth (`SiteConfig` / `siteData`), inkl. Adresse, Einzugsgebiet und Sitemap-Seitenliste.
- `src/lib/structuredData.ts`: JSON-LD (`ProfessionalService` mit Angeboten, `FAQPage`) aus `siteData`; Startseite übergibt es per `jsonLd`-Prop an `BaseLayout`.
- `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts`: erzeugen `robots.txt` und `sitemap.xml` beim Build (neue Seiten in `siteData.sitemapPages` eintragen; Impressum und Datenschutz bewusst nicht enthalten).
- `public/`: `CNAME` (`www.glusic.de`), `logo.svg` (Wortmarke mit g-Monogramm), `favicon.svg`, `favicon-48.png`, `apple-touch-icon.png`, `og-image.png` (Link-Vorschau).
- `assets-src/og-image.svg`: Quelle für `og-image.png` – nach Änderungen neu rendern: `rsvg-convert -w 1200 -h 630 assets-src/og-image.svg -o public/og-image.png`.

## Verifikation

- `npm run build` erzeugt statisches HTML/Assets in `dist/` (3 Seiten: `/index.html`, `/impressum/index.html`, `/datenschutz/index.html` + `CNAME` + `logo.svg` + Favicons + `og-image.png` + `robots.txt` + `sitemap.xml`).
