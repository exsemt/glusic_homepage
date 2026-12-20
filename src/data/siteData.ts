import type { ImageMetadata } from 'astro';
import xsatzDesktop from '@/assets/references/xsatz-desktop.webp';
import xsatzMobile from '@/assets/references/xsatz-mobile.webp';
import malermeisterDesktop from '@/assets/references/malermeister-desktop.webp';
import malermeisterMobile from '@/assets/references/malermeister-mobile.webp';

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
  imageDesktop: ImageMetadata;
  imageMobile: ImageMetadata;
}

export interface PricingTier {
  name: string;
  price: string;
  /** Früherer Preis, wird durchgestrichen angezeigt. */
  originalPrice?: string;
  /** Kurzer Hinweis zum Rabatt, z. B. „−50 %“. */
  discountLabel?: string;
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
  logo: {
    src: string;
    alt: string;
  };
  favicon: string;
  faviconPng: string;
  appleTouchIcon: string;
  themeColor: string;
  sitemapPages: string[];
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
  process: {
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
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
    address: {
      street: string;
      postalCode: string;
      city: string;
      country: string;
    };
    areaServed: string[];
    whatsappHref: string;
    whatsappLabel: string;
  };
  cookieNotice: {
    text: string;
    linkLabel: string;
    linkHref: string;
    buttonLabel: string;
  };
  footer: {
    note: string;
    links: NavItem[];
  };
}

