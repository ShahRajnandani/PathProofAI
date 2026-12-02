import { DATA_I18N_G1 } from './data_i18n.js';
import { DATA_I18N_G2, PATHWAY_NAMES_BY_LANG } from './data_i18n_more.js';

export const SKILL_PATHWAYS = [
  {
    id: 'cooking',
    icon: '🍲',
    name: 'Cooking & Food Production',
    category: 'Home & Local',
    homeBased: true,
    partTimeOk: true,
    routes: ['Tiffin / dabba service', 'Pickles, snacks & papad micro-unit', 'Catering support / SHG kitchen'],
    buyers: 'Working professionals, students, local offices, neighbourhood families, SHG stalls',
    skillGap: 'Food hygiene (FSSAI basic registration), portion costing, packaging',
    safetyCheck: 'Avoid bulk credit orders from unknown buyers without advance deposit; follow basic food safety.',
    sampleTask: 'Plan a 5-item healthy lunch tiffin menu for 10 people with ingredient cost breakdown and hygiene checklist.'
  },
  {
    id: 'mehendi',
    icon: '🌿',
    name: 'Mehendi Artistry',
    category: 'Creative & Event',
    homeBased: true,
    partTimeOk: true,
    routes: ['Festive & bridal bookings', 'Neighbourhood mehendi classes', 'Organic cone making'],
    buyers: 'Local brides, festival events, beauty parlours, community gatherings',
    skillGap: 'Speed under time pressure, neat symmetry, photo portfolio building',
    safetyCheck: 'Confirm event timing, travel safety, and 30% booking advance; avoid sharing personal home address publicly.',
    sampleTask: 'Upload or describe a clean 15-minute festive palm design and list how you price bridal vs. guest hands.'
  },
  {
    id: 'beauty',
    icon: '💄',
    name: 'Beauty & Wellness Services',
    category: 'Local Service',
    homeBased: true,
    partTimeOk: true,
    routes: ['Home-visit threading/waxing/makeup', 'Local salon employment', 'Bridal grooming packages'],
    buyers: 'Neighbourhood women, local salons, wedding families',
    skillGap: 'Sanitization standards, skin-type awareness, client communication',
    safetyCheck: 'For home visits, verify client identity and travel during safe hours or with a companion.',
    sampleTask: 'Explain the 5-step hygiene and patch-test routine you follow before applying facial or hair products.'
  },
  {
    id: 'tailoring',
    icon: '🪡',
    name: 'Tailoring & Alterations',
    category: 'Home & Local',
    homeBased: true,
    partTimeOk: true,
    routes: ['Neighbourhood alterations & blouse stitching', 'Boutique piece-rate work', 'Uniform / SHG bulk orders'],
    buyers: 'Local households, boutiques, schools, SHG collectives',
    skillGap: 'Exact measurement taking, finishing quality, turnaround time estimation',
    safetyCheck: 'Agree on piece-rate and payment date in writing before taking bulk boutique bundles.',
    sampleTask: 'List the exact body measurements and fabric allowance needed to stitch a fitted blouse or kurta.'
  },
  {
    id: 'knitting',
    icon: '🧶',
    name: 'Knitting & Embroidery',
    category: 'Home & Craft',
    homeBased: true,
    partTimeOk: true,
    routes: ['Custom baby sets & winterwear', 'Saree/kurta hand-embroidery', 'Craft fairs & SHG exhibitions'],
    buyers: 'Gift buyers, boutique designers, local craft melas, social commerce',
    skillGap: 'Consistent stitch tension, modern color palettes, pricing for handmade hours',
    safetyCheck: 'Never pay upfront "kit deposits" to unverified online craft aggregators promising guaranteed buyback.',
    sampleTask: 'Describe a custom embroidery or crochet item you can finish in 4 hours and how you calculate material + labour cost.'
  },
  {
    id: 'tutoring',
    icon: '📚',
    name: 'Tutoring & Home Coaching',
    category: 'Education',
    homeBased: true,
    partTimeOk: true,
    routes: ['Primary school home tuition', 'Regional language / phonics coaching', 'Online doubt-solving'],
    buyers: 'Local parents, school students (Classes 1–8), community learning centres',
    skillGap: 'Structured lesson planning, weekly progress updates for parents',
    safetyCheck: 'Set clear fixed batch timings and monthly fee terms upfront with parents.',
    sampleTask: 'Create a 30-minute lesson plan to teach a Class 4 student fractions or basic English reading.'
  },
  {
    id: 'farming',
    icon: '🌱',
    name: 'Farming & Kitchen Gardening',
    category: 'Agri & Local',
    homeBased: true,
    partTimeOk: true,
    routes: ['Organic kitchen-garden herbs/veggies', 'Nursery saplings & compost', 'FPO / SHG agri-processing'],
    buyers: 'Neighbourhood households, local vegetable vendors, Farmer Producer Organisations (FPOs)',
    skillGap: 'Seasonal crop calendar, natural pest control, sorting & grading',
    safetyCheck: 'Connect with verified KVKs (Krishi Vigyan Kendras) or DAY-NRLM FPOs for fair market pricing.',
    sampleTask: 'Outline how you would set up and maintain 5 productive vegetable/herb grow-bags in limited home space.'
  },
  {
    id: 'digital',
    icon: '🎨',
    name: 'Digital Content & Design',
    category: 'Digital & Remote',
    homeBased: true,
    partTimeOk: true,
    routes: ['WhatsApp/Instagram posters for local shops', 'Short video/reel editing', 'Regional language copywriting'],
    buyers: 'Local boutiques, tuition centres, bakers, small businesses, freelance clients',
    skillGap: 'Canva/mobile design layout, clear brand typography, client revision handling',
    safetyCheck: 'Use watermarked previews before final payment from new online clients.',
    sampleTask: 'Design or describe a 1-page festival offer poster for a local home bakery with clear price & contact info.'
  },
  {
    id: 'dataentry',
    icon: '💻',
    name: 'Data Entry & Digital Records',
    category: 'Digital & Office',
    homeBased: true,
    partTimeOk: true,
    routes: ['Local shop billing & Excel inventory', 'Clinic/school record digitization', 'Verified office back-office'],
    buyers: 'Local clinics, schools, kirana/wholesale stores, CA offices',
    skillGap: 'Spreadsheet formulas, typing accuracy, data privacy awareness',
    safetyCheck: 'CRITICAL: Genuine data-entry jobs NEVER ask for a security deposit or registration fee.',
    sampleTask: 'Spot and fix 5 formatting/duplicate errors in a sample customer contact and sales table.'
  },
  {
    id: 'retail',
    icon: '🛍️',
    name: 'Retail & Social Reselling',
    category: 'Commerce',
    homeBased: true,
    partTimeOk: true,
    routes: ['WhatsApp neighbourhood catalogue reselling', 'Local kirana/kiosk support', 'Festive pop-up stalls'],
    buyers: 'Friends, housing societies, local community groups',
    skillGap: 'Product curation, clear return policy, simple profit/loss tracking',
    safetyCheck: 'Start with zero-inventory or small-batch models; avoid MLM schemes requiring expensive starter kits.',
    sampleTask: 'Write a clear, honest 3-line WhatsApp product message with price, delivery time, and return terms.'
  },
  {
    id: 'saree',
    icon: '👘',
    name: 'Saree Draping & Event Support',
    category: 'Creative & Event',
    homeBased: false,
    partTimeOk: true,
    routes: ['Wedding & festival saree draping', 'Pre-pleating & box folding service', 'Event hospitality support'],
    buyers: 'Wedding guests, brides, boutiques, event planners',
    skillGap: 'Regional draping styles, pre-pleating speed, pin-free comfort techniques',
    safetyCheck: 'Confirm venue address, daytime/safe-return transport, and fixed per-saree rate beforehand.',
    sampleTask: 'Explain your step-by-step checklist for pre-pleating and packing a silk saree for travel.'
  },
  {
    id: 'flowers',
    icon: '💐',
    name: 'Flowers & Gifting',
    category: 'Creative & Event',
    homeBased: true,
    partTimeOk: true,
    routes: ['Festival torans & garland making', 'Custom gift hampers & trousseau packing', 'Temple/event floral supply'],
    buyers: 'Local households, wedding families, corporate gifting, temples',
    skillGap: 'Freshness preservation, aesthetic wrapping, bulk material sourcing',
    safetyCheck: 'Take 50% advance for custom perishable flower orders.',
    sampleTask: 'Design a ₹500 festive gift hamper idea listing materials, assembly time, and profit margin.'
  },
  {
    id: 'care',
    icon: '🤝',
    name: 'Care Services (Child & Elder)',
    category: 'Local Service',
    homeBased: false,
    partTimeOk: true,
    routes: ['After-school childcare support', 'Daytime elder companionship', 'Verified home-care agency roles'],
    buyers: 'Working parents, nuclear families, local senior citizens',
    skillGap: 'First-aid basics, emergency contact protocols, patience & routine tracking',
    safetyCheck: 'Work only through verified local references or registered agencies; share live location with family.',
    sampleTask: 'List 5 safety and emergency steps you would confirm on Day 1 of caring for an elderly person or child.'
  },
  {
    id: 'support',
    icon: '📞',
    name: 'Customer Support & Sales',
    category: 'Office & Remote',
    homeBased: true,
    partTimeOk: true,
    routes: ['Local business appointment/order calling', 'Part-time tele-support', 'Retail store customer desk'],
    buyers: 'Clinics, coaching institutes, local service businesses, BPOs',
    skillGap: 'Polite call structure, note-taking, handling upset customers calmly',
    safetyCheck: 'Verify company GST/office address; never share personal bank OTPs or pay training deposits.',
    sampleTask: 'Write a polite 4-sentence phone script to confirm a customer appointment or delivery slot.'
  },
  {
    id: 'microenterprise',
    icon: '🏪',
    name: 'Home-Based Microenterprise',
    category: 'Entrepreneurship',
    homeBased: true,
    partTimeOk: true,
    routes: ['Registered Udyam micro-business', 'SHG-backed collective brand', 'Local B2B supply'],
    buyers: 'Local retailers, community markets, government/SHG melas',
    skillGap: 'Basic bookkeeping, Udyam registration, separating household & business cash',
    safetyCheck: 'Use official udyamregistration.gov.in (which is free) — beware of fake paid registration websites.',
    sampleTask: 'Separate a sample weekly cash sheet into material cost, transport cost, and net profit.'
  }
];

