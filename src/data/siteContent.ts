import heroWorkshopImg from '../assets/images/hero_team_workshop_1795436144720.jpg';
import facilitatorPortraitImg from '../assets/images/facilitator_portrait_1795436143698.jpg';
import workshopMaterialsImg from '../assets/images/workshop_materials_1795436143365.jpg';

export const MEDIA = {
  heroWorkshop: heroWorkshopImg,
  facilitatorPortrait: facilitatorPortraitImg,
  workshopMaterials: workshopMaterialsImg,
};

export const SITE_CONFIG = {
  coachName: 'Beth Maguire',
  brandName: 'Beth Maguire',
  practiceSubtitle: 'Executive & Leadership Coaching · Dublin & Ireland',
  oneLineHook: 'Develop your people. Build stronger teams. See the ROI.',
  subHeadline:
    'Practical 1-on-1 executive coaching, Everything DiSC® leadership offsites, and team change support—in-person in Dublin & Ireland, and online.',
  email: 'hello@bethmaguirecoaching.ie',
  linkedinUrl: 'https://www.linkedin.com',
  locationNote: 'Dublin, Ireland (In-person & Online)',
  copyrightYear: '2026',
};

export const ROI_RESEARCH = [
  {
    stat: '70%',
    claim: 'of team engagement variance comes down to the manager',
    source: 'Gallup',
  },
  {
    stat: '7×',
    claim: 'median return on investment from executive coaching',
    source: 'ICF & PwC',
  },
  {
    stat: '#1',
    claim: 'driver of team performance is psychological safety & clarity',
    source: 'McKinsey',
  },
];

export const TRUST_CLIENTS = [
  'Northbridge Health Tech',
  'Harbour & Co. Advisory',
  'Celtic Grid Energy',
  'Liffey BioLabs',
  'Mercer & Byrne Legal',
];

export const ACCREDITATIONS = [
  'Certified Everything DiSC® Practitioner',
  'Executive & Leadership Coach',
  'Dublin & Online',
];

export interface QuizOption {
  label: string;
  points: 1 | 2 | 3;
}

export interface QuizQuestion {
  id: string;
  number: string;
  dimension: string;
  prompt: string;
  options: QuizOption[];
}

export const TEAM_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: '01',
    dimension: 'Effectiveness',
    prompt: "When a big problem lands on your team's desk, what usually happens?",
    options: [
      { label: 'It lands back on my plate to fix.', points: 1 },
      { label: 'I step in to guide them through most of it.', points: 2 },
      { label: 'My team handles it and updates me on the outcome.', points: 3 },
    ],
  },
  {
    id: 'q2',
    number: '02',
    dimension: 'Performance',
    prompt: "How clear are your team's top 3 priorities this month?",
    options: [
      { label: 'Everyone would probably give a different answer.', points: 1 },
      { label: 'Mostly clear, though urgent fires keep derailing us.', points: 2 },
      { label: 'Crystal clear—everyone knows what matters most.', points: 3 },
    ],
  },
  {
    id: 'q3',
    number: '03',
    dimension: 'Focus',
    prompt: 'How much of your week goes to big-picture thinking vs. daily firefighting?',
    options: [
      { label: 'Almost all firefighting.', points: 1 },
      { label: 'About 70% firefighting, 30% strategy.', points: 2 },
      { label: 'Protected time every week for strategy and growth.', points: 3 },
    ],
  },
  {
    id: 'q4',
    number: '04',
    dimension: 'Communication & Safety',
    prompt: 'How do you handle tough feedback with someone on your team?',
    options: [
      { label: 'I tend to put it off or soften it too much.', points: 1 },
      { label: 'I say it eventually, once frustration builds up.', points: 2 },
      { label: 'Direct, respectful, and handled early.', points: 3 },
    ],
  },
  {
    id: 'q5',
    number: '05',
    dimension: 'Team Autonomy',
    prompt: 'If you took two full weeks off with no laptop, what would happen?',
    options: [
      { label: 'Things would stall or blow up.', points: 1 },
      { label: 'It would survive, with a few messy handovers.', points: 2 },
      { label: 'It would run smoothly without me.', points: 3 },
    ],
  },
];