export const siteData: SiteConfig = {
  brand: 'glusic.de',
  title: 'Websites & Web-Lösungen aus Hamburg | glusic.de',
  description:
    'Websites aus Hamburg für ganz Deutschland: vom Onepager bis zur individuellen Web-Anwendung – für Selbstständige, Kanzleien, Beratungen und Handwerk.',
  siteUrl: 'https://www.glusic.de',
  locale: 'de_DE',
  logo: {
    src: '/logo.svg',
    alt: 'glusic.de Logo',
  },
  favicon: '/favicon.svg',
  faviconPng: '/favicon-48.png',
  appleTouchIcon: '/apple-touch-icon.png',
  themeColor: '#10302b',
  sitemapPages: ['/'],
  ogImage: {
    src: '/og-image.png',
    alt: 'glusic.de – Ihre digitale Lösung aus einer Hand, vom Onepager bis zur Web-Anwendung',
    width: 1200,
    height: 630,
  },
  navigation: [
    { label: 'Vorteile', href: '#vorteile' },
    { label: 'Ablauf', href: '#ablauf' },
    { label: 'Referenzen', href: '#referenzen' },
    { label: 'Preise', href: '#preise' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    eyebrow: 'Aus Hamburg – für Selbstständige & Betriebe in ganz Deutschland',
    headline: 'Ihre digitale Lösung aus einer Hand.',
    subline:
      'Vom schnellen Onepager bis zur individuellen Web-Anwendung: Wir planen, bauen und betreuen, was Ihr Geschäft online braucht – modern, schnell geladen und so gestaltet, dass aus Besuchern Anfragen werden.',
    primaryCta: { label: 'Projekt anfragen', href: '#kontakt' },
    secondaryCta: { label: 'Preise ansehen', href: '#preise' },
    trustItems: [
      'Aus Hamburg, deutschlandweit für Sie da',
      'Ladezeit unter 1 Sekunde',
      'Inkl. SSL & laufender Pflege',
    ],
  },
  benefits: {
    title: 'Warum glusic.de?',
    subtitle:
      'Klein starten, später mitwachsen – mit Technik, die Ihnen Arbeit abnimmt, statt neue zu machen.',
    items: [
      {
        icon: 'mobile',
        title: 'Schnell & mobil',
        description:
          'Ihre Seite lädt in unter einer Sekunde – im Büro genauso wie unterwegs oder auf der Baustelle. Das schätzen Ihre Kunden und auch Google.',
      },
      {
        icon: 'message',
        title: 'Kurzer Weg zur Anfrage',
        description:
          'Anruf, E-Mail oder WhatsApp mit einem Klick: Ihre Kunden erreichen Sie genau in dem Moment, in dem sie sich entschieden haben.',
      },
      {
        icon: 'shield',
        title: 'Sicher & wartungsarm',
        description:
          'Moderne Technik ohne anfällige Plugins und Datenbanken: weniger Angriffsfläche, keine Update-Sorgen – und Spielraum für mehr, wenn Ihr Geschäft wächst.',
      },
    ],
  },
  process: {
    title: 'So läuft’s ab',
    subtitle: 'In drei Schritten zu Ihrer neuen Website – ohne Fachchinesisch und mit klaren Absprachen.',
    steps: [
      {
        title: 'Kurzes Gespräch',
        description:
          'Sie erzählen, was Sie brauchen. Sie erhalten eine ehrliche Einschätzung und einen klaren Preisrahmen.',
      },
      {
        title: 'Design & Umsetzung',
        description:
          'Wir gestalten und bauen Ihre Website und stimmen jeden Schritt mit Ihnen ab.',
      },
      {
        title: 'Online & betreut',
        description:
          'Ihre Seite geht live – und auf Wunsch kümmern wir uns weiter um Hosting und Änderungen.',
      },
    ],
  },
  references: {
    title: 'Aus der Praxis',
    subtitle:
      'Vom regionalen Handwerksbetrieb bis zur eigenen Software-Plattform.',
    items: [
      {
        name: 'XSatz',
        domain: 'xsatz.de',
        url: 'https://www.xsatz.de',
        badge: 'SaaS & E-Invoicing',
        description:
          'Eigene SaaS-Plattform für E-Rechnungen (ZUGFeRD / XRechnung) – entwickelt mit hohen Ansprüchen an Datensicherheit, Skalierbarkeit und Codequalität.',
        imageDesktop: xsatzDesktop,
        imageMobile: xsatzMobile,
      },
      {
        name: 'Malermeister Andres Heidalin',
        domain: 'malermeister-andres-heidalin.de',
        url: 'https://www.malermeister-andres-heidalin.de',
        badge: 'Handwerk & Praxis',
        description:
          'Website für einen Malerbetrieb aus der Region: klare Leistungsübersicht, schnell auf dem Handy und ein direkter Draht zum Meister.',
        imageDesktop: malermeisterDesktop,
        imageMobile: malermeisterMobile,
      },
    ],
  },
  pricing: {
    title: 'Transparente Preise',
    subtitle:
      'Klare Preisrahmen statt Überraschungen – ohne versteckte Kosten oder laufende Plugin-Gebühren.',
    tiers: [
      {
        name: 'Setup & Build',
        price: 'ab 500 €',
        originalPrice: 'ab 1.000 €',
        discountLabel: '−50 %',
        period: 'einmalig',
        description:
          'Ihre neue Website schlüsselfertig – vom Konzept bis zum Go-live. Größere Projekte und Web-Anwendungen kalkulieren wir individuell.',
        features: [
          'Konzept, Design & Umsetzung für alle Geräte',
          'Suchmaschinen-Grundlagen & Link-Vorschau',
          'Kontakt per Telefon, E-Mail oder WhatsApp',
          'Veröffentlichung inkl. eigener Domain',
        ],
        ctaLabel: 'Unverbindlich anfragen',
      },
      {
        name: 'Care & Hosting (Standard)',
        price: 'ab 300 €',
        period: 'pro Jahr',
        featured: true,
        description:
          'Rundum versorgt: Hosting, Sicherheit und ein festes Kontingent für Text- und Bildänderungen.',
        features: [
          'Schnelles Hosting, Domain & SSL',
          'Automatische Backups & Überwachung',
          '4 Inhaltsänderungen pro Jahr inklusive',
          'Änderungen frei übers Jahr verteilbar',
        ],
        ctaLabel: 'Paket anfragen',
      },
      {
        name: 'Care & Hosting (Aktiv)',
        price: 'ab 50 €',
        period: 'pro Monat',
        description:
          'Für alle, die ihre Seite regelmäßig aktualisieren oder Schritt für Schritt ausbauen möchten.',
        features: [
          'Alles aus Standard inklusive',
          'Regelmäßige Inhalts- & Angebotsupdates',
          'Monatlich oder jährlich abrechenbar',
          'Mehraufwand transparent abgerechnet',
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
        question: 'Bauen Sie nur Onepager?',
        answer:
          'Nein. Viele Kunden starten mit einer kompakten Seite – wir bauen aber auch mehrseitige Websites und individuelle Web-Anwendungen. Erzählen Sie uns, was Sie vorhaben, und Sie erhalten eine ehrliche Einschätzung.',
      },
      {
        question: 'Was passiert, wenn ich mehr als 4 Änderungen im Jahr brauche?',
        answer:
          'Zusätzliche Anpassungen rechnen wir fair nach tatsächlichem Aufwand ab. Vorher erhalten Sie eine klare Einschätzung – ohne Überraschungen.',
      },
      {
        question: 'Verfallen ungenutzte Änderungen aus dem Jahreskontingent?',
        answer:
          'Nein. Die 4 inklusiven Änderungen gelten für das ganze Vertragsjahr und können einzeln oder gebündelt abgerufen werden.',
      },
      {
        question: 'Muss ich mich um Server, Backups oder Updates kümmern?',
        answer:
          'Nein. Hosting, Domain, SSL-Verschlüsselung und Backups übernehmen wir. Und weil die Seite ohne Plugins und Datenbank auskommt, gibt es auch keine riskanten Updates.',
      },
    ],
  },
  contact: {
    title: 'Lassen Sie uns über Ihr Projekt sprechen',
    subtitle:
      'Rufen Sie an oder schreiben Sie eine kurze E-Mail – Sie erhalten eine ehrliche Einschätzung, ganz unverbindlich.',
    email: 'info@glusic.de',
    phoneDisplay: '+49 (0) 40 41 355 264',
    phoneHref: 'tel:+494041355264',
    address: {
      street: 'Brookdeich 248a',
      postalCode: '21029',
      city: 'Hamburg',
      country: 'DE',
    },
    areaServed: ['Hamburg', 'Deutschland'],
    // WhatsApp vorübergehend deaktiviert bis eigene Nummer hinterlegt ist
    whatsappHref: '',
    whatsappLabel: 'Per WhatsApp schreiben',
  },
  cookieNotice: {
    text: 'Diese Website verwendet nur technisch notwendige Funktionen, um Ihnen die Seite optimal bereitzustellen – keine Tracking- oder Werbe-Cookies.',
    linkLabel: 'Mehr erfahren',
    linkHref: '/datenschutz/',
    buttonLabel: 'OK',
  },
  footer: {
    note: 'Websites und Web-Lösungen aus Hamburg – für Selbstständige, Kanzleien, Beratungen und Handwerksbetriebe in ganz Deutschland.',
    links: [
      { label: 'Impressum', href: '/impressum/' },
      { label: 'Datenschutz', href: '/datenschutz/' },
    ],
  },
};
