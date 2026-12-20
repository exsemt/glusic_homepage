# Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Heller, moderner Startseiten-Look mit eigener Schrift, echten Referenz-Screenshots, Bento-Vorteilen und neuer „So läuft's ab“-Sektion – ohne Fremdanbieter und ohne Performance-Verlust.

**Architecture:** Bestehende Astro-Komponenten werden neu gestaltet, Inhalte bleiben in `src/data/siteData.ts`. Styling bleibt in `src/styles/global.css` (semantische Tokens). Bilder liegen in `src/assets/` und laufen über `astro:assets` (WebP, Größen, lazy).

**Tech Stack:** Astro 4, TypeScript strict, natives CSS, `@fontsource-variable/plus-jakarta-sans` (Build-Zeit), Node-Test-Runner (`tests/build.test.mjs`).

**Spec:** `memory/plans/redesign.md`

## Global Constraints
- Keine externen Ressourcen: Test „no third-party scripts, analytics, or external resources“ bleibt grün.
- Kein Client-Framework, keine Animationsbibliothek; einziges JS: Header-Menü, Hinweis-Banner, Einblende-Observer.
- Kontrast aller Text-/Button-Paare ≥ 4,5:1.
- Texte, Preise, E-Mail-Links, JSON-LD, noindex, Sitemap unverändert (bestehende Tests bleiben grün).
- Palette C „Petrol & Sand“ (Inhaber-Entscheidung 2026-12-20): `--color-ink #10302b`, `--color-text #23302d`, `--color-text-muted #4b5b57`, `--color-text-subtle #5f6e6a`, `--color-surface-alt #f7f3ec`, `--color-border #e7dfd1`, `--color-primary #0f766e`, `--color-primary-ink #0f5e58`, `--color-primary-light #5eead4`, `--color-primary-tint #e6f2ef`, `--color-cta #f59e0b`, `--color-cta-hover #fbbf24`, `--color-on-cta #10302b`. Logo, Favicons, OG-Bild und `themeColor` folgen der Palette.

## Review Focus
- Ohne JavaScript muss aller Inhalt sichtbar sein (Einblende-Effekt nur, wenn `html.js` gesetzt ist).
- `prefers-reduced-motion: reduce` → keine Bewegung.
- 375 px Breite: kein horizontales Scrollen (Geräte-Rahmen im Hero dürfen nicht überlaufen).
- Lange deutsche Wörter („Inhaltsänderungen“, „Selbstständige“) brechen sauber (`hyphens: auto`, `lang="de"`).
- Hero-Bild darf die Ladezeit nicht verschlechtern: Hero-Screenshot `loading="eager"` + `fetchpriority="high"`, alle anderen `lazy`, feste Breite/Höhe gegen Layout-Sprünge.

---

### Task 1: Palette C + eigene Schrift
**Files:** Modify `package.json`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `src/data/siteData.ts` (`themeColor '#10302b'`), `public/logo.svg`, `public/favicon.svg`, `public/favicon-48.png`, `public/apple-touch-icon.png`, `assets-src/og-image.svg` → `public/og-image.png`; Test `tests/build.test.mjs`
- [ ] Test `palette C is applied`: `index.html` enthält `--color-primary:#0f766e` und `theme-color" content="#10302b`; `logo.svg`/`favicon.svg` enthalten `#0F766E`, nicht `#2563EB`.
- [ ] Test `self-hosted font is bundled`: `index.html` enthält `@font-face` mit `Plus Jakarta Sans Variable` und `url(/_astro/…woff2)`; bestehender Fremdanbieter-Test bleibt grün.
- [ ] `npm test` → FAIL
- [ ] `npm install @fontsource-variable/plus-jakarta-sans`; in `BaseLayout.astro` `import '@fontsource-variable/plus-jakarta-sans';`; `--font-sans: 'Plus Jakarta Sans Variable', system-ui, sans-serif`.
- [ ] `npm test` → PASS; Commit.

