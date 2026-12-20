# Changelog (`CHANGELOG.md`) – Glusic Homepage

Chronologisches Protokoll aller umgesetzten Änderungen (neueste Einträge oben).

---

## 2026-12-20 – „ab“-Preise mit Rabatt, neue Texte, Rechtsseiten neu gestaltet
- **Was:** Preise ohne Obergrenze: Erstellung „ab 500 €“ mit durchgestrichenem „ab 1.000 €“ und Etikett „−50 %“ (neue Felder `originalPrice`, `discountLabel` in `PricingTier`), Hosting & Pflege „ab 300 € pro Jahr“ (jetzt bis zu 2 statt 4 Änderungen pro Jahr, auch in den FAQ), Pflege (Aktiv) „ab 50 € im Monat“; JSON-LD ohne `maxPrice`. Alle Kundentexte nach dem Textplan des Inhabers neu (einfache Sprache, keine englischen Fachbegriffe, Fokus Handwerk/Betriebe), Navigation „Vorteile · Beispiele · Preise · Fragen · Kontakt“. Bewusst abweichend vom Textplan: kein „gehostet in Deutschland“ (glusic.de liegt auf GitHub Pages, USA), Referenz bleibt „Malermeister Andres Heidalin“ (echte Schreibweise und Domain), Kontakttext ohne Formular (es gibt keins). Impressum und Datenschutz über neues `src/components/LegalPage.astro`: heller Kopfbereich mit „Zur Startseite“, Faktenkarten (Impressum), Abschnitte mit Trennlinien, korrekte Seitenabstände und Schriftgrößen auf dem Handy. Header-Anker zeigen auf Unterseiten auf `/#…`.
- **Warum:** Wunsch des Inhabers (Preise, Rabatt, Texte); Rechtsseiten waren auf dem Handy ohne Seitenrand und mit zu großen Überschriften, Menü-Links auf Unterseiten liefen ins Leere.
- **Verifikation:** `npm test` grün (16 Tests, neu: Preise/Streichpreis/JSON-LD, Rechtsseiten-Layout und Anker). Sichtprüfung 375 px (Impressum, Startseite) und 1366 px (Preise), kein horizontales Scrollen.

## 2026-12-20 – Redesign: hell und modern, Palette C „Petrol & Sand“
- **Was:** Neue Palette C (Sand `#F7F3EC`, Petrol `#0F766E`, Bernstein `#F59E0B` für Anfrage-Buttons, dunkles Petrol `#10302B`), Logo, Favicons, Apple-Touch-Icon und OG-Bild umgefärbt, `themeColor` `#10302b`. Schrift Plus Jakarta Sans (variabel), selbst ausgeliefert über `@fontsource-variable/plus-jakarta-sans`. Heller Header mit Unschärfe; heller Hero mit echten Screenshots (XSatz im Laptop-Rahmen, Malermeister im Handy-Rahmen, `src/assets/references/*.webp` über `astro:assets`). Vorteile als Bento-Raster mit kleinen Illustrationen. Neue Sektion „So läuft’s ab“ (`ProcessSection.astro`, Texte in `siteData.process`, Navigation „Ablauf“ statt „Kontakt“). Referenzen als große Karten mit Screenshot; empfohlenes Paket als dunkle Karte; FAQ zweispaltig; Kontakt als dunkler Abschluss-Block; heller Footer. Sanftes Einblenden beim Scrollen (`Reveal.astro`, nur mit JS und ohne „Bewegung reduzieren“). Stylesheet komplett neu.
- **Warum:** Inhaber fand das Design nicht aktuell; Palette C aus vier Vorschlägen gewählt. `src/env.d.ts` referenziert jetzt `astro/client`, damit der Typcheck in CI (ohne `.astro/`) Bildimporte kennt.
- **Verifikation:** `npm test` grün (13 Tests, neu: Palette, Schrift, Referenz-Bilder, Hero-Bild-Priorität, Ablauf, Einblenden). Kontraste nachgerechnet (alle Text-/Button-Paare ≥ 4,5:1). Sichtprüfung im Browser bei 1366 px und 375 px, kein horizontales Scrollen.

