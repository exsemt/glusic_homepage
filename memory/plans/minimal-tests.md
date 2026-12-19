# Feature-Plan: Minimale Tests & CI-Integration (`feat/minimal-tests`)

**Status:** Entwurf (wartet auf Freigabe)

---

## 1. Ziel

Absicherung von TypeScript-Typen, Astro-Build, SEO-/CNAME-Integrität und Pflichtseiten über eine schlanke, abhängigkeitsfreie Test-Suite, die sowohl lokal (`npm test`) als auch automatisch in GitHub Actions (`.github/workflows/deploy.yml`) läuft.

---

## 2. Architektur & Module (Zero-Bloat)

1. **`package.json`:**
   - Neues Script `"test": "tsc --noEmit && astro build && node --test tests/build.test.mjs"` (nutzt den eingebauten `node:test`-Runner von Node 24 – **keine** zusätzlichen npm-Test-Frameworks nötig).
2. **`tests/build.test.mjs`:**
   - Prüft nach `astro build` das erzeugte `dist/`-Verzeichnis:
     - `dist/CNAME` vorhanden und enthält `www.glusic.de`
     - `dist/logo.png` vorhanden
     - `dist/index.html`, `dist/impressum/index.html`, `dist/datenschutz/index.html` vorhanden
     - SEO-/Meta-Tags (`<link rel="canonical"`, `og:title`, `twitter:card`) auf der Startseite vorhanden
     - Erwartete Kontaktdaten (`info@glusic.de`, `+49 (0) 40 41 355 264`), Links zu `/impressum` und `/datenschutz` sowie Impressums-/Datenschutz-Pflichtangaben (`Vladimir Glusic`, `DE465193430`, `GitHub Pages`) vorhanden.
3. **`.github/workflows/deploy.yml`:**
   - Trigger erweitern um `pull_request` auf `master` (damit Tests auch schon im PR laufen).
   - Neuer Job `test` (Node 24, `npm ci`, `npm test`).
   - Job `build` und `deploy` laufen `needs: test` und nur bei `push` auf `master` bzw. `workflow_dispatch` (keine Deployments aus PRs).

---

## 3. Verifikation

- Lokal `npm test` (TypeScript + Astro Build + `node --test`) vollständig grün.
- Nach Push & PR auf `feat/minimal-tests` läuft der `test`-Job in GitHub Actions grün.
- `memory/APPLICATION.md`, `memory/CHANGELOG.md` und Plan-Status vor dem Commit aktualisieren.
