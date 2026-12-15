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
    'moc053 - Write your personal introduction, creative background, core strengths, and artistic vision here.',
};

export const SERVICES_DATA = {
  heading: 'Services',
  ctaLabel: 'Get in Touch',
  ctaHref: '#contact-footer',
  items: [
    {
      number: '[01]',
      title: 'moc054 - Service 01 Title -EG:Branding',
      tags: ['moc055 - Tag 01', 'moc056 - Tag 02', 'moc057 - Tag 03'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19bf',
    },
    {
      number: '[02]',
      title: 'moc058 - Service 02 Title -EG:Product Design',
      tags: ['moc059 - Tag 01', 'moc060 - Tag 02', 'moc061 - Tag 03'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19d4',
    },
    {
      number: '[03]',
      title: 'moc062 - Service 03 Title -EG:Development',
      tags: ['moc063 - Tag 01', 'moc064 - Tag 02', 'moc065 - Tag 03'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19e9',
    },
    {
      number: '[04]',
      title: 'moc066 - Service 04 Title -EG:Art Direction',
      tags: ['moc067 - Tag 01', 'moc068 - Tag 02', 'moc069 - Tag 03'],
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc19fe',
    },
    {
      number: '[05]',
      title: 'moc070 - Service 05 Title -EG:Motion Design',
      tags: ['moc071 - Tag 01', 'moc072 - Tag 02', 'moc073 - Tag 03'],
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
      title: 'moc074 - Reason 01 Title -EG:Creative ideas',
      description: 'moc075 - Describe your first key strength or unique value proposition.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a38',
    },
    {
      number: '[02]',
      title: 'moc076 - Reason 02 Title -EG:Expert in tools',
      description: 'moc077 - Describe your second key strength or technical expertise.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a45',
    },
    {
      number: '[03]',
      title: 'moc078 - Reason 03 Title -EG:Pixel-perfect design',
      description: 'moc079 - Describe your third key strength or quality standard.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1a52',
    },
    {
      number: '[04]',
      title: 'moc080 - Reason 04 Title -EG:Clean & minimal design',
      description: 'moc081 - Describe your fourth key strength or client collaboration advantage.',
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
      title: 'moc082 - Step 01 Title -EG:Send Email',
      description: 'moc083 - Describe the first stage of your workflow.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b08',
    },
    {
      step: '[STEP-2]',
      title: 'moc084 - Step 02 Title -EG:Meet Online',
      description: 'moc085 - Describe the second stage of your workflow.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b14',
    },
    {
      step: '[STEP-3]',
      title: 'moc086 - Step 03 Title -EG:Price Estimation',
      description: 'moc087 - Describe the third stage of your workflow.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1b20',
    },
    {
      step: '[STEP-4]',
      title: 'moc088 - Step 04 Title -EG:Work Together',
      description: 'moc089 - Describe the final delivery stage of your workflow.',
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
      question: 'moc090 - FAQ 01 Question? -EG:Can you work with wireframes or our existing designs?',
      answer: 'moc091 - Clear and helpful answer for FAQ 01.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bcd',
    },
    {
      question: 'moc092 - FAQ 02 Question? -EG:I have an agency. Can I outsource work to you?',
      answer: 'moc093 - Clear and helpful answer for FAQ 02.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bd9',
    },
    {
      question: 'moc094 - FAQ 03 Question? -EG:What happens after the design is ready & I approve it?',
      answer: 'moc095 - Clear and helpful answer for FAQ 03.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1be5',
    },
    {
      question: 'moc096 - FAQ 04 Question? -EG:What do I need to give you to get started?',
      answer: 'moc097 - Clear and helpful answer for FAQ 04.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bf1',
    },
    {
      question: 'moc098 - FAQ 05 Question? -EG:Do you charge for additional revisions?',
      answer: 'moc099 - Clear and helpful answer for FAQ 05.',
      wId: 'e62a77d9-c86d-abba-0650-e7e8e7fc1bfd',
    },
  ] satisfies FaqItem[],
};
