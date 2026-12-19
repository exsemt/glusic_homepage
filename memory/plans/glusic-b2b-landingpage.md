# Feature-Plan: B2B One-Page Landingpage (`glusic.de`)

**Status:** Umgesetzt (2026-12-20)  
**Quelle:** Google Doc *„Website-Konzept & KI-Briefing: glusic.de“* + Nutzer-Anpassung zur Zielgruppe

---

## 1. Ziel & Positionierung (angepasst)

Aufbau einer performanten, mobiloptimierten B2B-One-Page-Website für **glusic.de** in **Astro 4 + TypeScript + nativem CSS** (Zero-Bloat-Prinzip gemäß `AGENTS.md`).

- **Zielgruppe (breiter gefasst):** Freelancer, Kanzleien, Steuerberater, Berater, lokale Dienstleister **sowie** Handwerksbetriebe – alle Selbstständigen und Betriebe, die eine professionelle Webpräsenz ohne schwerfälliges CMS benötigen.
- **Kernversprechen:** Schnelle, mobile One-Page-Websites ohne unnötigen Ballast – optimiert für direkte Kundenanfragen per WhatsApp, Telefon und schlankem Formular.
- **Tech-Trust:** Verbindung aus SaaS-Engineering (`xsatz.de`) und regionaler Praxis (`malermeister-andreas-heidelin.de`).

---

## 2. Design-Tokens & Architektur

- **Farben (`src/styles/global.css`):**
  - Primary Base: `#0F172A` (Slate 900)
  - Brand Accent: `#1E3A8A` (Blue 900)
  - Action CTA: `#2563EB` (Blue 600)
  - WhatsApp-Action: `#25D366` (exklusiv für WhatsApp-Trigger)
  - Background Light: `#F8FAFC` (Slate 50)
  - Text Dark: `#1E293B` / Text Muted: `#64748B`
- **Typografie & Icons:** System-Sans-Stack / optional lokal gehostete Webfonts (DSGVO-konform), Inline-SVGs (keine externen CDNs oder JS-Frameworks).

---

## 3. Geplante Dateien & Module

1. **`src/data/siteData.ts`:** Erweiterung um typisierte Daten für Navigation, Hero, Vorteile, Referenzen, Preismodelle, FAQ, Kontaktdaten und Footer.
2. **Komponenten unter `src/components/`:**
   - `Header.astro` – Sticky Navigation (`glusic.de`, Vorteile, Referenzen, Preise, FAQ, Button *„Unverbindlich anfragen“*, Mobile-Menü).
   - `HeroSection.astro` – Headline (*„Ihr Geschäft digital auf Augenhöhe.“* / breitere Zielgruppen-Subline), 2 CTAs (*„Projekt anfragen“*, *„Preise ansehen“*), Trust-Bar.
   - `BenefitsSection.astro` – 3 Spalten (*Maßgeschneidert & Mobil*, *Direkter Draht*, *Verlässliche SaaS-Technik*).
   - `ReferencesSection.astro` – 2 Referenz-Cards (`xsatz.de` & `malermeister-andreas-heidelin.de`).
   - `PricingSection.astro` – 3 Pakete (*Setup & Build* 800–1.500 € einmalig, *Care & Hosting Standard* 300–400 €/Jahr inkl. 4 Änderungen, *Care & Hosting Aktiv* ab 50 €/Monat).
   - `FaqSection.astro` – Häufige Fragen zu Kontingent, Verfall und Wartung/Hosting.
   - `ContactSection.astro` – Kontakt-Karten (Anruf, E-Mail, WhatsApp) + schlankes Anfrageformular (*Name*, *Unternehmen / Branche*, *E-Mail oder Telefon*, *Nachricht*, DSGVO-Checkbox).
   - `Footer.astro` + optional schwebender WhatsApp-Quick-Action-Button.
3. **`src/pages/index.astro`:** Zusammensetzen aller Sektionen in `BaseLayout.astro`.
4. **Optional (`src/pages/`):** Platzhalter-Seiten `impressum.astro` & `datenschutz.astro` (mit `noindex` bis echte Pflichtangaben vorliegen).

---

## 4. Entscheidungen

1. **Kein Kontaktformular vorerst:** `ContactSection.astro` bietet direkte Kontaktwege (Telefon, E-Mail, WhatsApp-Button) ohne Formular.
2. **Kontaktdaten:** Vorerst mit klar erkennbaren Platzhaltern in `src/data/siteData.ts` hinterlegt, später zentral austauschbar.

---

## 5. Verifikation

- `npm run build` fehlerfrei (`dist/` inkl. `CNAME`)
- Visuelle & responsive Prüfung über `npm run dev` (Desktop & Mobile)
- Nach Abschluss: `memory/CHANGELOG.md` und `memory/APPLICATION.md` aktualisieren.
