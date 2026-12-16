import portraitImg from '../assets/Snipaste_2026-12-16_13-07-10.png';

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
  title: 'Đỗ Tuấn Anh | Performance Marketing & AI Creative Production',
  description:
    'Portfolio of Đỗ Tuấn Anh — Performance Marketer & AI Creative Producer specializing in US E-commerce, Yoga & Activewear, Meta Ads scaling, and high-converting AI video creatives.',
  keywords:
    'Đỗ Tuấn Anh, Do Tuan Anh, Performance Marketing, AI Creative Production, Meta Ads, Shopify, Klaviyo, E-commerce, Yoga Activewear, US Market',
  author: 'Đỗ Tuấn Anh',
  ogTitle: 'Đỗ Tuấn Anh — Performance Marketing & AI Creative Production',
  ogDescription:
    'Scaling US E-commerce brands in Yoga & Activewear to $150K/month and $1.2M/year with data-driven Meta Ads and AI-powered creative production.',
  ogImage: portraitImg,
  faviconUrl: '',
  appleTouchIconUrl: '',
};
