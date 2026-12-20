import { siteData } from '@/data/siteData';

const absolute = (path: string) => new URL(path, siteData.siteUrl).toString();

/** Liest „ab 500 €“ bzw. „500 € – 1.500 €“ als Zahlen. */
function parsePriceRange(price: string): { min: number; max?: number } {
  const numbers = (price.match(/\d[\d.]*/g) ?? []).map((n) => Number(n.replace(/\./g, '')));
  return { min: numbers[0] ?? 0, max: numbers[1] };
}

const unitCodeForPeriod: Record<string, string | undefined> = {
  'pro Jahr': 'ANN',
  'pro Monat': 'MON',
  'im Monat': 'MON',
};

export function businessJsonLd() {
  const { contact } = siteData;

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${absolute('/')}#business`,
    name: siteData.brand,
    url: absolute('/'),
    description: siteData.description,
    logo: absolute(siteData.logo.src),
    image: absolute(siteData.ogImage.src),
    email: contact.email,
    telephone: contact.phoneHref.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      postalCode: contact.address.postalCode,
      addressLocality: contact.address.city,
      addressCountry: contact.address.country,
    },
    areaServed: contact.areaServed.map((name) => ({
      '@type': name === 'Deutschland' ? 'Country' : 'City',
      name,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: siteData.pricing.title,
      itemListElement: siteData.pricing.tiers.map((tier) => {
        const { min, max } = parsePriceRange(tier.price);
        const unitCode = unitCodeForPeriod[tier.period];
        return {
          '@type': 'Offer',
          name: tier.name,
          description: tier.description,
          priceSpecification: {
            '@type': unitCode ? 'UnitPriceSpecification' : 'PriceSpecification',
            priceCurrency: 'EUR',
            minPrice: min,
            ...(max ? { maxPrice: max } : {}),
            ...(unitCode ? { unitCode } : {}),
          },
        };
      }),
    },
  };
}

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteData.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