export interface QuizResultTier {
  id: 'firefighter' | 'builder' | 'strategic';
  range: string;
  title: string;
  summary: string;
  quickWin: string;
  improveTips: string[];
}

export const QUIZ_RESULT_TIERS: Record<'firefighter' | 'builder' | 'strategic', QuizResultTier> = {
  firefighter: {
    id: 'firefighter',
    range: '5–8 pts',
    title: 'The Firefighter',
    summary: 'Carrying too much of the load yourself.',
    quickWin: 'Pick one recurring task this week and hand over full ownership.',
    improveTips: [
      'Agree clear decision boundaries so issues stay with the owner.',
      'Hold candid, calm check-ins early so people feel safe raising blockers.',
    ],
  },
  builder: {
    id: 'builder',
    range: '9–12 pts',
    title: 'The Steady Builder',
    summary: 'Solid foundations, but still the bottleneck on big calls.',
    quickWin: 'Block 2 hours every Friday for strategy only—no emails, no Slack.',
    improveTips: [
      'Write down the top 3 team priorities every month and cut noise.',
      'Use Everything DiSC® so colleagues challenge ideas openly without friction.',
    ],
  },
  strategic: {
    id: 'strategic',
    range: '13–15 pts',
    title: 'The Strategic Leader',
    summary: 'Strong team and clear focus.',
    quickWin: 'Shift focus to developing your next layer of leaders so the business scales without you.',
    improveTips: [
      'Coach managers to develop their own reports rather than solving upward.',
      'Keep trust high through deliberate alignment during periods of growth.',
    ],
  },
};

export interface CaseStudy {
  id: string;
  clientName: string;
  jobTitle: string;
  company: string;
  challenge: string;
  whatWeDid: string;
  result: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    clientName: 'Claire Henderson',
    jobTitle: 'VP of Operations',
    company: 'Northbridge Health Tech, Dublin',
    challenge:
      'Product and commercial leads were talking past each other in weekly meetings, pulling the VP into constant escalations.',
    whatWeDid:
      'Ran an Everything DiSC® Leadership Offsite in Dublin plus three focused communication and ownership clinics.',
    result:
      'Escalation meetings dropped by 50% in one quarter and two major rollouts delivered on schedule.',
  },
  {
    id: 'case-2',
    clientName: 'Marcus Gallagher',
    jobTitle: 'Managing Director',
    company: 'Harbour & Co. Advisory, Ireland',
    challenge:
      'After merging two regional teams, polite avoidance slowed client handovers and left senior managers burnt out.',
    whatWeDid:
      'Delivered 1-on-1 coaching for three practice heads alongside a Team Change & Safety workshop.',
    result:
      '40% faster decisions on joint client bids and 100% retention of senior staff across the first year.',
  },
  {
    id: 'case-3',
    clientName: 'Niamh Kavanagh',
    jobTitle: 'Chief Financial Officer',
    company: 'Celtic Grid Energy, Dublin',
    challenge:
      'Newly promoted directors worked in silos, spending most of their week firefighting instead of leading.',
    whatWeDid:
      'Paired 6 months of 1-on-1 executive coaching with a leadership cadence reset and delegation charter.',
    result:
      'Each director reclaimed 6+ hours weekly for strategy and team engagement scores rose by 24 points.',
  },
];

