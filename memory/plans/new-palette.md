# Plan: Neue, modernere Farbpalette

**Status:** Umgesetzt (2026-12-20) – Palette A „Tiefblau & Orange“ gewählt (C kurz ausprobiert, dann verworfen). Logo, Favicon und OG-Bild bleiben blau (Schritt 4 entfällt).

## Ziel
Die Seite soll moderner wirken und Besucher schneller zur Anfrage bringen. Hebel: eine Akzentfarbe, die **nur** für Handlungsaufrufe (CTAs) genutzt wird und sich klar vom Rest abhebt, plus frischere Grund- und Flächenfarben.

## Ist-Stand
- Alle Farben liegen als CSS-Variablen in `src/styles/global.css` (42 Verwendungen), benannt nach Farbtönen (`--color-slate-900`, `--color-blue-600` …).
- Aktuell: Dunkelblau/Slate + Blau `#2563EB`. CTAs haben dieselbe Farbe wie Links und Logo – sie stechen nicht heraus.
- Logo, Favicon und OG-Bild (PR #4) nutzen `#2563EB`.

## Umsetzung
1. **Semantische Variablen** statt Farbtonnamen: `--color-bg`, `--color-surface`, `--color-ink`, `--color-ink-muted`, `--color-primary`, `--color-primary-dark`, `--color-cta`, `--color-cta-hover`, `--color-on-cta`, `--color-border`. Alte Variablen in `global.css` ersetzen – künftige Farbwechsel sind dann ein Block von ~10 Zeilen.
2. **Palette einsetzen** (Auswahl siehe Entwürfe im Chat).
3. **CTA-Buttons** („Unverbindlich anfragen“, Hero-CTAs, Preis-Karten) auf `--color-cta` umstellen; Links und Akzente bleiben `--color-primary`.
4. **Logo, Favicon, OG-Bild** an die neue Primärfarbe anpassen (falls sie sich ändert) und `og-image.png` neu rendern.
5. **Kontrast prüfen:** Text und Buttons mindestens WCAG AA (4,5:1).

## Offene Entscheidungen
- Palette A, B oder C.
- Branch: `feat/new-palette`, aufbauend auf `feat/new-logo` (PR #4), weil das Logo die Farben mitnutzt.

## Verifikation
- `npm test` grün.
- Sichtprüfung im Preview-Server (Desktop + Mobil), Kontrastwerte der Kernpaare nachgerechnet.
- `memory/CHANGELOG.md` und `memory/APPLICATION.md` vor dem Commit aktualisieren.