export const OFFICIAL_CHANNELS = [
  {
    name: 'National Career Service (NCS)',
    tag: 'Employment & Job Matching',
    url: 'https://www.ncs.gov.in/',
    desc: 'Official Ministry of Labour & Employment portal for job search, career counselling, and verified vacancies.'
  },
  {
    name: 'Skill India Digital Hub (SIDH)',
    tag: 'Skilling & Courses',
    url: 'https://www.skillindiadigital.gov.in/',
    desc: 'Official Ministry of Skill Development platform for free/subsidized courses, assessments, and certifications.'
  },
  {
    name: 'Women Entrepreneurship Platform (WEP)',
    tag: 'Women Founders',
    url: 'https://wep.gov.in/',
    desc: 'NITI Aayog ecosystem connecting women entrepreneurs to mentorship, schemes, and market linkages.'
  },
  {
    name: 'DAY-NRLM (SHG Ecosystem)',
    tag: 'Self-Help Groups',
    url: 'https://nrlm.gov.in/',
    desc: 'Ministry of Rural Development programme supporting women’s Self-Help Groups (SHGs) and collective livelihoods.'
  },
  {
    name: 'Udyam Registration (MSME)',
    tag: 'Free Business Registration',
    url: 'https://udyamregistration.gov.in/',
    desc: 'Official, zero-fee Ministry of MSME portal to register home-based and micro enterprises.'
  }
];

