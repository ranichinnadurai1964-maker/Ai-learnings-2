export type AppView = 'coach' | 'academy' | 'checkout';

export type AgeGroupFilter = 'All' | 'U10–U14' | 'U15–U18' | 'College / Elite';
export type SessionFormatFilter = 'All' | 'Small Group' | '1-on-1 Lab';
export type GearCategory = 'All' | 'Apparel' | 'Protection' | 'Equipment' | 'Bundles';

export interface TrainingSession {
  id: string;
  title: string;
  day: string;
  time: string;
  pitch: string;
  price: number;
  ageGroup: Exclude<AgeGroupFilter, 'All'>;
  format: Exclude<SessionFormatFilter, 'All'>;
  spotsLeft: number;
  focus: string;
}

export interface GearProduct {
  id: string;
  name: string;
  category: Exclude<GearCategory, 'All'>;
  price: number;
  description: string;
  sizes: string[];
  defaultSize: string;
  image: string;
  highlight?: string;
}

export interface BagItem {
  id: string;
  name: string;
  size: string;
  price: number;
  qty: number;
  image: string;
}

export interface ConfirmedBooking {
  sessionCode: string;
  orderCode: string;
  playerName: string;
  sessionTitle: string;
  sessionDay: string;
  sessionTime: string;
  sessionPitch: string;
  fulfillment: 'pickup' | 'shipping';
  totalFormatted: string;
  timestamp: string;
}

export const IMAGES = {
  coachPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrDv9x8fbYAA-hf2QBhCLvvI3tdrmslgqDQKFG2BTPXuiRdhOtRDaSM1xNXcp-_9-Y33j02ylOpcJb5oVE8C3-zM5A0B_t5SypzclAHBuRix3VWmAhbDYI5I1GKkhVLsjMu8vOVHob6hji8PmUXr5_OswjYDZeWE6VwlcDS-eNY5uj8mmEIHGH7_IPNchrqOfekK-WFCnej1rvlpSE7patvNj5qj8EnkhQaBljReakHtYH4Ce2z0JIiHPonsCnQ',
  drillAction:
    'https://lh3.googleusercontent.com/aida/ALJJyrBDPnO8BSUZ705LYqmAsHKRqQ_4C9d2V9zg1Ix8TWCGIIyxI42JasrqokqnSunOFH7ZupdztVGABAujhDGHfCy-aUoWHp8-zv1_Fo0_lmTrdH27l0SeZUuJf_fmcEaFdFAfT0w4xFFUFDBQOEfJ5T7uUNV0WVKgKnlpxeZp2Wu_WVY1kfEaXUlELD0qTLZj-QtciAZ9v-b9aP6uuUeFGAqAHcIctkR1aqhBzrvNtjNXLN2b32d-XwcgWO-Zl1hc0cs',
  gearStarterPack:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmXh5rmN7SFQdLJvXzXgEqVxZeg9b_-9XQGdTMTaFt8tzxBSL5ku06ECn1fdn-sWdVjowgJZsrEnYcv_gfJfpQtCSK2BtIB2RfE6DeaB8oSHjoAtq7zOzaOY-XqVAWtDXMrjSB037x7oBuf2rWR-Fxd2-2_zxEjJtVmCl6-1dCOZVviaftMBLXHURKOL8Z6rK1pmCB-HkBkfMBFz2G9B9zN6ijXDZ8gpTPd3aqp3t0rm9tFr-jclBKYI8Z',
  gearGripSocks:
    'https://lh3.googleusercontent.com/aida/ALJJyrD5S79yNffG5J-JUkHNs0Eqm2I6hgR2Y3rWC3D2FTJzLHuZw-6EwMR9Aw5L5poh_spOZVw8sk9ahd3g5yWlogIdNMfQi3zHox8b4K2FQ7LlwHZj1gjbPhaMShRjtlXR1YEFZJUcbEXidT4_xkT4MCNZX9DPrlayep4rlAOlwS5ZvJ07NuSrIILRb4wNMBNUJYxaxF1OgPvZWdHtXroihmMu6Ng7lfI72FysRe9QTrkOHrr4bOFsICUhSQ',
  academyHeroPitch: '/src/assets/images/academy_hero_pitch_1796287934959.jpg',
  gearTrainingJersey: '/src/assets/images/gear_training_jersey_1796287933954.jpg',
  gearShinGuards: '/src/assets/images/gear_shin_guards_1796287934226.jpg',
  gearMatchBall: '/src/assets/images/gear_match_ball_1796287933824.jpg',
  gearBottle: '/src/assets/images/gear_bottle_1796287934151.jpg',
  coachMentorshipPitch: '/src/assets/images/coach_mentorship_pitch_1796288340599.jpg',
};

