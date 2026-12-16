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
  nickname: 'moc008 -EG: your nickname',
  logoImageUrl: '',
  ctaLabel: 'Contact Me',
  ctaHref: '#contact-footer',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about-section' },
  { label: 'Services', href: '#home-services' },
  { label: 'My work', href: '#my-work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_MARQUEE_TEXT = {
  solidWord: 'moc009 -EG:SHOW YOUR',
  outlineWord: 'moc010 -EG:BEST',
  scrollLabel: 'SCROLL',
};

export const PERSONAL_INFO = {
  fullName: 'moc011 - Full Name',
  email: 'moc012-email@example.com',
  phone: 'moc013 - (+84) 000 000 000',
  officeLocation: 'moc014 - City, Country',
  copyright: 'moc015 - Copyright @Name. All Rights Reserved',
};

export const FOOTER_CONFIG = {
  headline: 'Have any project idea in your mind! Send a line about it.',
  emailLabel: 'Email:',
  phoneLabel: 'Phone:',
  officeLabel: 'Office location',
  formNamePlaceholder: 'Your name',
  formEmailPlaceholder: 'Your email',
  formServicePlaceholder: 'What services are you looking for?',
  formServiceOptions: [
    { value: 'moc017', label: 'moc017 - Service Option 01' },
    { value: 'moc018', label: 'moc018 - Service Option 02' },
    { value: 'moc019', label: 'moc019 - Service Option 03' },
  ] satisfies ServiceOptionItem[],
  formDescriptionPlaceholder: 'Project description',
  formSubmitLabel: 'Send Message',
  formSuccessMessage: 'Thank you! Your submission has been received!',
  formErrorMessage: 'Oops! Something went wrong while submitting the form.',
  creditPrefix: 'Portfolio by',
  creditLinkLabel: 'Quix Studio',
  creditLinkHref: 'https://webflow.com/templates/designers/quix-studio',
  secondaryLinkLabel: 'My Work',
  secondaryLinkHref: '#my-work',
  backToTopLabel: 'Back to top',
};
