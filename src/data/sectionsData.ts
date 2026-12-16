export interface ExperienceItem {
  number: string;
  role: string;
  company: string;
  period: string;
  wId: string;
}

export interface NumberStatItem {
  value: string;
  label: string;
  wId: string;
}

export const EXPERIENCE_DATA = {
  heading: 'Working experience',
  ctaLabel: 'Get in Touch',
  ctaHref: '#contact-footer',
  items: [
    {
      number: '[01]',
      role: 'Performance Marketing & E-commerce Operator',
      company: 'US Yoga & Activewear Store (Meta Ads & Shopify)',
      period: '$150K/mo • $1.2M/yr Revenue',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a7e',
    },
    {
      number: '[02]',
      role: 'AI Creative Producer & Video Editor',
      company: 'AI Content, UGC & Activewear Ad Production',
      period: 'Hook Rate, CTR & ROAS Iteration',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a8c',
    },
    {
      number: '[03]',
      role: 'Creative Researcher & Ad Strategist',
      company: 'US Direct-to-Consumer Market Research',
      period: 'Competitor Spy, Pain Points & Angles',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a9a',
    },
    {
      number: '[04]',
      role: 'Lifecycle & Email Marketing Specialist',
      company: 'Klaviyo Automation & Seasonal Campaigns',
      period: 'Retention Flows & Conversion',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1aa8',
    },
    {
      number: '[05]',
      role: 'Bachelor of International Business',
      company: 'Foreign Trade University (FTU)',
      period: 'Graduated',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ab6',
    },
  ] satisfies ExperienceItem[],
};

export const NUMBERS_DATA = {
  heading: 'Numbers',
  ctaLabel: 'See My Work',
  ctaHref: '#my-work',
  items: [
    {
      value: '$150K',
      label: 'Peak monthly store sales',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ad4',
    },
    {
      value: '$1.2M',
      label: 'Annual store revenue',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ada',
    },
    {
      value: '2.2–2.5',
      label: 'Meta Ads ROAS',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ae0',
    },
    {
      value: '3 Sec',
      label: 'First-frame hook optimization',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1ae6',
    },
    {
      value: 'US',
      label: 'Primary DTC market focus',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1aec',
    },
    {
      value: '7+',
      label: 'AI & E-commerce tools mastered',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1af2',
    },
  ] satisfies NumberStatItem[],
};

export interface ServiceItem {
  number: string;
  title: string;
  tags: string[];
  wId: string;
}

export interface WhyChooseMeItem {
  number: string;
  title: string;
  description: string;
  wId: string;
}

export interface WorkingProcessItem {
  step: string;
  title: string;
  description: string;
  wId: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  wId: string;
}

export const ABOUT_DATA = {
  heading: 'About me',
  aboutText:
    'I’m Đỗ Tuấn Anh, a Performance Marketer and AI Creative Producer with hands-on experience scaling US E-commerce stores in the Yoga & Activewear niche. Focusing on Meta Ads, customer behavior research, and AI-assisted creative production, I combine analytical rigor with fast-paced video storytelling to uncover winning ad angles, lower acquisition costs, and grow revenue to $150K/month ($1.2M/year).',
};

