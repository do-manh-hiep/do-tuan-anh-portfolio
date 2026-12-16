import { EXPERIENCE_YEARS } from './profile';

export const PROCESS = {
  eyebrow: 'How I work',
  heading: 'One loop, run every week.',
  steps: [
    {
      key: 'Dig',
      title: 'Research',
      text: 'I read 1-star reviews, comment sections and competitor ads before I write a single hook.',
    },
    {
      key: 'Make',
      title: 'AI production',
      text: 'ChatGPT and Claude for angles and scripts, AI visuals for scenes I can’t shoot. Idea to rough cuts in an afternoon.',
    },
    {
      key: 'Cut',
      title: 'Edit',
      text: 'First 3 seconds, text on screen, one CTA. Everything else is optional.',
    },
    {
      key: 'Test',
      title: 'Launch & read',
      text: 'Same concept, 3–5 hooks. Hook rate, CTR and CPA pick the winner, not me.',
    },
    {
      key: 'Scale',
      title: 'Iterate',
      text: 'Winners get budget and new variants. Losers get a two-line post-mortem.',
    },
  ],
};

export const HOOKS = {
  eyebrow: 'From my swipe file',
  heading: 'Hooks I’d put in the next test.',
  sub: 'Written for US yoga & activewear buyers. Each one is tagged with the angle it tests.',
  items: [
    { text: 'POV: you found leggings that don’t roll down mid-squat.', angle: 'Objection' },
    { text: 'Replying to @jess: yes, they’re squat-proof. Watch.', angle: 'Comment reply' },
    { text: 'My Pilates instructor asked where I got these.', angle: 'Social proof' },
    { text: '5′4″, 130 lbs, size S. Here’s the honest fit.', angle: 'Fit proof' },
    { text: 'Black Friday is the only week these drop under $40.', angle: 'Offer' },
    { text: 'New Year, same leggings? Not this time.', angle: 'Seasonal' },
  ],
};

export const ABOUT = {
  eyebrow: 'About',
  heading: 'Why one ad sells and the next one flops.',
  paragraphs: [
    'I studied International Business at Foreign Trade University and got pulled into e-commerce by that one question.',
    `For the past ${EXPERIENCE_YEARS} years I’ve been answering it for a US yoga & activewear brand: digging through reviews for angles, producing UGC-style videos with AI, cutting them in CapCut and running them on Meta myself.`,
    'The part I enjoy most is when a test I almost didn’t run becomes the ad that carries the month. Then I go find out why, and make five more.',
  ],
};

export const EXPERIENCE = {
  eyebrow: 'Experience',
  heading: 'Where the numbers come from.',
  jobs: [
    {
      role: 'Performance Marketer & AI Creative Producer',
      org: 'US Yoga & Activewear DTC brand · Shopify',
      period: `${EXPERIENCE_YEARS} yrs · Remote`,
      points: [
        'Ran Meta Ads sales campaigns end to end: creative testing, CPM/CTR/CPA/ROAS reads, budget scaling. Store reached $150K/month and $1.2M/year at 2.2–2.5 ROAS.',
        'Produced AI-assisted UGC, review and try-on videos for leggings, shorts and pants; built several hook variants from every winning concept.',
        'Planned seasonal pushes (Pre-BFCM, Black Friday, Holiday, New Year) across ads, Shopify offers and Klaviyo flows.',
      ],
    },
    {
      role: 'Bachelor of International Business',
      org: 'Foreign Trade University (FTU), Hanoi',
      period: 'Graduated',
      points: [],
    },
  ],
  toolkit: [
    { group: 'Ads & commerce', tools: ['Meta Ads Manager', 'Shopify', 'Klaviyo'] },
    { group: 'AI', tools: ['ChatGPT', 'Claude', 'AI image & video tools'] },
    { group: 'Edit & design', tools: ['CapCut', 'Canva'] },
  ],
};

export const FAQ = {
  eyebrow: 'FAQ',
  heading: 'Things recruiters usually ask.',
  items: [
    {
      q: 'Are you open to full-time and remote roles?',
      a: 'Yes. I’m looking for a full-time Content Marketing or Creative Strategist role with a US-facing e-commerce team, remote or in Hanoi.',
    },
    {
      q: 'Can you work with a US team’s schedule?',
      a: 'I’m on GMT+7 and already used to US launch calendars. I keep a few hours of daily overlap for reviews and live campaign checks, more during BFCM.',
    },
    {
      q: 'How do you use AI without making ads look fake?',
      a: 'I lock the script and beat sheet with what already converts, then use AI for scenes, models and variations. Close-ups of fabric and hands go first, since that’s where AI footage holds up best. AI-generated content is labeled.',
    },
    {
      q: 'What would your first 30 days look like?',
      a: 'Week 1: audit the ad account, reviews and competitors. Week 2: ship a first batch of hooks on your best product. Weeks 3–4: read the numbers, kill what lost and build variants of what won.',
    },
  ],
};