## 2026-12-20 – Impressum & Datenschutz auf noindex
- **Was:** `src/pages/impressum.astro` und `src/pages/datenschutz.astro` übergeben `noindex` an `BaseLayout` (→ `<meta name="robots" content="noindex, nofollow">`). Smoke-Test prüft noindex auf beiden Seiten und dass die Startseite indexierbar bleibt.
- **Warum:** Inhaber möchte nicht, dass Name und Adresse aus Impressum/Datenschutz in den Google-Suchergebnissen erscheinen. Seiten bleiben öffentlich erreichbar und verlinkt (gesetzliche Pflicht).
- **Verifikation:** `npm test` grün (7 Tests).

## 2026-12-20 – Impressum & Datenschutz aus der Sitemap entfernt
- **Was:** `siteData.sitemapPages` enthält nur noch `/`; Smoke-Test prüft, dass `impressum` und `datenschutz` nicht in `sitemap.xml` stehen.
- **Warum:** Wunsch des Inhabers – die Sitemap soll nur die eigentliche Angebotsseite an Google melden.
- **Verifikation:** `npm test` grün; `dist/sitemap.xml` geprüft.

## 2026-12-20 – SEO-Grundlagen: robots.txt, Sitemap, strukturierte Daten, Favicons
- **Was:** `src/pages/robots.txt.ts` und `src/pages/sitemap.xml.ts` (Astro-Endpunkte, keine neue Abhängigkeit; Seitenliste `siteData.sitemapPages`). `src/lib/structuredData.ts` erzeugt JSON-LD aus `siteData`: `ProfessionalService` (Adresse Hamburg, Telefon, E-Mail, `areaServed` Hamburg + Deutschland, `OfferCatalog` mit den drei Paketen; Preise werden aus den Preis-Strings gelesen) und `FAQPage`; eingebunden auf der Startseite über die neue `jsonLd`-Prop von `BaseLayout.astro`. Neue Felder in `siteData`: `contact.address`, `contact.areaServed`, `faviconPng`, `appleTouchIcon`, `themeColor`, `sitemapPages`. `public/favicon-48.png` und `public/apple-touch-icon.png` (180×180, ohne Rundung) aus `favicon.svg` gerendert. `og:site_name` und `theme-color` ergänzt. Neuer Smoke-Test für robots.txt, Sitemap, JSON-LD, Icons und Titellänge (≤ 60 Zeichen).
- **Warum:** SEO-Plan `memory/plans/seo.md` – Google soll Seite, Firma, Ort, Preise und FAQ verstehen; Favicon in Suchergebnissen und auf iOS.
- **Verifikation:** `npm test` grün (6 Tests); `dist/robots.txt`, `dist/sitemap.xml` und JSON-LD im gebauten HTML geprüft.

## 2026-12-20 – Google Analytics entfernt, Hinweis-Banner, „Hamburg & deutschlandweit“
- **Was:** Google Analytics / Google Tag Manager komplett entfernt (`BaseLayout.astro`, `analyticsId` aus `siteData.ts`). Neuer Hinweis `src/components/CookieNotice.astro` (Texte in `siteData.cookieNotice`): schlichte Karte unten mit Text, Link zur Datenschutzerklärung und OK-Button, ohne Fremdanbieter; nach „OK“ merkt sich der Browser das im `localStorage` (`glusic-notice-ok`). Datenschutzerklärung Abschnitt 5 neu: keine Cookies, keine Analyse-/Tracking-Dienste, keine Drittinhalte, `localStorage`-Eintrag erklärt. Ort ergänzt: Titel „Websites & Web-Lösungen aus Hamburg | glusic.de“, Beschreibung, Hero-Eyebrow, Footer; Vertrauenspunkt „Gehostet in DE / EU“ (unzutreffend, Hosting = GitHub Pages, USA) ersetzt durch „Aus Hamburg, deutschlandweit für Sie da“. Neuer Smoke-Test: keine Analytics, keine externen Skripte/Styles/Bilder, Hinweis auf allen Seiten.
- **Warum:** Inhaber möchte kein Google Analytics; Hinweis wie auf malermeister-andres-heidalin.de; lokale Auffindbarkeit („Hamburg und deutschlandweit“).
- **Verifikation:** `npm test` grün (5 Tests). Im Preview-Server: nach Laden keine Cookies, keine externen Requests; Hinweis erscheint, „OK“ blendet ihn aus und er bleibt nach Neuladen weg.

