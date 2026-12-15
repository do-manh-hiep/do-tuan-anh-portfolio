export interface SeoConfig {
  lang: string;
  title: string;
  description: string;
  keywords: string;
  author: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  faviconUrl: string;
  appleTouchIconUrl: string;
}

export const SEO_CONFIG: SeoConfig = {
  lang: 'en',
  title: 'moc001 - Website Title | Creative Portfolio',
  description: 'moc002 - SEO meta description summarizing your creative direction, video production, and portfolio.',
  keywords: 'moc003 - portfolio, video artist, creative director, motion design',
  author: 'moc004 - Author Full Name',
  ogTitle: 'moc005 - Open Graph Social Title',
  ogDescription: 'moc006 - Open Graph Social Description',
  ogImage: '/moc007-og-cover.jpg',
  faviconUrl: '',
  appleTouchIconUrl: '',
};
