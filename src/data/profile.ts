import portraitImg from '../assets/Snipaste_2026-12-16_13-07-10.png';
import hanoiImg from '../assets/dia-diem-du-lich-o-ha-noi-thumb.jpg';
import cvPdf from '../assets/CV_Do_Tuan_Anh_Updated.pdf';

/** Số năm kinh nghiệm hiển thị trên toàn trang. Đổi ở đây nếu cần. */
export const EXPERIENCE_YEARS = '1.5';

export const PERSON = {
  name: 'Đỗ Tuấn Anh',
  shortName: 'Tuấn Anh',
  email: 'tuananhdo24102004@gmail.com',
  location: 'Hanoi, Vietnam',
  timezone: 'GMT+7',
  cvUrl: cvPdf,
  cvFileName: 'Do_Tuan_Anh_CV.pdf',
  portraitUrl: portraitImg,
  hanoiUrl: hanoiImg,
};

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO = {
  eyebrow: 'Performance Marketer · AI Creative Producer',
  headlineLead: 'I make thumb-stopping ads for US DTC brands,',
  headlineAccent: 'then scale the ones that win.',
  sub: `${EXPERIENCE_YEARS} years writing hooks, producing AI-assisted UGC and running Meta Ads for a US yoga & activewear store doing $150K a month.`,
  primaryCta: { label: 'Watch my ads', href: '#work' },
  secondaryCta: { label: 'Download CV' },
  status: 'Open to Content Marketing roles',
  statusMeta: `${PERSON.location} · ${PERSON.timezone} · Happy to overlap with US hours`,
  cards: {
    left: { label: 'Hanoi', alt: 'Hanoi, Vietnam' },
    center: { label: 'Đỗ Tuấn Anh', alt: 'Portrait of Đỗ Tuấn Anh' },
    right: { label: 'AI × Meta Ads', alt: 'Frame from an AI-generated try-on ad' },
  },
  currently: 'Currently testing: AI try-on edits for New Year, New Me angles.',
};

export const PROOF = {
  items: [
    { value: '$150K', label: 'Peak monthly store revenue' },
    { value: '$1.2M', label: 'Annual store revenue' },
    { value: '2.2–2.5', label: 'Blended Meta Ads ROAS' },
    { value: '4', label: 'Seasons shipped: Pre-BFCM, BFCM, Holiday, New Year' },
  ],
  footnote:
    'Store-level numbers from the US activewear brand I ran creative and Meta Ads for. Brand name kept confidential.',
};

export const MARQUEE_WORDS = ['Research', 'Hook', 'Angle', 'Produce', 'Cut', 'Test', 'Scale'];

export const CONTACT = {
  heading: 'Got a product that deserves better ads?',
  sub: 'I reply within a day. Send a line about the role or the brand, and I’ll come back with a first idea for the hook.',
  emailCta: 'Email me',
  cvCta: 'Download CV',
  copyright: `© ${new Date().getFullYear()} Đỗ Tuấn Anh`,
  backToTop: 'Back to top',
};
