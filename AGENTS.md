# AI Agent Guide (`AGENTS.md`) – Glusic Homepage

Diese Datei enthält alle Architektur-, Inhalts-, SEO- und Entwicklungsrichtlinien für KI-Agenten (Antigravity, Cursor, Claude Code, GitHub Copilot, Codex), die an diesem Projekt arbeiten.

---

## 1. Projektübersicht & Zielsetzung

- **Projekt:** Offizielle Homepage für **Glusic** (`www.glusic.de`).
- **Live-URL:** `https://www.glusic.de`
- **Architektur:** Statisch vorgerenderte Website mit **Astro** und **TypeScript**.
- **Kernziele:**
  1. **Maximale Performance & Lighthouse-Werte:** 100 % statisches HTML beim Build, Inline-CSS (`inlineStylesheets: 'always'`), minimales Client-JavaScript.
  2. **Einfachste Erweiterbarkeit:** Strikte Trennung zwischen typisierten Daten (`src/data/siteData.ts`) und Darstellungskomponenten (`src/components/*.astro` bzw. `src/layouts/*.astro`).
  3. **Saubere SEO- & Social-Meta-Basis:** Canonical-URL, OpenGraph-Tags und Twitter/X-Cards in `src/layouts/BaseLayout.astro`.

---

## 2. Tech-Stack & Befehle

- **Framework:** Astro 4 (`output: 'static'`)
- **Sprache:** TypeScript (`strict` über `tsconfig.json`)
- **Styling:** Natives, modernes CSS (`src/styles/global.css`) mit CSS-Variablen – **kein** jQuery, **kein** Bootstrap, **kein** schweres Client-Framework.
- **Hosting & Deployment:** GitHub Pages über `.github/workflows/deploy.yml` (Build-Verzeichnis: `dist/`, Custom Domain über `public/CNAME`).

### Wichtige Befehle
```bash
npm install       # Abhängigkeiten installieren
npm run dev       # Lokalen Entwicklungsserver starten (http://localhost:4321)
npm run build     # Statischen Produktions-Build nach ./dist erstellen (Pflichtcheck nach Änderungen!)
npm run preview   # Produktions-Build lokal testen
```

---

## 3. Verzeichnis- & Dateistruktur

```text
.
├── AGENTS.md                          # KI-Dokumentation & Architektur-Regeln
├── .github/workflows/deploy.yml       # GitHub-Actions-Deployment auf GitHub Pages (Branch: master)
├── astro.config.mjs                   # Astro-Konfiguration (site URL, Inline-Styles, HTML-Komprimierung)
├── package.json                       # Skripte & minimale Abhängigkeiten (astro, typescript)
├── tsconfig.json                      # Striktes TypeScript mit @/*-Pfadalias
├── public/                            # Statische Dateien (werden 1:1 nach dist/ kopiert)
│   ├── CNAME                          # Custom-Domain für GitHub Pages (www.glusic.de)
│   └── logo.png                       # Logo-Grafik
└── src/
    ├── data/
    │   └── siteData.ts                # SINGLE SOURCE OF TRUTH: Titel, Beschreibung, URLs & Assets
    ├── layouts/
    │   └── BaseLayout.astro           # <head>, SEO-Meta-Tags, OpenGraph/X-Cards, Analytics
    ├── pages/
    │   └── index.astro                # Startseite
    └── styles/
        └── global.css                 # Globales Designsystem & Layout-Styling
```

---

## 4. Workflows für häufige Erweiterungen

### A. Texte, Titel oder Meta-Daten ändern
1. Öffne `src/data/siteData.ts` und passe die entsprechenden Felder im Objekt `siteData` an.
2. `BaseLayout.astro` und `index.astro` übernehmen die Änderungen automatisch.

### B. Neue Sektion oder Unterseite hinzufügen
1. Erweitere bei Bedarf das Interface `SiteConfig` und `siteData` in `src/data/siteData.ts`.
2. Lege wiederverwendbare Sektionen unter `src/components/*.astro` bzw. neue Routen unter `src/pages/*.astro` an und nutze `BaseLayout`.
3. Führe nach jeder Änderung `npm run build` aus, um TypeScript- und Build-Fehler auszuschließen.

---

## 5. Strikte Regeln & Guardrails für KI-Agenten

1. **Performance & Zero-Bloat-Prinzip:**
   - Installiere **niemals** unnötige schwere Client-Bibliotheken (wie jQuery, Bootstrap oder große Runtime-Frameworks), solange natives CSS/TypeScript ausreicht.
2. **SEO & Social-Preview-Integrität:**
   - Entferne oder beschädige niemals Canonical-URL, OpenGraph-Tags oder Twitter/X-Cards in `src/layouts/BaseLayout.astro`.
3. **GitHub-Pages-Kompatibilität:**
   - `public/CNAME` muss erhalten bleiben, damit `www.glusic.de` beim Build in `dist/CNAME` landet.