## 2026-12-20 – Texte überarbeitet: „Ihre digitale Lösung aus einer Hand“
- **Was:** Alle Texte in `src/data/siteData.ts` neu formuliert und breiter positioniert („vom Onepager bis zur individuellen Web-Anwendung“) statt nur „One-Page-Websites“: Titel (57 Zeichen, vorher 79), Meta-Beschreibung, Hero (neue Headline „Ihre digitale Lösung aus einer Hand.“), Vorteile, Referenzen, Preise, FAQ (neue Frage „Bauen Sie nur Onepager?“), Kontakt und Footer. Text im Vorschaubild (`assets-src/og-image.svg` → `public/og-image.png`) angepasst. Footer-Links auf `/impressum/` und `/datenschutz/` (passend zur Canonical-URL, keine Weiterleitung mehr). Hero-Headline mit `text-wrap: balance`. Smoke-Test auf die neuen Links angepasst.
- **Warum:** Der Inhaber bietet mehr als Onepager an; die Texte sollen ansprechender klingen und Suchbegriffe natürlicher enthalten (Teil des SEO-Plans `memory/plans/seo.md`, Schritte 3–5).
- **Verifikation:** `npm test` grün (4 Tests). Sichtprüfung im Preview-Server.

## 2026-12-20 – Fix: Paket-Buttons öffnen direkt eine E-Mail & Preis-Rahmen verbessert
- **Was:** Die drei Buttons in `PricingSection.astro` („Unverbindlich anfragen“, „Paket anfragen“, „Beratung anfragen“) verlinken jetzt auf `mailto:info@glusic.de?subject=Anfrage: <Paket>` statt auf `#kontakt`. Nur das empfohlene Paket hat einen orangen Button, die anderen den neuen `.btn-outline` (blauer Rahmen). Empfohlenes Paket mit 2-px-Rahmen und Etikett „Empfohlen“. `scroll-padding-top: 88px` gegen den Sticky-Header. Smoke-Test prüft die drei `mailto:`-Links und den einen orangen Button.
- **Warum:** Der Kontaktbereich steht am Seitenende; ein Klick auf `#kontakt` scrollte kaum und wirkte kaputt. Gewünscht ist, dass die Buttons wie die E-Mail-Karte direkt eine E-Mail öffnen – mit dem gewählten Paket im Betreff.
- **Verifikation:** `npm test` grün (4 Tests); `mailto:`-Links im gebauten `dist/index.html` geprüft.

## 2026-12-20 – Farbpalette A „Tiefblau & Orange“ mit semantischen Farbvariablen
- **Was:** Farbvariablen in `src/styles/global.css` von Farbtonnamen (`--color-slate-*`, `--color-blue-*`, `--color-white`) auf Rollen umgestellt (`--color-ink`, `--color-text*`, `--color-on-dark*`, `--color-surface*`, `--color-border`, `--color-primary*`, `--color-cta*`, `--color-on-cta`); hartkodierte Hex-Werte durch Variablen ersetzt. Palette A: Tiefblau `#0B1F3A` als dunkle Fläche, Blau `#2563EB` für Links/Akzente/Logo, **Orange `#F97316`** (Hover `#EA580C`) mit dunkler Schrift nur für Anfrage-Buttons (`.btn-primary`), „.de“ im Header heller (`#60A5FA`). Logo, Favicon und OG-Bild bleiben unverändert.
- **Warum:** Buttons hatten dieselbe Farbe wie Logo und Links und fielen nicht auf; eine eigene CTA-Farbe lenkt den Blick auf die Anfrage. Farbwechsel sind künftig nur noch ein Variablenblock.
- **Verifikation:** Kontrast aller Kernpaare nachgerechnet (alle ≥ 4,5:1, z. B. Button-Text auf Orange 5,9:1, „.de“ im Header 6,5:1 statt vorher ~3,8:1). `npm test` grün. Sichtprüfung im Preview-Server auf Desktop und Mobil (375 px).

