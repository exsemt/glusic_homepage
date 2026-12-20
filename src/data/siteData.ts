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
    { label: 'Beispiele', href: '#referenzen' },
    { label: 'Preise', href: '#preise' },
    { label: 'Fragen', href: '#faq' },
    { label: 'Kontakt', href: '#kontakt' },
  ],
  hero: {
    eyebrow: 'Aus Hamburg – für Betriebe in der Region und ganz Deutschland',
    headline: 'Ihr Handwerk steht für Qualität. Ihre Website sollte das sofort zeigen.',
    subline:
      'Wir bauen übersichtliche Websites für Betriebe aus der Region. Ihre Kunden sehen auf einen Blick, was Sie anbieten – und können Ihnen mit einem Klick schreiben oder direkt anrufen. So kommen neue Aufträge ganz unkompliziert bei Ihnen an.',
    primaryCta: { label: 'Projekt besprechen', href: '#kontakt' },
    secondaryCta: { label: 'Preise ansehen', href: '#preise' },
    trustItems: [
      'Sicher und zuverlässig betreut',
      'Funktioniert gut auf dem Handy',
      'Wir kümmern uns um alles',
    ],
  },
  benefits: {
    title: 'Warum eine solche Website?',
    subtitle: 'Damit Kunden Sie finden, Ihnen vertrauen und sich direkt melden.',
    items: [
      {
        icon: 'mobile',
        title: 'Gut lesbar – besonders auf dem Handy',
        description:
          'Die meisten Menschen suchen heute unterwegs nach einem Betrieb. Unsere Seiten öffnen sich sofort und zeigen alles Wichtige ohne langes Suchen oder Zoomen.',
      },
      {
        icon: 'message',
        title: 'Kunden melden sich direkt bei Ihnen',
        description:
          'Ob per Anruf, WhatsApp oder kurzem Formular: Wer eine Frage oder einen Auftrag hat, findet den Weg zu Ihnen in wenigen Sekunden.',
      },
      {
        icon: 'shield',
        title: 'Sorglos und zuverlässig',
        description:
          'Sie müssen sich weder um Technik noch um Updates kümmern. Wir halten Ihre Seite sicher, aktuell und jederzeit erreichbar – Sie konzentrieren sich auf Ihre Arbeit.',
      },
    ],
  },
  process: {
    title: 'So läuft die Zusammenarbeit ab',
    subtitle: 'In drei einfachen Schritten zu Ihrer neuen Website.',
    steps: [
      {
        title: 'Kurzes Gespräch',
        description:
          'Sie erzählen uns, was Ihr Betrieb macht und welche Aufträge Sie sich wünschen. Das geht ganz entspannt am Telefon oder per E-Mail.',
      },
      {
        title: 'Wir bauen Ihre Seite',
        description:
          'Wir schreiben klare Texte und gestalten eine saubere Übersicht für Ihre Leistungen. Sie schauen in Ruhe drüber und geben uns Rückmeldung.',
      },
      {
        title: 'Ihre Seite geht online',
        description:
          'Sobald alles passt, schalten wir die Website frei. Ab diesem Tag können neue Kunden Sie direkt finden und kontaktieren.',
      },
    ],
  },
  references: {
    title: 'Beispiele aus der Praxis',
    subtitle: 'Vom Handwerksbetrieb bis zum eigenen Programm.',
    items: [
      {
        name: 'XSatz',
        domain: 'xsatz.de',
        url: 'https://www.xsatz.de',
        badge: 'Software für Rechnungen',
        description:
          'Unser eigenes Programm für digitale Rechnungen. Es zeigt, dass wir zuverlässige und sichere Software für Unternehmen bauen.',
        imageDesktop: xsatzDesktop,
        imageMobile: xsatzMobile,
      },
      {
        name: 'Malermeister Andres Heidalin',
        domain: 'malermeister-andres-heidalin.de',
        url: 'https://www.malermeister-andres-heidalin.de',
        badge: 'Handwerk',
        description:
          'Ein echtes Beispiel aus dem Handwerk: klar aufgebaut, sympathisch und darauf ausgelegt, dass neue Kunden schnell den Kontakt finden.',
        imageDesktop: malermeisterDesktop,
        imageMobile: malermeisterMobile,
      },
    ],
  },
  pricing: {
    title: 'Preise & Pakete',
    subtitle: 'Klare Preise ohne versteckte Kosten.',
    tiers: [
      {
        name: 'Erstellung Ihrer Website',
        price: 'ab 500 €',
        originalPrice: 'ab 1.000 €',
        discountLabel: '−50 %',
        period: 'einmalig',
        description: 'Einmal zahlen, fertig nutzbar.',
        features: [
          'Persönliche Besprechung',
          'Verständliche Texte',
          'Klares Design für Handy und Computer',
          'Anbindung von WhatsApp, Telefon und Kontaktformular',
        ],
        ctaLabel: 'Projekt besprechen',
      },
      {
        name: 'Hosting & Pflege (Standard)',
        price: 'ab 300 €',
        period: 'pro Jahr',
        featured: true,
        description: 'Ihre Seite bleibt sicher, erreichbar und aktuell.',
        features: [
          'Ihre Internetadresse (Domain)',
          'Sicherer Speicherplatz',
          'Regelmäßige Sicherungen',
          'Bis zu 2 Text- oder Bildänderungen pro Jahr, flexibel über 12 Monate nutzbar',
        ],
        ctaLabel: 'Paket anfragen',
      },
      {
        name: 'Pflege (Aktiv)',
        price: 'ab 50 €',
        period: 'im Monat',
        description:
          'Für Betriebe, die häufiger neue Bilder, Aktionen oder Informationen zeigen möchten.',
        features: [
          'Alles aus Standard inklusive',
          'Häufiger neue Bilder, Aktionen und Infos',
          'Monatlich kündbar',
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
        question: 'Muss ich die Texte selbst schreiben?',
        answer:
          'Nein. Im kurzen Gespräch klären wir alles Wichtige, und wir formulieren die Texte verständlich für Sie aus.',
      },
      {
        question: 'Was passiert, wenn ich mehr als 2 Änderungen im Jahr brauche?',
        answer:
          'Kein Problem. Zusätzliche Änderungen sprechen wir vorher ab und rechnen sie fair nach Aufwand ab.',
      },
      {
        question: 'Verfallen ungenutzte Änderungen?',
        answer:
          'Nein. Sie können Ihre 2 Änderungen über das ganze Jahr hinweg frei nutzen – einzeln oder gesammelt.',
      },
      {
        question: 'Muss ich mich um die Technik kümmern?',
        answer:
          'Nein. Wir übernehmen die laufende Betreuung, damit Ihre Seite dauerhaft sicher und erreichbar bleibt.',
      },
    ],
  },
  contact: {
    title: 'Lassen Sie uns kurz sprechen',
    subtitle:
      'Sie möchten eine einfache Website für Ihren Betrieb oder haben eine Frage? Rufen Sie uns an oder schreiben Sie uns eine E-Mail. Wir melden uns zeitnah persönlich bei Ihnen.',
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
