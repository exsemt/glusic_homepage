# Design: Modernes Redesign der Startseite

**Status:** Freigegeben (2026-12-20) – Inhaber: „Ja, mach das.“

## Absicht
Die Seite ist das Schaufenster von glusic.de. Sie soll beim ersten Blick zeigen, dass hier moderne, schnelle Websites entstehen, und Besucher zur Anfrage bringen. Inhalte, Preise und Technik sind fertig – es geht um die Optik; dabei wird auch die Farbpalette modernisiert (Palette C, siehe unten).

## Warum die Seite heute nicht aktuell wirkt
- Keine Bilder der eigenen Arbeiten, nur Text und kleine Icons.
- Systemschrift – austauschbar.
- Jede Sektion gleich: Überschrift + drei gleiche weiße Karten.
- Dunkler Hero-Block, wenig Weißraum, keine Bewegung.

## Ziele
- Heller, großzügiger, moderner Look mit klarer Hierarchie.
- Echte Arbeitsproben sichtbar (Screenshots der Referenzen).
- Weniger Hemmschwelle zur Anfrage (Ablauf in drei Schritten).

## Nicht-Ziele
- Keine Änderung an Texten, Preisen, SEO-Daten, Rechtsseiten-Inhalten.
- Keine neuen Unterseiten.

## Anti-Ziele (wäre ein Fehlschlag, auch wenn es „funktioniert“)
- Langsamer als heute oder Lighthouse < 95.
- Fremdanbieter (Google Fonts, CDNs, Tracking) – der Test „keine externen Ressourcen“ muss grün bleiben.
- Schwere Client-Bibliotheken oder Animations-Frameworks.
- Schlechtere Lesbarkeit (Kontrast < WCAG AA).

## Ansätze (betrachtet)
1. **Neuer, heller Aufbau mit eigener Schrift und Referenz-Screenshots** (gewählt) – größter Effekt, bleibt statisch und schnell.
2. Nur Feinschliff (Schrift, Abstände, Schatten) am heutigen Aufbau – wenig Aufwand, aber die Seite bliebe „Vorlage“ ohne Arbeitsproben.
3. Fertiges Template/Framework (z. B. Tailwind-Theme) – schneller sichtbar, aber widerspricht Zero-Bloat-Regel und wirkt ebenfalls austauschbar.

## Entschiedenes Design
- **Schrift:** moderne variable Schrift (Plus Jakarta Sans), selbst ausgeliefert über `@fontsource-variable/plus-jakarta-sans` (Build-Zeit, Dateien liegen auf glusic.de). *(Claude-Entscheidung)*
- **Hero:** hell, große kräftige Hauptzeile (bestehender Text), Unterzeile, Buttons, Vertrauenspunkte; rechts echte Screenshots der Referenzen in Laptop- und Handy-Rahmen (CSS-Rahmen, Bilder als WebP, responsive `<picture>`/Astro-Bilder).
- **Header:** hell/transparent mit Unschärfe beim Scrollen, Logo, Navigation, oranger Anfrage-Button.
- **Vorteile:** „Bento“-Raster – Kacheln unterschiedlicher Größe, je eine kleine Illustration (Ladezeit-Anzeige, Handy mit Anruf-Button, Schild/Schloss).
- **Neu „So läuft's ab“:** drei Schritte (Gespräch → Umsetzung → Online), nummeriert, verbunden. Texte neu in `siteData`.
- **Referenzen:** große Karten mit Screenshot, Badge, Text, Link.
- **Preise:** bestehende Logik (empfohlen = orange, andere Rahmen-Button, E-Mail-Links), luftiger, empfohlenes Paket stärker hervorgehoben.
- **FAQ/Kontakt/Footer:** gleiche Inhalte, an den neuen Stil angepasst; Kontakt als auffälliger Abschluss-Block.
- **Farben:** Palette C „Petrol & Sand“ (vom Inhaber gewählt aus A/B/C/D): Sand `#F7F3EC` als Grundfläche, Petrol `#0F766E` als Akzent, Bernstein `#F59E0B` für Anfrage-Buttons, dunkles Petrol `#10302B` für Text, Footer und Kontaktblock. Logo, Favicons und OG-Bild werden umgefärbt.
- **Bewegung:** sanftes Einblenden beim Scrollen per CSS + kleinem IntersectionObserver; bei `prefers-reduced-motion` aus; ohne JS sofort sichtbar.

## Dem Umsetzer überlassen
Genaue Abstände, Radien, Schatten, Illustrationsdetails, Breakpoints – solange Kontrast, Performance und die Tests stimmen.

## Verifikation
- `npm test` grün (inkl. „keine externen Ressourcen“).
- Sichtprüfung Desktop und Mobil (375 px), Kontrast der Kernpaare nachgerechnet.
- Entwürfe/Screenshots dem Inhaber zeigen, bevor gemergt wird.
