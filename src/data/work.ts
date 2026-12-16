export type Season = 'pre-bfcm' | 'bfcm' | 'holiday' | 'newyear';

export interface WorkBeat {
  time: string;
  text: string;
}

export interface WorkCase {
  id: string;
  number: string;
  title: string;
  product: string;
  brandLine: string;
  season: Season;
  seasonLabel: string;
  format: string;
  duration: string;
  myRole: string;
  hook: string;
  brief: string;
  idea: string;
  execution: string;
  beats: WorkBeat[];
  learned: string;
  nextTest: string;
  /** Thư mục HLS trong public/media */
  mediaDir: string;
}

export const WORK_SECTION = {
  eyebrow: 'Selected work',
  heading: 'Four ads, four seasons, one playbook.',
  sub: 'Every video below was made to sell during a specific moment of the US retail calendar. Tap one to see the brief, the idea and what I’d test next.',
  openLabel: 'Watch & read the case',
  labels: {
    brief: 'The brief',
    idea: 'The idea',
    execution: 'How it was cut',
    beats: 'Beat sheet',
    role: 'My role',
    learned: 'What I learned',
    next: 'What I’d test next',
    close: 'Close',
    prev: 'Previous case',
    next_case: 'Next case',
  },
};

export const WORK_CASES: WorkCase[] = [
  {
    id: 'nursing-pillow',
    number: '01',
    title: 'The comment that wrote the ad',
    product: 'Nursing support pillow',
    brandLine: 'Maternity & baby DTC',
    season: 'pre-bfcm',
    seasonLabel: 'Pre-Black Friday',
    format: 'Comment-reply UGC',
    duration: '0:13',
    myRole: 'Angle, script, edit, text overlays, offer end card',
    hook: '“Hello please my daughter is due with her baby any day now, where can I get her one?”',
    brief:
      'A pre-Black Friday push for a nursing pillow. The person scrolling is often not the new mom. It’s her mother, sister or best friend looking for a gift that actually helps.',
    idea:
      'Open on a comment from exactly that buyer, then show the problem without a word: a tired mom hunched over a newborn at night. Pillow goes in, posture changes in one cut.',
    execution:
      '13 seconds, no voiceover. The comment bubble carries the hook for the first 11 seconds, the demo carries the proof, and the last 3 seconds switch to the offer: 30% off, Pre-Black Friday ends at midnight.',
    beats: [
      { time: '0–4s', text: 'Comment bubble + pain: hunched over the baby in bed' },
      { time: '4–7s', text: 'Pillow goes in, one cut' },
      { time: '7–11s', text: 'Posture fixed, hands free for the bottle' },
      { time: '11–13s', text: '30% OFF · Pre-Black Friday ends midnight' },
    ],
    learned:
      'When the buyer isn’t the user, write the hook for the buyer. A comment reply lets the gifter see herself in the ad.',
    nextTest: 'Same edit with a partner asking instead of a mom, to open a second gifting audience.',
    mediaDir: 'nursing-pillow',
  },
  {
    id: 'scrunch-ugc',
    number: '02',
    title: 'Selling summer shorts in December',
    product: 'Seamless scrunch shorts',
    brandLine: 'Yoga & activewear DTC',
    season: 'holiday',
    seasonLabel: 'Holiday gifting',
    format: 'Creator haul UGC',
    duration: '0:15',
    myRole: 'Creator brief, shot list, pacing, color order',
    hook: 'Mailer bag opens and four colors hit the floor in the first second.',
    brief:
      'Shorts are a summer product. In December we needed a reason to buy them now: gifts, and New Year gym plans.',
    idea:
      'Stage the haul in a decorated living room, with tree, fireplace and plaid pillows, so the video reads as a gift, not a gym clip.',
    execution:
      'Fast unbox, close-up of the scrunch seam and the stretch, then a try-on in each color with a turn to show the fit. It ends with all four pairs in her arms. The bundle is the CTA.',
    beats: [
      { time: '0–2s', text: 'Unbox: four colors on the rug' },
      { time: '2–8s', text: 'Hold-up, stretch and scrunch close-ups' },
      { time: '8–13s', text: 'Try-on by the tree, color by color, with a turn' },
      { time: '13–15s', text: 'All the pairs in her arms' },
    ],
    learned:
      'Set dressing can move an off-season product. The shorts didn’t change, the moment around them did.',
    nextTest: 'A 6-second cut that opens on the try-on turn, for retargeting people who watched the full haul.',
    mediaDir: 'scrunch-ugc',
  },
  {
    id: 'scrunch-ai',
    number: '03',
    title: 'Same script, rebuilt with AI for the gym crowd',
    product: 'Seamless scrunch shorts',
    brandLine: 'Yoga & activewear DTC',
    season: 'newyear',
    seasonLabel: 'New Year, New Me',
    format: 'AI-produced UGC',
    duration: '0:15',
    myRole: 'AI concept & generation, beat-matching, edit',
    hook: 'Unbox on a yoga mat, then a hands-on stretch test inside 3 seconds.',
    brief:
      'The living-room haul worked. Reshooting it with new creators in new locations would take weeks we didn’t have before January.',
    idea:
      'Keep the beat sheet that already sold (unbox, stretch, try-on, bundle) and rebuild it with AI in a gym and studio setting for New Year resolution buyers.',
    execution:
      'Same 15-second structure in a new setting: yoga mat, dumbbell rack, studio shelves with gift boxes. More hand-on-fabric close-ups, because that’s where AI footage looks most real.',
    beats: [
      { time: '0–3s', text: 'Unbox on the mat, three colors laid out' },
      { time: '3–8s', text: 'Hands-on stretch and scrunch close-ups' },
      { time: '8–13s', text: 'Try-on in the gym and the studio' },
      { time: '13–15s', text: 'Bundle in arms, thumbs up' },
    ],
    learned:
      'AI is best at scaling a structure that’s already proven, not inventing one. Prove the script with real footage, then multiply settings and audiences.',
    nextTest: 'Three more settings (home workout, Pilates studio, outdoor run) and let hook rate pick the next one.',
    mediaDir: 'scrunch-ai',
  },
  {
    id: 'flare-pants',
    number: '04',
    title: 'Answering “will it fit me?” in frame one',
    product: 'Flare yoga dress pants',
    brandLine: 'Yoga & activewear DTC',
    season: 'bfcm',
    seasonLabel: 'Black Friday',
    format: 'AI-generated try-on',
    duration: '0:23',
    myRole: 'AI model & scene generation, fit overlays, edit, BF CTA',
    hook: '5′8″ · 145 lbs · Size M on screen from the very first frame.',
    brief:
      'Pants are the hardest thing to sell online. Shoppers want to see them on a body like theirs, and every return eats the margin.',
    idea:
      'Put the model’s height, weight and size on screen the whole time so each viewer can compare. Show the pants on body from every side, then the details: pockets, fabric, every color.',
    execution:
      '23 seconds with an AI-generated model and sets, labeled as AI-generated. A “Black Friday Deals” arrow points to the shop link throughout, and a flat lay of every color closes the video to sell the range.',
    beats: [
      { time: '0–3s', text: 'Fit stats + front and back views' },
      { time: '3–7s', text: 'Basket of folded colors, one pulled out' },
      { time: '7–9s', text: 'Styled full-body looks' },
      { time: '9–15s', text: 'Pocket demo on a flat lay' },
      { time: '15–17s', text: 'Back pockets and stretch, on body' },
      { time: '17–23s', text: 'Full color range, one by one' },
    ],
    learned:
      'Specs on screen beat adjectives. “Size M on 5′8″” answers a question “flattering fit” never does.',
    nextTest: 'The same edit with a second body type, then compare CTR by audience.',
    mediaDir: 'flare-pants',
  },
];