export const SERVICES_DATA = {
  heading: 'Services',
  ctaLabel: 'Get in Touch',
  ctaHref: '#contact-footer',
  items: [
    {
      number: '[01]',
      title: 'AI Creative Production',
      tags: ['AI UGC & Video Ads', 'Product Visuals', 'Concept Scripting'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19bf',
    },
    {
      number: '[02]',
      title: 'Meta Ads Performance & Scaling',
      tags: ['Creative Testing', 'CPA & ROAS Optimization', 'Data-Driven Scaling'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19d4',
    },
    {
      number: '[03]',
      title: 'Creative Research & Angles',
      tags: ['Competitor Ad Analysis', 'Customer Pain Points', '3-Second Hooks'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19e9',
    },
    {
      number: '[04]',
      title: 'Creative Editing & Iteration',
      tags: ['Pacing & Text Overlays', 'Multi-Variant Testing', 'Hook Rate & CTR'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19fe',
    },
    {
      number: '[05]',
      title: 'Shopify & Klaviyo E-commerce',
      tags: ['Storefront Optimization', 'Promotional Offers', 'Automated Email Flows'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a13',
    },
  ] satisfies ServiceItem[],
};

export const MY_WORK_SECTION_DATA = {
  heading: 'My work',
  ctaLabel: 'Start a Project',
  ctaHref: '#contact-footer',
};

export const WHY_CHOOSE_ME_DATA = {
  heading: 'Why choose me?',
  ctaLabel: 'See My Work',
  ctaHref: '#my-work',
  items: [
    {
      number: '[01]',
      title: 'Data-driven creative angles',
      description:
        'Every hook, script, and visual concept is grounded in competitor ad research, customer pain points, and live Hook Rate, CTR, CPA, and ROAS metrics.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a38',
    },
    {
      number: '[02]',
      title: 'AI-powered production speed',
      description:
        'Combining ChatGPT, Claude, Canva, and CapCut to rapidly generate concepts, product visuals, and multiple high-converting video variants from one idea.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a45',
    },
    {
      number: '[03]',
      title: 'Proven US E-commerce results',
      description:
        'Experienced in operating and scaling a US Yoga & Activewear Shopify store to $150K/month and $1.2M/year with a 2.2–2.5 blended ROAS.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a52',
    },
    {
      number: '[04]',
      title: 'Full-funnel conversion focus',
      description:
        'Aligning Meta Ads creatives seamlessly with Shopify landing experiences, seasonal offers, and Klaviyo email flows to maximize customer value.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a61',
    },
  ] satisfies WhyChooseMeItem[],
};

export const WORKING_PROCESS_DATA = {
  heading: 'Working process',
  ctaLabel: 'Get in Touch',
  ctaHref: '#contact-footer',
  items: [
    {
      step: '[STEP-1]',
      title: 'Creative Research',
      description:
        'Audit competitor ads, buyer insights, and pain points to map out high-intent angles and scripts.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b08',
    },
    {
      step: '[STEP-2]',
      title: 'AI Content Production',
      description:
        'Leverage AI workflows to develop concepts, product imagery, and authentic UGC/review video assets.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b14',
    },
    {
      step: '[STEP-3]',
      title: 'Editing & Hook Variants',
      description:
        'Edit tight pacing, 3-second hooks, text overlays, and CTAs across multiple variations for split testing.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b20',
    },
    {
      step: '[STEP-4]',
      title: 'Testing & Scaling',
      description:
        'Monitor CPM, Hook Rate, CTR, CPA, and ROAS on Meta Ads to iterate winners and scale ad spend.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b2c',
    },
  ] satisfies WorkingProcessItem[],
};

export const FAQ_DATA = {
  heading: 'FAQ',
  ctaLabel: 'Ask a Question',
  ctaHref: '#contact-footer',
  items: [
    {
      question: 'What markets and product categories do you specialize in?',
      answer:
        'I specialize in US Direct-to-Consumer (DTC) E-commerce—specifically Yoga, Leggings, and Activewear—combining Meta Ads performance marketing with AI-driven video creative production.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bcd',
    },
    {
      question: 'How do you integrate AI into your creative workflow?',
      answer:
        'I use ChatGPT, Claude, Canva, and CapCut to speed up customer insight research, angle ideation, scriptwriting, product image generation, and UGC-style ad editing.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bd9',
    },
    {
      question: 'How do you evaluate and scale ad creatives on Meta Ads?',
      answer:
        'I launch structured creative tests with multiple 3-second hooks and pacing variants, tracking Hook Rate, CTR, CPA, and ROAS to double down on winning concepts and scale budgets profitably.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1be5',
    },
    {
      question: 'Do you also handle Shopify store optimization and Klaviyo emails?',
      answer:
        'Yes. Alongside Meta Ads and creative production, I manage Shopify product content, promotional offers, and Klaviyo automated email flows and seasonal campaigns.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bf1',
    },
    {
      question: 'What tools are included in your daily stack?',
      answer:
        'My core stack covers Meta Ads, Shopify, and Klaviyo for E-commerce execution, paired with ChatGPT, Claude, Canva, and CapCut for AI content creation and video editing.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bfd',
    },
  ] satisfies FaqItem[],
};