### Task 2: Referenz-Screenshots
**Files:** Create `src/assets/references/{xsatz,malermeister}-{desktop,mobile}.webp`; Modify `src/data/siteData.ts` (`ReferenceItem` + `imageDesktop`, `imageMobile`: `ImageMetadata`), `src/components/ReferencesSection.astro`
**Interfaces:** Produces `siteData.references.items[i].imageDesktop|imageMobile` (für Task 3 und 5).
- [ ] Test `reference screenshots are optimized images`: `index.html` enthält ≥ 2 `<img` mit `src="/_astro/…webp"`, `width`, `height`, `alt` mit Referenzname.
- [ ] `npm test` → FAIL
- [ ] Screenshots per Headless-Chrome (Desktop 1440×900, Mobil 390×844), mit `magick` nach WebP (Qualität 80); in `siteData` importieren, in `ReferencesSection` mit `<Image>` ausgeben.
- [ ] `npm test` → PASS; Commit.

### Task 3: Header + Hero hell mit Geräte-Rahmen
**Files:** Modify `src/components/Header.astro`, `src/components/HeroSection.astro`, `src/styles/global.css`
**Interfaces:** Consumes Task 2 Bilder (XSatz Desktop im Laptop-Rahmen, Malermeister Mobil im Handy-Rahmen).
- [ ] Test `hero shows work samples`: Hero-Section enthält genau ein `<img` mit `fetchpriority="high"` und `loading="eager"`.
- [ ] `npm test` → FAIL
- [ ] Hero zweispaltig (≥ 960 px), hell (`--color-surface-alt` + dezenter Blau-Verlauf), Headline `clamp(2.4rem, 5.5vw, 4rem)`; Geräte-Rahmen per CSS; Header hell mit `backdrop-filter`, Logo dunkel.
- [ ] `npm test` → PASS; Sichtprüfung 1280 und 375 px; Commit.

### Task 4: Bento-Vorteile + „So läuft's ab“
**Files:** Modify `src/components/BenefitsSection.astro`, `src/data/siteData.ts` (`process: { title; subtitle; steps: { title; description }[] }`), `src/pages/index.astro`; Create `src/components/ProcessSection.astro`
- [ ] Test `process section lists three steps`: `id="ablauf"`, genau 3 `class="process-step"`, Überschrift „So läuft's ab“.
- [ ] `npm test` → FAIL
- [ ] Texte: 1 „Kurzes Gespräch“ – „Sie erzählen, was Sie brauchen. Sie erhalten eine ehrliche Einschätzung und einen klaren Preisrahmen.“ · 2 „Design & Umsetzung“ – „Wir gestalten und bauen Ihre Website und stimmen jeden Schritt mit Ihnen ab.“ · 3 „Online & betreut“ – „Ihre Seite geht live – und auf Wunsch kümmern wir uns weiter um Hosting und Änderungen.“ Navigation um „Ablauf“ (`#ablauf`) ergänzen. Bento: erste Kachel doppelt breit mit Ladezeit-Illustration (CSS/SVG).
- [ ] `npm test` → PASS; Commit.

### Task 5: Referenzen, Preise, FAQ, Kontakt, Footer im neuen Stil
**Files:** Modify `ReferencesSection.astro`, `PricingSection.astro`, `FaqSection.astro`, `ContactSection.astro`, `Footer.astro`, `global.css`
- [ ] Bestehende Tests (Preise-E-Mail-Links, genau ein oranger Button, Rechtslinks) laufen → PASS bleibt Pflicht.
- [ ] Referenz-Karten groß mit Screenshot; Preise luftiger, empfohlen mit Ring + Etikett; Kontakt als tiefblauer Abschluss-Block mit großen Telefon/E-Mail-Buttons.
- [ ] `npm test` → PASS; Kontrast der neuen Paare nachrechnen; Commit.

### Task 6: Einblenden beim Scrollen
**Files:** Create `src/components/Reveal.astro` (Script); Modify `BaseLayout.astro`, `global.css`
- [ ] Test `reveal is progressive`: `index.html` enthält `prefers-reduced-motion` und die Regel `.js .reveal`; kein `.reveal{opacity:0` ohne `.js`-Präfix.
- [ ] `npm test` → FAIL
- [ ] Inline-Script setzt `document.documentElement.classList.add('js')`; IntersectionObserver fügt `is-visible` hinzu.
- [ ] `npm test` → PASS; Commit.

### Task 7: Abschluss
- [ ] `npm test` grün; Sichtprüfung Desktop/Mobil, kein horizontales Scrollen bei 375 px.
- [ ] Screenshots dem Inhaber zeigen; `memory/CHANGELOG.md`, `memory/APPLICATION.md` aktualisieren; PR öffnen, nach Freigabe mergen.