export const SESSIONS: TrainingSession[] = [
  {
    id: 'sess-1',
    title: 'Youth Ball Mastery & First Touch',
    day: 'Tue, Dec 8',
    time: '4:30 PM – 5:45 PM',
    pitch: 'North Turf Pitch 2',
    price: 45,
    ageGroup: 'U10–U14',
    format: 'Small Group',
    spotsLeft: 4,
    focus: 'Close-control sole rolls, two-touch directional turns, and pre-receive scanning.',
  },
  {
    id: 'sess-2',
    title: '1-on-1 Technical & Weak-Foot Lab',
    day: 'Wed, Dec 9',
    time: '5:30 PM – 6:30 PM',
    pitch: 'Westfield Stadium',
    price: 95,
    ageGroup: 'U15–U18',
    format: '1-on-1 Lab',
    spotsLeft: 1,
    focus: 'Individual video correction, weak-foot striking mechanics, and first-step explosiveness.',
  },
  {
    id: 'sess-3',
    title: 'College Tempo Scanning & Press Break',
    day: 'Thu, Dec 10',
    time: '7:00 PM – 8:30 PM',
    pitch: 'Westfield Stadium',
    price: 60,
    ageGroup: 'College / Elite',
    format: 'Small Group',
    spotsLeft: 3,
    focus: 'Half-space body orientation, one-touch bounce combinations, and high-press escapes.',
  },
  {
    id: 'sess-4',
    title: 'High School Finishing & Final-Third Angles',
    day: 'Fri, Dec 11',
    time: '4:00 PM – 5:30 PM',
    pitch: 'North Turf Pitch 2',
    price: 55,
    ageGroup: 'U15–U18',
    format: 'Small Group',
    spotsLeft: 5,
    focus: 'Composure inside the 18-yard box, curled far-post placement, and cut-back timing.',
  },
  {
    id: 'sess-5',
    title: 'Saturday Academy Combine & 4v4 Transitions',
    day: 'Sat, Dec 12',
    time: '9:00 AM – 10:30 AM',
    pitch: 'Eastside Dome',
    price: 50,
    ageGroup: 'U10–U14',
    format: 'Small Group',
    spotsLeft: 6,
    focus: 'High-tempo small-sided transition awareness, 1v1 defending angles, and counter-pressing.',
  },
  {
    id: 'sess-6',
    title: '1-on-1 Video & Biomechanical Sprint Audit',
    day: 'Sun, Dec 13',
    time: '10:00 AM – 11:00 AM',
    pitch: 'Westfield Stadium',
    price: 110,
    ageGroup: 'College / Elite',
    format: '1-on-1 Lab',
    spotsLeft: 2,
    focus: 'Deceleration hip-turn mechanics, lateral change-of-direction speed, and match clip breakdown.',
  },
];

export const GEAR_PRODUCTS: GearProduct[] = [
  {
    id: 'prod-1',
    name: 'Apex Pro Grip Socks',
    category: 'Apparel',
    price: 24,
    description: 'High-density silicone sole pads eliminate inside-boot slip during sharp cuts.',
    sizes: ['S (Y13–4)', 'M (5–8)', 'L (9–12)'],
    defaultSize: 'M',
    image: IMAGES.gearGripSocks,
    highlight: 'Coach Pick',
  },
  {
    id: 'prod-6',
    name: 'Trainee Starter Pack',
    category: 'Bundles',
    price: 118,
    description: 'Jersey, Pro Grip Socks, Carbon Shin Guards & 1L Bottle.',
    sizes: ['Youth Kit', 'Adult Kit'],
    defaultSize: 'Youth Kit',
    image: IMAGES.gearStarterPack,
    highlight: 'Trainee Bundle • Save $24',
  },
  {
    id: 'prod-2',
    name: 'Apex Match Training Jersey',
    category: 'Apparel',
    price: 54,
    description: 'Moisture-wicking micro-mesh athletic cut engineered for floodlit turf sessions.',
    sizes: ['YS', 'YM', 'YL', 'M', 'L'],
    defaultSize: 'M',
    image: IMAGES.gearTrainingJersey,
  },
  {
    id: 'prod-3',
    name: 'Carbon Lite Shin Guards',
    category: 'Protection',
    price: 38,
    description: 'Anatomical matte carbon shell with breathable lime-green compression sleeves.',
    sizes: ['S', 'M', 'L'],
    defaultSize: 'M',
    image: IMAGES.gearShinGuards,
  },
  {
    id: 'prod-4',
    name: 'Apex Pitch Match Ball',
    category: 'Equipment',
    price: 64,
    description: 'Thermo-bonded textured panel construction for consistent flight and crisp touch.',
    sizes: ['Size 4', 'Size 5'],
    defaultSize: 'Size 5',
    image: IMAGES.gearMatchBall,
  },
  {
    id: 'prod-5',
    name: 'Insulated 1L Pitch Bottle',
    category: 'Equipment',
    price: 22,
    description: 'Double-wall stainless steel bottle with quick-lock spout and high-visibility cap.',
    sizes: ['1L Matte'],
    defaultSize: '1L Matte',
    image: IMAGES.gearBottle,
  },
];