## 2026-12-20 – Preise angepasst
- **Was:** In `src/data/siteData.ts` *Setup & Build* von `800 € – 1.500 €` auf `500 € – 1.500 €` (einmalig) und *Care & Hosting (Standard)* von `300 € – 400 €` auf `300 € – 500 €` (pro Jahr) geändert. *Care & Hosting (Aktiv)* bleibt `ab 50 €` pro Monat.
- **Warum:** Neue Preisspannen laut Vorgabe des Inhabers.
- **Verifikation:** `npm test` grün; neue Preise in `dist/index.html` geprüft.
## 2026-12-20 – CI-Workflow: getestetes Build wird deployt
- **Was:** `.github/workflows/deploy.yml` („CI & Deploy“) neu strukturiert: Job `test` (Checkout, Node aus `.tool-versions`, `npm ci`, `npm test`) läuft bei Pull Requests, Push auf `master` und `workflow_dispatch`; nur auf `master` lädt er das getestete `dist/` per `actions/upload-pages-artifact@v5` hoch. Job `deploy` (nur `master`, nach grünem `test`) veröffentlicht dieses Artefakt mit `actions/deploy-pages@v5`. `withastro/action` entfällt, `pages`/`id-token`-Rechte nur noch im Deploy-Job, `concurrency: pages` verhindert parallele Deploys.
- **Warum:** Vorher wurde zweimal gebaut und ein anderes Build deployt als getestet; Node-Version jetzt identisch mit lokal.
- **Verifikation:** YAML geprüft, `npm test` lokal grün; CI-Lauf im Pull Request #4.

## 2026-12-20 – Neues Logo „glusic.de“ (Entwurf A: g-Monogramm)
- **Was:** Altes, falsches `public/logo.png` („eXsemt“) entfernt. Neu: `public/logo.svg` (Wortmarke mit g-Monogramm), `public/favicon.svg` (per `<link rel="icon">` eingebunden), `public/og-image.png` (1200×630, Quelle `assets-src/og-image.svg`, gerendert mit `rsvg-convert`). `og:image`/`twitter:image` zeigen jetzt auf `og-image.png` inkl. Breite, Höhe und Alt-Text. g-Monogramm als Inline-SVG im Header. `siteData.ts` um `favicon` und `ogImage` erweitert. Smoke-Test prüft die neuen Dateien, `og:image`-URL und Favicon-Link. `.claude/launch.json` für die Vorschau angelegt.
- **Warum:** Das alte Logo trug einen falschen Namen und war als Link-Vorschau viel zu klein (408×140); ein Favicon fehlte.
- **Verifikation:** `npm test` grün (Typecheck, Build, 3 Smoke-Tests). Sichtprüfung im Preview-Server: Header-Logo sichtbar, `/favicon.svg`, `/og-image.png`, `/logo.svg` liefern 200, `/logo.png` 404.

## 2026-12-20 – Branch- & Memory-Regel vor Commits verankert
- **Was:** Änderungen auf Feature-Branch `feat/b2b-landingpage` verschoben (`master` zurück auf `origin/master`), Pflichtregel „`memory/` immer vollständig vor jedem Commit aktualisieren + Feature-Branches nutzen“ in `AGENTS.md` und `memory/APPLICATION.md` ergänzt.
- **Warum:** Saubere Trennung zwischen `master` (Produktion) und Feature-Branches sowie verlässliche Memory-Aktualisierung vor jedem Commit.
- **Verifikation:** `git branch` geprüft (`feat/b2b-landingpage` aktiv, `master` auf `origin/master`).

## 2026-12-20 – E-Mail auf info@glusic.de gesetzt & WhatsApp vorerst auskommentiert
- **Was:** `email` in `src/data/siteData.ts` auf `info@glusic.de` aktualisiert; WhatsApp-Karte in `ContactSection.astro` und schwebenden WhatsApp-Button in `Footer.astro` auskommentiert; `src/pages/datenschutz.astro` und `memory/APPLICATION.md` angepasst.
- **Warum:** Eigene Domain-E-Mail-Adresse nutzen; WhatsApp wird später mit separater Nummer aktiviert.
- **Verifikation:** `npm run build` erfolgreich (`dist/`).

## 2026-12-20 – Anbietername in Impressum & Datenschutz auf „Vladimir Glusic“ gekürzt
- **Was:** `glusic.de – Vladimir Glusic` in `src/pages/impressum.astro` und `src/pages/datenschutz.astro` zu `Vladimir Glusic` geändert.
- **Warum:** Direkte Namensangabe des Verantwortlichen ohne Domain-Präfix.
- **Verifikation:** `npm run build` erfolgreich (`dist/`).

