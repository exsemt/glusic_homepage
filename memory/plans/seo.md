# Plan: SEO-Optimierung für Google (und KI-Suchen)

**Status:** Teilweise umgesetzt (2026-12-20): Schritte 3 (Titel/Beschreibung inkl. Ort), 4 (Texte) und 5 (interne Links) erledigt; Google Analytics entfernt. Entschieden: Ort = „Hamburg und deutschlandweit“. Rest (robots.txt, Sitemap, JSON-LD, Favicons) wartet auf Freigabe.

## Ziel
glusic.de soll bei Suchen wie „Website erstellen lassen Hamburg“, „Webdesign für Handwerker“ oder „Website für Kanzlei“ gefunden werden und in den Suchergebnissen ansprechend aussehen.

## Ist-Stand (Audit des Builds vom 2026-12-20)
Gut: eine `<h1>` pro Seite, Canonical-URLs, OpenGraph/X-Cards, Vorschaubild 1200×630, keine Bilder ohne `alt`, sehr kleine Seite (124 KB), `glusic.de` → `https://www.glusic.de/` per 301.

Lücken:
1. **Keine `robots.txt` und keine Sitemap** (beide 404 live).
2. **Keine strukturierten Daten (JSON-LD)** – Google kennt weder Firma, Ort, Telefon noch Preise oder die FAQ.
3. **Titel zu lang** (79 Zeichen, Google zeigt ~60) und **ohne Ort** – „Hamburg“ fehlt in Titel, Beschreibung und Text.
4. **Positionierung nur „One-Page“** – passt nicht mehr zum Angebot („vom Onepager bis zur individuellen Lösung“); die Texte sollen ohnehin überarbeitet werden.
5. **Interne Links ohne Schrägstrich** (`/impressum`), Canonical mit (`/impressum/`) → unnötige Weiterleitung.
6. **Favicon nur als SVG** – Google-Suchergebnisse und iOS brauchen zusätzlich PNG (48×48 bzw. `apple-touch-icon` 180×180).
7. Kleinigkeiten: `og:site_name`, `theme-color` fehlen.

## Umsetzung
1. **`public/robots.txt`** mit Verweis auf die Sitemap; **Sitemap** über `@astrojs/sitemap` (nur Build-Zeit, kein Client-JS) oder als kleine statische Datei.
2. **JSON-LD in `BaseLayout.astro`**, Daten aus `siteData.ts`:
   - `ProfessionalService` (Name, URL, Logo, Telefon, E-Mail, Adresse Hamburg, Einzugsgebiet Deutschland)
   - `OfferCatalog` mit den drei Paketen und Preisspannen
   - `FAQPage` aus den FAQ-Einträgen (Startseite)
3. **Titel und Beschreibung neu** (≤ 60 bzw. ≤ 155 Zeichen) mit Ort und breiterer Positionierung, z. B. Titel „Websites für Selbstständige & Betriebe in Hamburg | glusic.de“.
4. **Texte überarbeiten** (Hero, Vorteile, Preise, FAQ): breiter als „One-Page“, Suchbegriffe natürlich einbauen (Website erstellen lassen, Webdesign, Hamburg, Kanzlei, Handwerk). Neue FAQ-Einträge zu typischen Suchfragen („Was kostet eine Website?“, „Wie lange dauert es?“).
5. **Interne Links** auf `/impressum/` und `/datenschutz/` angleichen.
6. **Favicons**: `favicon-48.png` und `apple-touch-icon.png` aus `favicon.svg` rendern und einbinden.
7. `og:site_name` und `theme-color` ergänzen.
8. **Smoke-Tests** für robots.txt, Sitemap, gültiges JSON-LD, Titellänge.

## Außerhalb des Codes (nur der Inhaber kann das)
- **Google Search Console** einrichten, Domain bestätigen, Sitemap einreichen.
- **Google-Unternehmensprofil** (Maps) für Hamburg anlegen – größter Hebel für lokale Suchen.
- Hinweis: Google Analytics wird ohne Einwilligungsbanner geladen – das ist ein DSGVO-Risiko (eigenes Thema, nicht SEO).

## Offene Entscheidungen
- Ort: nur Hamburg oder „Hamburg & deutschlandweit“?
- Sitemap per `@astrojs/sitemap` (Standardweg) oder statisch?
- Texte: alle Abschnitte überarbeiten oder zuerst nur Hero + Titel?

## Verifikation
- `npm test` grün inkl. neuer SEO-Tests.
- JSON-LD mit dem Google Rich-Results-Test prüfen (nach Deploy).
- `memory/CHANGELOG.md` und `memory/APPLICATION.md` vor dem Commit aktualisieren.