export interface CoreService {
  id: string;
  number: string;
  title: string;
  whoFor: string;
  duration: string;
  description: string;
  ctaLabel: string;
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'executive-coaching',
    number: '01',
    title: '1-on-1 Executive Coaching',
    whoFor: 'CEOs, founders & senior leaders',
    duration: '3–6 months · Bi-weekly',
    description:
      'Confidential thinking partnership focused on real calls—delegating without losing standards, leading boards, and stepping out of daily firefighting.',
    ctaLabel: 'Enquire About Coaching',
  },
  {
    id: 'leadership-offsites',
    number: '02',
    title: 'Leadership Team Offsites',
    whoFor: 'Leadership & intact teams (6–30 people)',
    duration: 'Half-day or full-day',
    description:
      'Built around Everything DiSC®, we turn style insights into practical working agreements—how your team debates, decides, and follows through.',
    ctaLabel: 'Plan a Team Offsite',
  },
  {
    id: 'team-change',
    number: '03',
    title: 'Team Change & Alignment',
    whoFor: 'Merging, scaling, or restructuring teams',
    duration: '6–12 weeks · Custom sprints',
    description:
      'Skip months of cautious guesswork after a shift. Build psychological safety fast, clarify ownership, and keep delivery steady.',
    ctaLabel: 'Discuss Team Change',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pricing',
    question: 'What is the ballpark pricing?',
    answer:
      '1-on-1 executive coaching typically ranges from €2,400 to €4,800 depending on duration. Leadership team offsites start from €2,200 for a half-day session plus individual Everything DiSC® profiles.',
  },
  {
    id: 'location',
    question: 'Do you work in-person in Dublin or remotely?',
    answer:
      'Both. I run in-person sessions and offsites across Dublin and Ireland, and work live online with distributed leadership teams.',
  },
  {
    id: 'timeline',
    question: 'What is the typical timeline?',
    answer:
      '1-on-1 coaching begins within two weeks and runs 3 to 6 months. Team offsites can go from initial briefing to workshop day in 10 business days.',
  },
  {
    id: 'chemistry-call',
    question: 'How does the 15-minute Chemistry Call work?',
    answer:
      'A direct 15-minute conversation to hear what is happening in your role or team, check fit, and outline clear next steps. Zero hard sell.',
  },
  {
    id: 'sponsorship',
    question: 'Can my company sponsor coaching through our L&D budget?',
    answer:
      'Yes. Most clients are company-sponsored. I provide a clear 1-page business case and standard corporate invoicing.',
  },
];

export type DiscKey = 'D' | 'i' | 'S' | 'C';

export interface DiscStyleInfo {
  key: DiscKey;
  name: string;
  paceAndFocus: string;
  tagline: string;
  color: string;
  softBg: string;
  workBestWith: string[];
  growthEdge: string;
}

export const DISC_STYLES: Record<DiscKey, DiscStyleInfo> = {
  D: {
    key: 'D',
    name: 'Dominance',
    paceAndFocus: 'Fast-paced · Task-focused',
    tagline: 'Direct, results-focused, and decisive.',
    color: '#B91C1C',
    softBg: '#FEF2F2',
    workBestWith: [
      'Lead with the bottom line first, then detail if asked.',
      'Focus on outcomes and clear ownership.',
    ],
    growthEdge: 'Slowing down to explain the "why" and invite quieter voices.',
  },
  i: {
    key: 'i',
    name: 'Influence',
    paceAndFocus: 'Fast-paced · People-focused',
    tagline: 'Collaborative, expressive, and energized by people.',
    color: '#C2410C',
    softBg: '#FFF7ED',
    workBestWith: [
      'Leave room for open conversation before locking steps.',
      'Follow verbal energy with a crisp written summary.',
    ],
    growthEdge: 'Pairing optimism with concrete deadlines and quiet listening.',
  },
  S: {
    key: 'S',
    name: 'Steadiness',
    paceAndFocus: 'Moderate-paced · People-focused',
    tagline: 'Calm, dependable, and focused on trust.',
    color: '#1D4ED8',
    softBg: '#EFF6FF',
    workBestWith: [
      'Give advance notice before major changes.',
      'Ask directly for their perspective and allow time to reflect.',
    ],
    growthEdge: 'Voicing pushback early rather than absorbing extra load.',
  },
  C: {
    key: 'C',
    name: 'Conscientiousness',
    paceAndFocus: 'Moderate-paced · Task-focused',
    tagline: 'Analytical, thorough, and committed to quality.',
    color: '#0369A1',
    softBg: '#F0F9FF',
    workBestWith: [
      'Share agendas and data ahead of meetings.',
      'Leave space for logical questions before deciding.',
    ],
    growthEdge: 'Sharing work-in-progress sooner with warmth.',
  },
};
