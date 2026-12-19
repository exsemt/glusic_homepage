export interface NavItem {
  label: string;
  href: string;
}

export interface BenefitItem {
  icon: 'mobile' | 'message' | 'shield';
  title: string;
  description: string;
}

export interface ReferenceItem {
  name: string;
  domain: string;
  url: string;
  badge: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  featured?: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  brand: string;
  title: string;
  description: string;
  siteUrl: string;
  locale: string;
  analyticsId: string;
  logo: {
    src: string;
    alt: string;
  };
  favicon: string;
  ogImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    trustItems: string[];
  };
  benefits: {
    title: string;
    subtitle: string;
    items: BenefitItem[];
  };
  references: {
    title: string;
    subtitle: string;
    items: ReferenceItem[];
  };
  pricing: {
    title: string;
    subtitle: string;
    tiers: PricingTier[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    whatsappLabel: string;
  };
  footer: {
    note: string;
    links: NavItem[];
  };
}

export const siteData: SiteConfig = {
  brand: 'glusic.de',
  title: 'glusic.de – Schnelle One-Page-Websites für Unternehmen & Selbstständige',
  description:
    'Schlanke, mobile One-Page-Websites für Freelancer, Kanzleien, Steuerberater, Berater, lokale Dienstleister und Handwerksbetriebe – ohne CMS-Ballast.',
  siteUrl: 'https://www.glusic.de',
  locale: 'de_DE',
  analyticsId: 'G-17PJP7TB78',
  logo: {
    src: '/logo.svg',
    alt: 'glusic.de Logo',
  },
  favicon: '/favicon.svg',
  ogImage: {
    src: '/og-image.png',
    alt: 'glusic.de – Schnelle One-Page-Websites für Selbstständige, Kanzleien & Betriebe',
    width: 1200,
    height: 630,
  },
  navigation: [
    { label: 'Vorteile', href: '#vorteile' },
    { label: 'Referenzen', href: '#referenzen' },
    { label: 'Preise', href: '#preise' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Kontakt', href: '#kontakt' },
  ],
  hero: {
    eyebrow: 'Websites für Selbstständige, Kanzleien & Betriebe',
    headline: 'Ihr Auftritt digital auf Augenhöhe.',
    subline:
      'Schnelle, mobile One-Page-Websites für Freelancer, Kanzleien, Steuerberater, Berater und Handwerksbetriebe – ohne unnötigen Ballast, optimiert für direkte Kundenanfragen per WhatsApp, Telefon und E-Mail.',
    primaryCta: { label: 'Projekt anfragen', href: '#kontakt' },
    secondaryCta: { label: 'Preise ansehen', href: '#preise' },
    trustItems: [
      'Gehostet in DE / EU',
      'Ladezeit unter 1 Sekunde',
      'Inkl. SSL & laufender Pflege',
    ],
  },
  benefits: {
    title: 'Warum eine schlanke One-Page-Website?',
    subtitle:
      'Gebaut für maximale Klarheit, schnelle Kontaktaufnahme und null Wartungsaufwand.',
    items: [
      {
        icon: 'mobile',
        title: 'Kompakt & Mobiloptimiert',
        description:
          'Konzipiert für Kunden unterwegs, im Büro oder auf der Baustelle. Klare Struktur und Ladezeiten unter einer Sekunde auf jedem Gerät.',
      },
      {
        icon: 'message',
        title: 'Direkter Kundendraht',
        description:
          'Hürdenfreie Kontaktwege über WhatsApp-Direktchat, Click-to-Call und E-Mail – genau dort, wo Ihre Kunden anfragen möchten.',
      },
      {
        icon: 'shield',
        title: 'Verlässliche SaaS-Technik',
        description:
          'Moderne statische Webarchitektur ohne schwerfällige CMS-Plugins. Sicher vor Sicherheitslücken, Updates und Datenbank-Ausfällen.',
      },
    ],
  },
  references: {
    title: 'Aus der Praxis',
    subtitle:
      'Verbindung aus moderner SaaS-Softwareentwicklung und praxisnaher Kundenansprache.',
    items: [
      {
        name: 'XSatz',
        domain: 'xsatz.de',
        url: 'https://www.xsatz.de',
        badge: 'SaaS & E-Invoicing',
        description:
          'Eigene SaaS-Plattform für elektronische Rechnungen (ZUGFeRD / XRechnung). Belegt höchste Standards bei Datensicherheit, Skalierbarkeit und Codequalität.',
      },
      {
        name: 'Malermeister Andres Heidalin',
        domain: 'malermeister-andres-heidalin.de',
        url: 'https://www.malermeister-andres-heidalin.de',
        badge: 'Handwerk & Praxis',
        description:
          'Live-Praxisbeispiel aus dem regionalen Handwerk: klare Leistungsübersicht, schnelle mobile Ladezeit und direkte Kundenansprache.',
      },
    ],
  },
  pricing: {
    title: 'Transparente Pakete',
    subtitle:
      'Klare Konditionen ohne versteckte Agentur-Kosten oder laufende Plugin-Gebühren.',
    tiers: [
      {
        name: 'Setup & Build',
        price: '800 € – 1.500 €',
        period: 'einmalig',
        description:
          'Schlüsselfertige Umsetzung Ihrer neuen Website – von der Struktur bis zum Go-Live.',
        features: [
          'Konzeption & responsive Umsetzung',
          'Saubere SEO- & Social-Preview-Basis',
          'WhatsApp-, Telefon- & E-Mail-Integration',
          'Deployment & Custom-Domain-Setup',
        ],
        ctaLabel: 'Unverbindlich anfragen',
      },
      {
        name: 'Care & Hosting (Standard)',
        price: '300 € – 400 €',
        period: 'pro Jahr',
        featured: true,
        description:
          'Rundum-sorglos-Betrieb inklusive flexiblem Jahreskontingent für Text- und Bildänderungen.',
        features: [
          'High-Speed-Hosting, Domain & SSL',
          'Automatische Backups & Monitoring',
          '4 Inhaltsänderungen pro Jahr inklusive',
          'Änderungen verfallen nicht quartalsweise',
        ],
        ctaLabel: 'Paket anfragen',
      },
      {
        name: 'Care & Hosting (Aktiv)',
        price: 'ab 50 €',
        period: 'pro Monat',
        description:
          'Für Kanzleien, Berater oder Betriebe mit regelmäßigem Aktualisierungsbedarf.',
        features: [
          'Alle Leistungen aus Standard inklusive',
          'Regelmäßige Inhalts- & Angebotsupdates',
          'Monatlich flexibel oder jährlich abrechenbar',
          'Transparente Abrechnung bei Mehrbedarf',
        ],
        ctaLabel: 'Beratung anfragen',
      },
    ],
  },
  faq: {
    title: 'Häufige Fragen',
    subtitle: 'Kurz und klar beantwortet.',
    items: [
      {
        question: 'Was passiert, wenn ich mehr als 4 Änderungen im Jahr brauche?',
        answer:
          'Zusätzliche Anpassungen werden transparent und fair nach tatsächlichem Zeitaufwand abgerechnet. Vor Arbeitsbeginn erhalten Sie eine klare Einschätzung.',
      },
      {
        question: 'Verfallen ungenutzte Änderungen aus dem Jahreskontingent?',
        answer:
          'Nein. Die 4 Inklusiv-Änderungen gelten flexibel über das gesamte Vertragsjahr hinweg und können einzeln oder gebündelt abgerufen werden.',
      },
      {
        question: 'Muss ich mich um Server, Backups oder Updates kümmern?',
        answer:
          'Nein. Durch die statische Architektur entstehen keine Plugin- oder Datenbank-Risiken. Hosting, Domain, SSL-Verschlüsselung und Backups sind vollständig abgedeckt.',
      },
    ],
  },
  contact: {
    title: 'Unverbindlich ins Gespräch kommen',
    subtitle:
      'Schreiben Sie kurz per E-Mail oder rufen Sie direkt an.',
    email: 'info@glusic.de',
    phoneDisplay: '+49 (0) 40 41 355 264',
    phoneHref: 'tel:+494041355264',
    // WhatsApp vorübergehend deaktiviert bis eigene Nummer hinterlegt ist
    whatsappHref: '',
    whatsappLabel: 'Per WhatsApp schreiben',
  },
  footer: {
    note: 'Schnelle One-Page-Websites für Selbstständige, Kanzleien, Berater & Handwerksbetriebe.',
    links: [
      { label: 'Impressum', href: '/impressum' },
      { label: 'Datenschutz', href: '/datenschutz' },
    ],
  },
};
