import portraitImg from '../assets/Snipaste_2026-12-16_13-07-10.png';
import hanoiImg from '../assets/dia-diem-du-lich-o-ha-noi-thumb.jpg';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceOptionItem {
  value: string;
  label: string;
}

export const SITE_ASSETS = {
  arrowBlackUrl:
    'https://cdn.prod.website-files.com/68b8885b8f6b98b35f5cc503/68b88c6f5ed94e21a390f6b7_c33bd6eee257e34f4b9b30572cd2f348_arrow-black.svg',
  arrowWhiteUrl:
    'https://cdn.prod.website-files.com/68b8885b8f6b98b35f5cc503/68b88c6f5ed94e21a390f6b6_d96735f6fa3820ec1c749d549d1bb30c_arrow-white.svg',
  submitArrowUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7f6_arrow-right-line.svg',
  downloadArrowUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e82d_Vector%20(2).svg',
};

export const HEADER_CONFIG = {
  nickname: 'Đỗ Tuấn Anh',
  logoImageUrl: '',
  ctaLabel: 'Contact Me',
  ctaHref: '#contact-footer',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about-section' },
  { label: 'Services', href: '#home-services' },
  { label: 'Experience', href: '#experience' },
  { label: 'My work', href: '#my-work' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_DATA = {
  greetingText: 'Hello there',
  hiEmojiUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7de_%F0%9F%91%8B.webp',
  leftCard: {
    label: 'Based in Hanoi, Vietnam',
    imageUrl: hanoiImg,
    imageAlt: 'Hanoi, Vietnam',
  },
  centerCard: {
    prefix: 'I’m ',
    name: 'Đỗ Tuấn Anh',
    imageUrl: portraitImg,
    imageAlt: 'Đỗ Tuấn Anh portrait',
  },
  rightCard: {
    label: 'AI Creative & Meta Ads',
    imageUrl:
      'https://cdn.prod.website-files.com/68b8885b8f6b98b35f5cc503/68b8ab665cf9317374219246_image%20(1).avif',
    imageAlt: 'Performance Marketing & AI Creative Production',
  },
};

export const PERSONAL_INFO = {
  fullName: 'Đỗ Tuấn Anh',
  email: 'tuananhdo24102004@gmail.com',
  phone: 'US E-commerce • Yoga & Activewear',
  officeLocation: 'Hanoi, Vietnam',
  copyright: '© 2026 Đỗ Tuấn Anh. All Rights Reserved.',
};

export const FOOTER_CONFIG = {
  headline: 'Have any project or campaign in mind? Send a line about it.',
  emailLabel: 'Email:',
  phoneLabel: 'Specialization:',
  officeLabel: 'Location:',
  formNamePlaceholder: 'Your name',
  formEmailPlaceholder: 'Your email',
  formServicePlaceholder: 'What services are you looking for?',
  formServiceOptions: [
    { value: 'ai-creative-production', label: 'AI Creative Production (UGC & Video Ads)' },
    { value: 'meta-ads-scaling', label: 'Meta Ads Performance & Scaling' },
    { value: 'creative-research-testing', label: 'Creative Research & Hook Testing' },
    { value: 'shopify-klaviyo-retention', label: 'Shopify & Klaviyo E-commerce Optimization' },
  ] satisfies ServiceOptionItem[],
  formDescriptionPlaceholder: 'Project or campaign description',
  formSubmitLabel: 'Send Message',
  formSuccessMessage: 'Thank you! Your submission has been received!',
  formErrorMessage: 'Oops! Something went wrong while submitting the form.',
  creditPrefix: 'Portfolio of',
  creditLinkLabel: 'Đỗ Tuấn Anh',
  creditLinkHref: '#top',
  secondaryLinkLabel: 'My Work',
  secondaryLinkHref: '#my-work',
  backToTopLabel: 'Back to top',
};
