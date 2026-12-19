# Plan: Neues Logo „glusic.de“

**Status:** Umgesetzt (2026-12-20) – Entwurf A (g-Monogramm) gewählt

## Ziel
Das alte Logo `public/logo.png` („eXsemt“, Chrom-Look, 408×140) ist falsch und wird ersetzt durch ein schlichtes Logo mit dem Schriftzug **glusic.de**, passend zum Designsystem „Clean Tech meets Handwerk“.

## Ist-Stand
- Header (`src/components/Header.astro`) zeigt bereits den Text „glusic<span class="brand-dot">.de</span>“ – kein Bild.
- `logo.png` wird nur als `og:image` in `BaseLayout.astro` genutzt (über `siteData.logo.src`).
- Es gibt **kein Favicon**.

## Umsetzung
1. **`public/logo.svg`** – Wortmarke „glusic.de“: „glusic“ in `#0F172A`, „.de“ in `#2563EB`, dazu ein kleines Bildzeichen (Variante nach Auswahl).
2. **`public/favicon.svg`** – nur das Bildzeichen (quadratisch), eingebunden per `<link rel="icon">` in `BaseLayout.astro`.
3. **`public/og-image.png`** (1200×630) – Logo + Claim auf hellem Hintergrund `#F8FAFC`, als `og:image` / `twitter:image`. PNG, weil Social-Plattformen kein SVG anzeigen.
4. **Header** – Bildzeichen als Inline-SVG vor den bestehenden Text setzen (kein zusätzlicher Request, Lighthouse bleibt 100).
5. **`siteData.ts`** – `logo` auf `/logo.svg` umstellen, neues Feld `ogImage` für `/og-image.png`.
6. **`public/logo.png` löschen**, Smoke-Test in `tests/build.test.mjs` auf die neuen Dateien anpassen.

## Offene Entscheidungen
- Welche Bildzeichen-Variante (siehe Entwürfe im Chat): A „g-Monogramm“, B „Browserfenster“, C „reine Wortmarke“.
- Wie das OG-PNG erzeugt wird: einmalig lokal aus dem SVG rendern und als Datei einchecken (keine neue Abhängigkeit im Projekt).

## Verifikation
- `npm test` (Typecheck, Build, Smoke-Tests) grün.
- Sichtprüfung im Dev-Server: Header, Favicon im Tab, `og:image` als absolute URL im HTML.
- `memory/CHANGELOG.md` und `memory/APPLICATION.md` vor dem Commit aktualisieren.