## 2026-12-20 – Datenschutzerklärung für glusic.de erstellt
- **Was:** `src/pages/datenschutz.astro` mit vollständiger DSGVO-Datenschutzerklärung (Verantwortlicher, GitHub Pages Hosting, Kontaktwege, Google Analytics, Betroffenenrechte) umgesetzt; `memory/APPLICATION.md` aktualisiert.
- **Warum:** Vervollständigung der rechtlichen Pflichtseiten neben dem Impressum.
- **Verifikation:** `npm run build` erfolgreich (`dist/datenschutz/index.html`).

## 2026-12-20 – Echte Kontaktdaten & Impressum von xsatz.de übernommen
- **Was:** `src/data/siteData.ts` (Telefon `+49 (0) 40 41 355 264`, WhatsApp, E-Mail `info@xsatz.de`) und `src/pages/impressum.astro` mit den realen Angaben von `xsatz.de/de/legal/imprint` befüllt; Hinweis zum direkten Memory-Update ohne Rückfrage in `memory/APPLICATION.md` ergänzt.
- **Warum:** Echte Anbieterkennzeichnung (§ 5 DDG / § 18 MStV) und reale Kontaktwege statt Platzhaltern.
- **Verifikation:** `npm run build` erfolgreich (`dist/`).

## 2026-12-20 – B2B One-Page-Landingpage (ohne Kontaktformular) umgesetzt
- **Was:** `src/data/siteData.ts`, `src/styles/global.css`, `src/pages/index.astro`, `impressum.astro`, `datenschutz.astro` sowie 8 Sektionskomponenten (`Header`, `HeroSection`, `BenefitsSection`, `ReferencesSection`, `PricingSection`, `FaqSection`, `ContactSection`, `Footer`) gemäß `memory/plans/glusic-b2b-landingpage.md` umgesetzt; `memory/APPLICATION.md` aktualisiert.
- **Warum:** Neue B2B-One-Page-Präsenz für `glusic.de` mit breiter Zielgruppe (Freelancer, Kanzleien, Steuerberater, Berater, Dienstleister & Handwerksbetriebe) und direktem Kontakt via WhatsApp, Telefon und E-Mail (ohne Formular).
- **Verifikation:** `npm run build` erfolgreich (`3 page(s) built in 283ms` in `dist/`).

## 2026-12-20 – Project Memory & Plan-First-Workflow eingerichtet
- **Was:** `memory/APPLICATION.md`, `memory/CHANGELOG.md`, `memory/plans/` angelegt und `AGENTS.md` um Memory- und Plan-First-Regeln erweitert; ersten Feature-Plan `memory/plans/glusic-b2b-landingpage.md` erstellt.
- **Warum:** Einheitliche Projektdokumentation und strukturierter Planungs-Workflow vor größeren Änderungen (analog zu `zeal-payment-case-study-tech-leads`).
- **Verifikation:** Dokumentations- und Planungs-Setup (keine Build-Änderungen).

## 2026-12-20 – GitHub Actions auf Node 24 aktualisiert
- **Was:** `.github/workflows/deploy.yml` auf `actions/checkout@v7`, `withastro/action@v6` und `actions/deploy-pages@v5` aktualisiert (`b01bed2` auf `master`).
- **Warum:** Beseitigung der Node.js-20-Deprecation-Warnungen im GitHub-Actions-Deployment.
- **Verifikation:** Workflow-Syntax und Action-Versionen über Context7 (`/withastro/docs`) verifiziert; Push auf `origin/master`.

## 2026-12-19 – Migration auf Astro 4 & TypeScript + GitHub Pages Workflow
- **Was:** Projekt von statischem HTML/Jekyll auf Astro 4 + TypeScript umgestellt (`package.json`, `astro.config.mjs`, `tsconfig.json`, `src/data/siteData.ts`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/styles/global.css`), `CNAME` und `logo.png` nach `public/` verschoben, `.tool-versions` (`nodejs 24.18.0`), `AGENTS.md` und `.github/workflows/deploy.yml` erstellt (PR #1 gemergt).
- **Warum:** Saubere, erweiterbare Architektur bei maximaler Performance und automatischem GitHub-Pages-Deployment.
- **Verifikation:** `npm install && npm run build` erfolgreich (`dist/index.html`, `dist/logo.png`, `dist/CNAME`), lokaler Dev-Server (`npm run dev`) getestet, GitHub Actions Deployment auf `https://www.glusic.de/` erfolgreich (`Success`).