export const FAQS = [
  {
    category: 'Getting Started',
    q: 'I have never had a formal job or certificate. Can I still use Path Proof AI?',
    a: 'Yes! Path Proof AI is specifically designed to recognize informal, everyday skills like cooking, tailoring, mehendi, caregiving, tutoring, and reselling. You can prove your ability through a simple practical task instead of needing a degree.'
  },
  {
    category: 'Time & Constraints',
    q: 'I only have 2 to 3 hours a day and cannot travel far. Will this work for me?',
    a: 'Yes. In the Discover Skills wizard, you can select your exact daily hours (e.g., 1–2 hours or 2–3 hours) and choose "Home-Based Only". The platform will only recommend flexible pathways that fit your care duties and mobility.'
  },
  {
    category: 'Talk & Go Voice',
    q: 'How does "Talk & Go" work in my regional language?',
    a: 'Tap the microphone button, select any of the 22 Indian languages + English, and speak naturally—for example, "Show me tailoring work from home" or "How do I get a skill badge?". Path Proof AI replies in your language (with audio playback) and opens the matching section automatically.'
  },
  {
    category: 'Badges & Proof',
    q: 'What is a Skill Badge and how does it help me earn?',
    a: 'After you complete a short practical task in the Skill Check section, you receive AI feedback on your strengths and a shareable Skill Badge card. You can share this badge on WhatsApp with local buyers, boutiques, parents, or employers as proof of what you can do.'
  },
  {
    category: 'Safety & Trust',
    q: 'Is Path Proof AI free? How do I avoid job and data-entry scams?',
    a: 'Path Proof AI is completely free and never guarantees fixed income. Always follow our Safety Rule: genuine employers, NCS, SIDH, and Udyam Registration NEVER charge advance registration fees or security deposits.'
  }
];



export function getLocalizedPathway(p, langCode = 'en') {
  const pack = DATA_I18N_G1[langCode] || DATA_I18N_G2[langCode];
  if (pack && pack.pathways && pack.pathways[p.id]) {
    return { ...p, ...pack.pathways[p.id] };
  }
  const namesMap = PATHWAY_NAMES_BY_LANG[langCode];
  if (namesMap && namesMap[p.id]) {
    return { ...p, name: namesMap[p.id] };
  }
  return p;
}

export function getLocalizedFaq(idx, langCode = 'en') {
  const base = FAQS[idx];
  const pack = DATA_I18N_G1[langCode] || DATA_I18N_G2[langCode];
  if (pack && pack.faqs && pack.faqs[idx]) {
    return { ...base, ...pack.faqs[idx] };
  }
  return base;
}

export function getLocalizedChannel(idx, langCode = 'en') {
  const base = OFFICIAL_CHANNELS[idx];
  const pack = DATA_I18N_G1[langCode] || DATA_I18N_G2[langCode];
  if (pack && pack.channels && pack.channels[idx]) {
    return { ...base, ...pack.channels[idx] };
  }
  return base;
}
