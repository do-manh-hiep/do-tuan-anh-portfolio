import { MARQUEE_VIDEOS, VIDEO_POPUPS, WORK_ROWS } from './portfolioData';

export { MARQUEE_VIDEOS };

export interface WorkVideoProject {
  id: string;
  number: string;
  title: string;
  category: string;
  posterUrl: string;
  mp4Url: string;
  webmUrl: string;
  youtubeEmbedUrl?: string;
}

const DEFAULT_CATEGORIES = [
  'Motion & Direction',
  'Commercial Film',
  'Visual Storytelling',
  'Brand Campaign',
  'Art Direction',
  'Showreel Cut',
];

// Tự động kế thừa toàn bộ 6 video dự án và link YouTube popup từ portfolioData.ts
export const MY_WORK_PROJECTS: WorkVideoProject[] = WORK_ROWS.flatMap((row) => row.items).map(
  (item, idx) => ({
    id: item.id,
    number: `[0${idx + 1}]`,
    title: item.title,
    category: DEFAULT_CATEGORIES[idx % DEFAULT_CATEGORIES.length],
    posterUrl: item.posterUrl,
    mp4Url: item.mp4Url,
    webmUrl: item.webmUrl,
    youtubeEmbedUrl: VIDEO_POPUPS[idx + 1]?.embedSrc,
  })
);

export const KATEM_ASSETS = {
  logoUrl:
    'https://cdn.prod.website-files.com/68b8885b8f6b98b35f5cc503/68b88c6f5ed94e21a390f6b5_a77a919e6043fd9d128e110a9efddfbc_Logo.svg',
  arrowBlackUrl:
    'https://cdn.prod.website-files.com/68b8885b8f6b98b35f5cc503/68b88c6f5ed94e21a390f6b7_c33bd6eee257e34f4b9b30572cd2f348_arrow-black.svg',
  arrowWhiteUrl:
    'https://cdn.prod.website-files.com/68b8885b8f6b98b35f5cc503/68b88c6f5ed94e21a390f6b6_d96735f6fa3820ec1c749d549d1bb30c_arrow-white.svg',
  hiEmojiUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7de_%F0%9F%91%8B.webp',
  submitArrowUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7f6_arrow-right-line.svg',
  footerPortraitUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7e0_Rectangle%2047.avif',
  downloadArrowUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e82d_Vector%20(2).svg',
  starFullUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7e3_Vector.svg',
  starHalfUrl:
    'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7f4_Vector%20(1).svg',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about-section' },
  { label: 'Services', href: '#home-services' },
  { label: 'My work', href: '#my-work' },
  { label: 'FAQ', href: '#faq' },
];

export const KATEM_PROFILE = {
  greeting: 'Hello there',
  name: 'Vu Trong Dai',
  aboutText:
    'A visionary Art Director from New York, showcases a portfolio of visually stunning campaigns that blend artistry and innovation. Her work spans multiple mediums, from print to digital, and demonstrates a keen eye for bold typography, striking imagery, and compelling storytelling.',
  email: 'vu.trong.dai@gmail.com',
  phone: '(+84) 123 456 789',
  officeLocation: 'xxx xxx, Ha Noi, Vietnam',
  copyright: 'Copyright @vu.trong.dai. All Rights Reserved',
};

export const SERVICES_LIST = [
  {
    number: '[01]',
    title: 'Branding',
    tags: ['Logo design', 'Creative direction', 'Identity design'],
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19bf',
  },
  {
    number: '[02]',
    title: 'Product Design',
    tags: ['Design system', 'Prototyping', 'User Interface design'],
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19d4',
  },
  {
    number: '[03]',
    title: 'Development',
    tags: ['Web apps', 'Landing pages', 'Websites'],
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19e9',
  },
  {
    number: '[04]',
    title: 'Art Direction',
    tags: ['Brand guidelines', 'Creative direction', 'Custom solutions'],
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19fe',
  },
  {
    number: '[05]',
    title: 'Motion Design',
    tags: ['Logo Animation', '2D & 3D Animation', 'Motion Graphics'],
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a13',
  },
];

