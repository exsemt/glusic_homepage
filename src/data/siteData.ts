export interface SiteConfig {
  title: string;
  description: string;
  siteUrl: string;
  locale: string;
  analyticsId: string;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export const siteData: SiteConfig = {
  title: 'Welcome to Glusic',
  description: 'Glusic – Offizielle Homepage (www.glusic.de)',
  siteUrl: 'https://www.glusic.de',
  locale: 'de_DE',
  analyticsId: 'G-17PJP7TB78',
  logo: {
    src: '/logo.png',
    alt: 'Glusic Logo',
    width: 470,
    height: 130,
  },
};
