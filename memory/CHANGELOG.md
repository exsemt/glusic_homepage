# Changelog (`CHANGELOG.md`) – Glusic Homepage

Chronologisches Protokoll aller umgesetzten Änderungen (neueste Einträge oben).

---

## 2026-12-20 – Preise angepasst
- **Was:** In `src/data/siteData.ts` *Setup & Build* von `800 € – 1.500 €` auf `500 € – 1.500 €` (einmalig) und *Care & Hosting (Standard)* von `300 € – 400 €` auf `300 € – 500 €` (pro Jahr) geändert. *Care & Hosting (Aktiv)* bleibt `ab 50 €` pro Monat.
- **Warum:** Neue Preisspannen laut Vorgabe des Inhabers.
- **Verifikation:** `npm test` grün; neue Preise in `dist/index.html` geprüft.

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