export const CREDENTIALS = [
  {
    icon: 'workspace_premium',
    title: 'UEFA A Coaching License',
    description: 'Advanced tactical periodization, positional play, and elite player development.',
    code: 'ID: UE-49281',
    status: 'Active 2026',
  },
  {
    icon: 'school',
    title: 'USSF National Youth',
    description: 'Age-appropriate motor skill progression for U10–U18 academy athletes.',
    code: 'ID: US-88104',
    status: 'Active 2026',
  },
  {
    icon: 'shield',
    title: 'SafeSport & LiveScan',
    description: 'Annual federal background clearance and mandatory youth athlete protection.',
    code: 'ID: SS-30912',
    status: 'Verified',
  },
  {
    icon: 'medical_services',
    title: 'CPR, AED & Concussion',
    description: 'Red Cross pitchside trauma readiness and CDC Heads-Up concussion certified.',
    code: 'ID: RC-77419',
    status: 'Active 2026',
  },
];

export const CAREER_TIMELINE = [
  {
    period: '2024 – Present',
    role: 'Founder & Head Director — Apex Pitch Academy',
    summary: '420+ active youth and collegiate trainees; 38 NCAA commitments across D1, D2, and D3 programs.',
  },
  {
    period: '2021 – 2023',
    role: 'Regional Academy Technical Lead',
    summary: 'Designed U13–U18 ECNL & MLS NEXT technical curriculum focusing on weak-foot passing under press.',
  },
  {
    period: '2016 – 2020',
    role: 'USL Championship Midfielder',
    summary: '114 professional appearances as a box-to-box #8; 88.4% career pass completion rate.',
  },
  {
    period: '2012 – 2016',
    role: 'NCAA Division I Team Captain',
    summary: '2x All-Conference First Team & Academic All-American in Kinesiology.',
  },
];

export const TRAINING_PILLARS = [
  {
    title: '1. Pre-Receive Scanning',
    description: 'Players learn to picture their next pass before the ball arrives, cutting turnover rates in half.',
  },
  {
    title: '2. Bilateral Ball Mastery',
    description: 'Equal-rep weak-foot dribbling and striking so athletes never get trapped on one side.',
  },
  {
    title: '3. Injury-Resilient Speed',
    description: 'Proper deceleration angles and hip-turn mechanics protect young knees on turf.',
  },
];

export const COACH_FAQS = [
  {
    question: 'How do I know whether to book 1-on-1 or Small Group?',
    answer:
      '1-on-1 is ideal for rapid weak-foot correction or pre-tryout prep. Small Group (capped at 6 players) adds live defender pressure and decision-making.',
    defaultOpen: true,
  },
  {
    question: 'What happens if it rains on training day?',
    answer:
      'Sessions move indoors to Eastside Dome or receive a free 24-hour reschedule credit—no fees lost.',
    defaultOpen: false,
  },
];

export const PLAYER_RESULTS = [
  {
    name: 'Sofia Mendoza',
    program: 'U17 ECNL Midfielder · Committed to UC Santa Barbara',
    metric: '+34% Weak-Foot Pass Accuracy in 12 Weeks',
    quote:
      'Before training with Mateo, Sofia avoided receiving on her left hip under pressure. After one winter block of scanning and bilateral drills, she earned her starting #8 spot and D1 offer.',
  },
  {
    name: 'Marcus Chen',
    program: 'U14 MLS NEXT Wingback · Bay Oaks Academy',
    metric: '0.28s Faster 10-Yard Deceleration Turn',
    quote:
      'The injury-resilient hip-turn mechanics completely changed how Marcus brakes and re-accelerates on artificial turf without knee soreness.',
  },
  {
    name: 'Elena Alvarez (Parent)',
    program: 'Parent of Lucas Alvarez · U12 Premier',
    metric: '16 Consecutive Weeks · 6:1 Group Cap',
    quote:
      'No standing in long lines waiting for a turn. Every session runs like a European academy training ground with clear feedback parents can actually understand.',
  },
];