export const WHY_CHOOSE_ME_LIST = [
  {
    number: '[01]',
    title: 'Creative ideas',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a38',
  },
  {
    number: '[02]',
    title: 'Expert in tools',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a45',
  },
  {
    number: '[03]',
    title: 'Pixel-perfect design',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a52',
  },
  {
    number: '[04]',
    title: 'Clean & minimal design',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a61',
  },
];

export const NUMBERS_LIST = [
  { value: '12', label: 'Years of experience', wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ad4' },
  { value: '60+', label: 'Projects completed', wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ada' },
  { value: '08', label: 'Award winner', wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ae0' },
  { value: '98%', label: 'Satisfied clients', wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ae6' },
  { value: '14+', label: 'Industries served', wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1aec' },
  { value: '8M+', label: 'Fundraised for clients', wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1af2' },
];

export const WORKING_PROCESS_LIST = [
  {
    step: '[STEP-1]',
    title: 'Send email',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b08',
  },
  {
    step: '[STEP-2]',
    title: 'Meet online',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b14',
  },
  {
    step: '[STEP-3]',
    title: 'Price estimation',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b20',
  },
  {
    step: '[STEP-4]',
    title: 'Work together',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b2c',
  },
];

export const CLIENT_REVIEWS_LIST = [
  {
    id: 'rev-1',
    logoUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7e2_Logo%20(1).svg',
    avatarUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7e7_Rectangle%2036.webp',
    name: 'Emily Davis',
    role: 'Founder, Designnest',
    quote:
      '"The designs were nothing short of spectacular. The designer has an incredible vision and the ability to translate ideas into visually stunning work. Our website traffic increased by 40% after the redesign"',
    infoBlockClass: 'reviewer-info-block-m',
    halfStar: false,
  },
  {
    id: 'rev-2',
    logoUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7f1_Logo%20(2).svg',
    avatarUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7e6_Rectangle%2039.webp',
    name: 'Michael Brown',
    role: 'Product Owner, Auraicons',
    quote:
      '"Their work brought our brand to life in a way we never imagined. The user experience improvements on our app are phenomenal. This designer is a true professional with unmatched talent in UI/UX design."',
    infoBlockClass: 'reviewer-info-block',
    halfStar: false,
  },
  {
    id: 'rev-3',
    logoUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7f3_Logo%20(3).svg',
    avatarUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7e4_Rectangle%2038.webp',
    name: 'Chris Wilson',
    role: 'COO, Logolaze',
    quote:
      '"We loved the dedication and meticulousness that The designer brought to the table. Every design was thoughtfully crafted and user-friendly. They made the entire process seamless and enjoyable."',
    infoBlockClass: 'reviewer-info-block',
    halfStar: true,
  },
  {
    id: 'rev-4',
    logoUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7f5_Logo%20(4).svg',
    avatarUrl:
      'https://cdn.prod.website-files.com/68b88ad5bf41a0f5c752eab7/67631cf992d0c17f2b67e7e7_Rectangle%2036.webp',
    name: 'Sarah Johnson',
    role: 'Marketing Manager, Graphicraft',
    quote:
      '"From the initial meeting to the final delivery, This designer demonstrated professionalism and creativity at every step. The designs perfectly reflected our brand’s personality. "',
    infoBlockClass: 'reviewer-info-block-m',
    halfStar: false,
  },
];

export const FAQ_LIST = [
  {
    question: 'Can you work with wireframes or our existing designs?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bcd',
  },
  {
    question: 'I have an agency. Can I outsource work to you?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bd9',
  },
  {
    question: 'What happens after the design is ready & I approve it?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1be5',
  },
  {
    question: 'What do I need to give you to get started?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bf1',
  },
  {
    question: 'Do you charge for additional revisions?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bfd',
  },
  {
    question: 'Can I outsource work to you? I have an agency',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.',
    wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1c09',
  },
];