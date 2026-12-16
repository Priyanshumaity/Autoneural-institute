import type {
  AssessmentWeight,
  BonusResource,
  CapstoneOption,
  CrossIndustryExample,
  FaqItem,
  LearningModule,
  ProgrammeWeek,
  ToolStackArea,
  TrainerProfile,
  WebinarConfig,
} from '../types/webinar';

// Strict 2-Color Deep Obsidian (#0B1120) + Royal Cobalt Blue (#2563EB) brand lockup
export const BRAND_LOGO_URL = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 46" fill="none">
    <rect x="2" y="4" width="38" height="38" rx="10" fill="#0B1120"/>
    <circle cx="14" cy="17" r="3.4" fill="#FFFFFF"/>
    <circle cx="28" cy="17" r="3.4" fill="#2563EB"/>
    <circle cx="21" cy="30" r="3.6" fill="#FFFFFF"/>
    <path d="M14 17L28 17L21 30Z" stroke="#3B82F6" stroke-width="2"/>
    <text x="50" y="23" fill="#0B1120" font-family="Plus Jakarta Sans, Outfit, system-ui, sans-serif" font-size="18.5" font-weight="800" letter-spacing="-0.5">AutoNeural</text>
    <text x="50" y="37" fill="#2563EB" font-family="Outfit, system-ui, sans-serif" font-size="9.2" font-weight="800" letter-spacing="1.2">INSTITUTE OF TECHNOLOGY</text>
  </svg>`
)}`;

export const BRAND_LOGO_DARK_URL = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 46" fill="none">
    <rect x="2" y="4" width="38" height="38" rx="10" fill="#2563EB"/>
    <circle cx="14" cy="17" r="3.4" fill="#FFFFFF"/>
    <circle cx="28" cy="17" r="3.4" fill="#0B1120"/>
    <circle cx="21" cy="30" r="3.6" fill="#FFFFFF"/>
    <path d="M14 17L28 17L21 30Z" stroke="#FFFFFF" stroke-width="2"/>
    <text x="50" y="23" fill="#FFFFFF" font-family="Plus Jakarta Sans, Outfit, system-ui, sans-serif" font-size="18.5" font-weight="800" letter-spacing="-0.5">AutoNeural</text>
    <text x="50" y="37" fill="#93C5FD" font-family="Outfit, system-ui, sans-serif" font-size="9.2" font-weight="800" letter-spacing="1.2">INSTITUTE OF TECHNOLOGY</text>
  </svg>`
)}`;

// Exact user-supplied real mentor photos (verified mapping):
// 1st: Sayak Moulic, 2nd: Subhasish Halder, 3rd: Amit Kumar Das, 4th: Devrat Dubey, 5th: Akash Gupta, 6th: Priyabrata Saha
export const TRAINER_PORTRAITS = {
  sayak: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.05_5a65f999.png',
  subhasish: '/assets/aistudio/Screenshot_2026-12-09_at_16.20.01_60e88f59.png',
  amit: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.25_e0e22f6a.png',
  devrat: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.43_c6199c2f.png',
  akash: '/assets/aistudio/Screenshot_2026-12-09_at_16.20.47_e0f740c8.png',
  priyabrata: '/assets/aistudio/Screenshot_2026-12-09_at_16.34.02_f39f2e83.png',
} as const;

export const HERO_BACKGROUND_IMAGE_URL =
  '/assets/aistudio/Contemplative_Student_Against_Glass_Campus_804a7cd1.png';
export const HERO_EDITORIAL_IMAGE_URL = '/images/hero_ai_studio_editorial.jpg';
export const LMS_PREVIEW_IMAGE_URL = '/images/lms_workshop_preview.jpg';
export const COURSE_OVERVIEW_HUMAN_IMAGE_URL = '/images/course_overview_human.jpg';
export const CLIENT_SPRINT_IMAGE_URL = '/images/client_sprint_human_team.jpg';

export const COHORT_HUMAN_AVATARS = [
  {
    id: 'avatar-student',
    name: 'Priya Sharma · B.Tech Graduate',
    role: 'Students & Fresh Graduates',
    imageUrl: '/images/avatar_student_priya.jpg',
  },
  {
    id: 'avatar-founder',
    name: 'Rohan Mehta · Startup Founder',
    role: 'Founders & Business Teams',
    imageUrl: '/images/avatar_founder_rohan.jpg',
  },
  {
    id: 'avatar-analyst',
    name: 'Ananya Kulkarni · Operations Analyst',
    role: 'Employees & Professionals',
    imageUrl: '/images/avatar_analyst_ananya.jpg',
  },
  {
    id: 'avatar-developer',
    name: 'Kabir Verma · Freelance AI Builder',
    role: 'Freelancers & Consultants',
    imageUrl: '/images/avatar_developer_kabir.jpg',
  },
] as const;

export const DEFAULT_WEBINAR_CONFIG: WebinarConfig = {
  title: 'AI Productivity, Development & Business Automation — Launch Webinar',
  checkoutTitle: 'AI PRODUCTIVITY, DEVELOPMENT & BUSINESS AUTOMATION · LAUNCH WEBINAR',
  originalPriceInr: 5000,
  offerPriceInr: 9,
  gstLabel: '+ GST',
  gstNote: 'One-time promotional registration fee. No hidden charges or recurring billing.',
  scheduleDays: 'Saturday or Sunday (Pick 1 Day)',
  saturdayDate: 'Sat, 19 Dec 2026',
  sundayDate: 'Sun, 20 Dec 2026',
  scheduleTime: '3:00 PM IST',
  durationLabel: '2 hrs',
  meetingPlatform: 'Zoom',
  liveJoinUrl: 'https://zoom.us/j/autoneural-ai-cohort',
  whatsappCommunityUrl: 'https://chat.whatsapp.com/autoneural-ai-cohort',
  showJoiningLink: false,
  nextSessionDate: 'Sun, 20 Dec 2026',
  countdownDeadlineIso: '2026-12-19T09:30:00.000Z',
  offerStatus: 'active',
  expiredMessage:
    'The promotional ₹9 registration window for this cohort has closed. Please check back for the next scheduled session.',
};

// Ordered so Amit Kumar Das (index 1) is the default CENTER highlighted card on initial 3-card carousel render!
export const INITIAL_TRAINERS: TrainerProfile[] = [
  {
    id: 'trainer-subhasish-halder',
    name: 'Subhasish Halder',
    roleLine: 'Assistant Manager – Gen AI @ EXL · Ex-McKinsey',
    primaryOrg: 'EXL',
    headline:
      'Assistant Manager – Gen AI at EXL · Ex-McKinsey & Company · IIIT Bangalore Graduate · 15+ Years Experience',
    featured: true,
    featuredLabel: 'Featured Gen AI Leader',
    yearsExperience: '15+ Years Experience',
    imageUrl: TRAINER_PORTRAITS.subhasish,
    linkedinUrl: 'https://www.linkedin.com/in/subhasish-halder-b72355219/',
    keyAchievement:
      'Formerly associated with McKinsey & Company and currently leading enterprise Generative AI initiatives at EXL with 15+ years of experience.',
    highlights: [
      'Currently Assistant Manager – Gen AI at EXL driving enterprise Generative AI solutions',
      'Formerly associated with McKinsey & Company',
      'Graduate of IIIT Bangalore with 15+ years of cross-industry experience',
    ],
    bioSummary:
      'A seasoned Generative AI leader with 15+ years across McKinsey & Company and EXL, translating complex AI models into measurable business workflows.',
    shortCardSummary:
      'Enterprise Gen AI leader from EXL & Ex-McKinsey with 15+ years turning AI into real workplace outcomes.',
    tags: ['Gen AI', 'Enterprise AI', 'IIIT-B'],
    affiliations: [
      { name: 'EXL', shortMark: 'EXL', relationship: 'Current', roleDetail: 'Assistant Manager – Gen AI' },
      { name: 'McKinsey & Company', shortMark: 'McKinsey', relationship: 'Former', roleDetail: 'Former Associate' },
      { name: 'IIIT Bangalore', shortMark: 'IIIT-B', relationship: 'Alumnus', roleDetail: 'Graduate' },
    ],
    displayOrder: 1,
  },
  {
    id: 'trainer-amit-kumar-das',
    name: 'Amit Kumar Das',
    roleLine: 'Engineering Manager @ FYND · Founder @ Ratl.ai · Ex-Microsoft & Jio',
    primaryOrg: 'Microsoft',
    headline:
      'Engineering Manager at FYND · Founder / Co-founder of Ratl.ai · Ex-Microsoft, Jio, SAS & Infosys · B.Tech & Master’s, KIIT',
    featured: true,
    featuredLabel: 'Industry Architect & Founder',
    yearsExperience: '3,500+ Stores · JioMart OS',
    imageUrl: TRAINER_PORTRAITS.amit,
    linkedinUrl: 'https://www.linkedin.com/in/amitkiit1994/',
    keyAchievement:
      'Started JioMart OS alone — today the entire JioMart quick-commerce fleet runs on it, supporting 3,500+ stores across India.',
    highlights: [
      'Started JioMart OS solo — now powering 3,500+ JioMart quick-commerce stores nationwide',
      'Engineering Manager at FYND & Founder / Co-founder of Ratl.ai',
      'Former Software Engineer at Microsoft, Jio, SAS, and Infosys',
      'Bachelor’s & Master’s degree graduate from KIIT University',
    ],
    bioSummary:
      'Engineering Manager at FYND, Founder / Co-founder of Ratl.ai, and former Software Engineer at Microsoft, Jio, SAS, and Infosys. Sole architect who started JioMart OS powering 3,500+ stores.',
    shortCardSummary:
      'Started JioMart OS solo (3,500+ stores). Ex-Microsoft, Jio, SAS & Infosys; Engineering Manager at FYND & Founder of Ratl.ai.',
    tags: ['AI Systems', 'Microsoft / Jio', 'JioMart OS'],
    affiliations: [
      { name: 'Microsoft', shortMark: 'Microsoft', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'Jio', shortMark: 'Jio', relationship: 'Former', roleDetail: 'Started JioMart OS (3,500+ Stores)' },
      { name: 'FYND', shortMark: 'FYND', relationship: 'Current', roleDetail: 'Engineering Manager' },
      { name: 'Ratl.ai', shortMark: 'Ratl.ai', relationship: 'Founder', roleDetail: 'Founder / Co-founder' },
      { name: 'SAS', shortMark: 'SAS', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'Infosys', shortMark: 'Infosys', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'KIIT University', shortMark: 'KIIT', relationship: 'Alumnus', roleDetail: 'B.Tech & Master’s' },
    ],
    displayOrder: 2,
  },
  {
    id: 'trainer-akash-gupta',
    name: 'Akash Gupta',
    roleLine: 'AI Engineer @ CNH · Ex-Accenture, TCS & Deloitte',
    primaryOrg: 'CNH',
    headline:
      'Artificial Intelligence Engineer at CNH · Ex-Accenture AI Specialist · Ex-TCS Data Scientist · Ex-Deloitte · IIT Kharagpur Graduate',
    featured: false,
    featuredLabel: 'AI Engineer & Data Scientist',
    yearsExperience: '11+ Years Experience',
    imageUrl: TRAINER_PORTRAITS.akash,
    linkedinUrl: 'https://www.linkedin.com/in/akash-gupta-5677708b/',
    keyAchievement:
      '11+ years of applied AI and data science experience spanning CNH, Accenture, TCS, and Deloitte — backed by an IIT Kharagpur degree.',
    highlights: [
      'Currently Artificial Intelligence Engineer at CNH with 11+ years of experience',
      'Former AI Specialist at Accenture, Data Scientist at TCS & Assistant Manager at Deloitte',
      'Graduate of IIT Kharagpur specializing in applied AI systems',
    ],
    bioSummary:
      'An IIT Kharagpur graduate with 11+ years across Artificial Intelligence and Data Science at CNH, Accenture, TCS, and Deloitte.',
    shortCardSummary:
      'IIT Kharagpur alumnus with 11+ years building production AI & data science across CNH, Accenture, TCS & Deloitte.',
    tags: ['Applied AI', 'Data Science', 'IIT KGP'],
    affiliations: [
      { name: 'CNH', shortMark: 'CNH', relationship: 'Current', roleDetail: 'Artificial Intelligence Engineer' },
      { name: 'Accenture', shortMark: 'Accenture', relationship: 'Former', roleDetail: 'AI Specialist' },
      { name: 'Tata Consultancy Services', shortMark: 'TCS', relationship: 'Former', roleDetail: 'Data Scientist' },
      { name: 'Deloitte', shortMark: 'Deloitte', relationship: 'Former', roleDetail: 'Assistant Manager' },
      { name: 'IIT Kharagpur', shortMark: 'IIT KGP', relationship: 'Alumnus', roleDetail: 'Graduate' },
    ],
    displayOrder: 3,
  },
  {
    id: 'trainer-priyabrata-saha',
    name: 'Priyabrata Saha',
    roleLine: 'System Design Specialist III @ Yum! Brands · Ex-Deloitte USI & TCS',
    primaryOrg: 'Yum! Brands',
    headline:
      'System Design Specialist III at Yum! Brands · Ex-Deloitte USI · Ex-TCS · MBA – IMI New Delhi · Engineer – WBUT Kolkata',
    featured: false,
    featuredLabel: 'Fortune 500 Systems Architect',
    yearsExperience: 'Yum! Brands · Ex-Deloitte',
    imageUrl: TRAINER_PORTRAITS.priyabrata,
    linkedinUrl: 'https://www.linkedin.com/in/priyabratasaha99/',
    keyAchievement:
      'System Design Specialist III at Fortune 500 giant Yum! Brands with enterprise engineering background across Deloitte USI and TCS.',
    highlights: [
      'System Design Specialist III at Yum! Brands (global parent of KFC, Pizza Hut & Taco Bell)',
      'Former enterprise technology professional at Deloitte USI and TCS',
      'MBA from IMI New Delhi + Engineering from WBUT Kolkata',
    ],
    bioSummary:
      'Combines Fortune 500 system design at Yum! Brands with enterprise delivery from Deloitte USI & TCS, MBA (IMI New Delhi) & Engineering (WBUT).',
    shortCardSummary:
      'Fortune 500 System Design Specialist III at Yum! Brands, Ex-Deloitte USI & TCS, MBA IMI New Delhi.',
    tags: ['System Design', 'Enterprise', 'IMI Delhi'],
    affiliations: [
      { name: 'Yum! Brands', shortMark: 'Yum! Brands', relationship: 'Current', roleDetail: 'System Design Specialist III' },
      { name: 'Deloitte USI', shortMark: 'Deloitte USI', relationship: 'Former', roleDetail: 'Enterprise Technology' },
      { name: 'Tata Consultancy Services', shortMark: 'TCS', relationship: 'Former', roleDetail: 'Software Engineering' },
      { name: 'IMI New Delhi', shortMark: 'IMI Delhi', relationship: 'Alumnus', roleDetail: 'MBA' },
      { name: 'WBUT Kolkata', shortMark: 'WBUT', relationship: 'Alumnus', roleDetail: 'Engineering' },
    ],
    displayOrder: 4,
  },
  {
    id: 'trainer-devrat-dubey',
    name: 'Devrat Dubey',
    roleLine: 'Senior Software Engineer @ Solytics Partners · VIT Vellore',
    primaryOrg: 'Solytics Partners',
    headline: 'Senior Software Engineer at Solytics Partners · VIT Vellore Graduate · 5 Years Experience',
    featured: false,
    featuredLabel: 'Senior Software Engineer',
    yearsExperience: '5 Years Experience',
    imageUrl: TRAINER_PORTRAITS.devrat,
    linkedinUrl: 'https://www.linkedin.com/in/devbrat-dubey-b055a021b/',
    keyAchievement:
      '5 years of hands-on software engineering experience building analytics platforms and AI integrations at Solytics Partners.',
    highlights: [
      'Currently Senior Software Engineer at Solytics Partners',
      '5 years of professional full-stack engineering and production delivery',
      'Graduated from VIT Vellore',
    ],
    bioSummary:
      'VIT Vellore graduate with 5 years of production software engineering at Solytics Partners, guiding learners step by step through AI APIs and agents.',
    shortCardSummary:
      'Senior Software Engineer at Solytics Partners & VIT Vellore graduate with 5 years shipping production APIs & AI workflows.',
    tags: ['Software Eng', 'AI APIs', 'VIT Vellore'],
    affiliations: [
      { name: 'Solytics Partners', shortMark: 'Solytics', relationship: 'Current', roleDetail: 'Senior Software Engineer' },
      { name: 'VIT Vellore', shortMark: 'VIT Vellore', relationship: 'Alumnus', roleDetail: 'Graduate' },
    ],
    displayOrder: 5,
  },
  {
    id: 'trainer-sayak-moulic',
    name: 'Sayak Moulic',
    roleLine: 'Student @ IIT Kharagpur · AI Automations & Web Builder',
    primaryOrg: 'IIT Kharagpur',
    headline: 'Currently Studying at IIT Kharagpur · Web Development, SEO & AI Automations Practitioner',
    featured: false,
    featuredLabel: 'IIT Kharagpur · AI Automations',
    yearsExperience: 'IIT Kharagpur',
    imageUrl: TRAINER_PORTRAITS.sayak,
    linkedinUrl: 'https://www.linkedin.com/in/sayak-moulic-seo-web-dev-ai-automations/',
    keyAchievement:
      'Currently studying at IIT Kharagpur with hands-on focus across AI automations, web development, and digital growth systems.',
    highlights: [
      'Currently pursuing studies at IIT Kharagpur',
      'Hands-on builder across AI automations, web development, and SEO workflows',
      'Makes first-time AI agent building easy and actionable for students and freelancers',
    ],
    bioSummary:
      'Currently studying at IIT Kharagpur with an applied background in AI automations, web development, and SEO systems.',
    shortCardSummary:
      'IIT Kharagpur builder specializing in practical AI automations, web workflows & growth systems for beginners.',
    tags: ['AI Automations', 'Web & SEO', 'IIT KGP'],
    affiliations: [
      { name: 'IIT Kharagpur', shortMark: 'IIT KGP', relationship: 'Student', roleDetail: 'Currently Studying' },
    ],
    displayOrder: 6,
  },
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    number: '01',
    title: 'AI Foundations & Personal Productivity',
    summary:
      'Week 1 Preview — Understand modern AI, LLMs, tokens, hallucinations, and human verification across ChatGPT, Claude, Gemini, Perplexity & NotebookLM.',
    outcomes: [
      'Explain what AI can and cannot do and map high-value tasks for study or work',
      'Draft structured emails, proposals, reports & meeting action lists accurately',
      'Build repeatable weekly planners and simple Standard Operating Procedures (SOPs)',
    ],
    toolsCovered: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'NotebookLM'],
  },
  {
    number: '02',
    title: 'Prompt Engineering & Custom Assistants',
    summary:
      'Week 2 Preview — Turn weak ad-hoc prompts into structured prompt templates, JSON/table extraction pipelines, and specialised role assistants.',
    outcomes: [
      'Master role, objective, context, input, constraints, and acceptance criteria',
      'Extract messy enquiries into structured tables, schemas, and spreadsheets',
      'Configure Custom GPTs, Claude Projects/Skills, and Gemini Gems with guardrails',
    ],
    toolsCovered: ['Custom GPTs', 'Claude Projects', 'Gemini Gems', 'Sheets'],
  },
  {
    number: '03',
    title: 'AI Visual, Presentation & Video Production',
    summary:
      'Weeks 3–4 Preview — Produce brand-consistent images, pitch decks, voice-led explainers, and short-form content operations pipelines.',
    outcomes: [
      'Generate on-brand visuals, mini brand kits, and social creatives responsibly',
      'Build 5–7 slide executive presentations and one-page decision summaries',
      'Storyboard short videos, clone/clean narration audio, and ship content calendars',
    ],
    toolsCovered: ['Canva', 'ChatGPT Images', 'Runway', 'ElevenLabs', 'CapCut'],
  },
  {
    number: '04',
    title: 'Data Analysis, n8n Automation & APIs',
    summary:
      'Week 5 Preview — Clean business datasets and connect forms, spreadsheets, Gmail, webhooks, and REST APIs inside live n8n workflows.',
    outcomes: [
      'Build triggers, conditions, branches, retries, and error logs in n8n',
      'Understand HTTP methods, JSON mapping, webhooks, API keys, and OAuth',
      'Connect Google Forms, Google Sheets, and Gmail with transparent test logging',
    ],
    toolsCovered: ['n8n', 'Google Sheets', 'Excel', 'Webhooks & APIs', 'Postman'],
  },
  {
    number: '05',
    title: 'Supervised AI Agents, CRM & Lead Systems',
    summary:
      'Week 6 Preview — Architect human-approved AI Agents and build an end-to-end AI Lead Management & CRM prototype (New → Won/Lost).',
    outcomes: [
      'Know when deterministic workflows beat open agents and enforce human approvals',
      'Model CRM leads, contacts, deals, follow-up queues, and pipeline metrics',
      'Ship a live form → validation → assignment → owner alert CRM prototype',
    ],
    toolsCovered: ['n8n AI Nodes', 'HubSpot CRM Sandbox', 'Lead Pipeline'],
  },
  {
    number: '06',
    title: 'AI-Assisted Website & App Development',
    summary:
      'Week 7 Preview — Plan wireframes, build responsive landing pages with AI coding builders, and wire real forms, databases, auth, and deployment.',
    outcomes: [
      'Wireframe audience journeys, hero blocks, benefits, FAQs, and form validation',
      'Use AI builders (Lovable, Bolt, Framer) alongside HTML, CSS & React review',
      'Connect forms to database tables, role permissions, backups, and Vercel hosting',
    ],
    toolsCovered: ['Figma', 'Lovable', 'Bolt', 'Supabase', 'GitHub & Vercel'],
  },
  {
    number: '07',
    title: 'Industry Capstone & Real Client Track',
    summary:
      'Week 8 Preview — Combine everything into one tested capstone solution and learn how standout cohort builders qualify for real client projects at AutoNeural.',
    outcomes: [
      'Choose from 8 industry capstones (AI CRM, SOP Assistant, Content Engine, Web App)',
      'Run test cases for duplicates, missing data, privacy checks, and SOP docs',
      'Deliver a 5–8 minute final demo and unlock Merit consideration at AutoNeural',
    ],
    toolsCovered: ['Capstone Build Sprint', 'QA Test Log', 'Portfolio Case Study'],
  },
];

export const PROGRAMME_OVERVIEW = {
  brandHeader: 'AUTONEURAL INSTITUTE OF TECHNOLOGY | AIT',
  title: 'AI Productivity, Development & Business Automation',
  subtitle: 'Complete 8-Week Professional Syllabus',
  summary:
    'A practical programme for students, employees, freelancers, professionals, entrepreneurs and business owners. Learn to apply AI to everyday productivity, create digital assets, understand AI development, automate workflows, and build a basic lead-management system and CRM prototype.',
  metrics: [
    { label: 'Duration', value: '8 Weeks / 2 Months' },
    { label: 'Live Classes', value: '24 Live Classes' },
    { label: 'Weekly Frequency', value: '3 Classes / Week' },
    { label: 'Class Length', value: '2 Hours (120 Mins)' },
    { label: 'Total Guided Learning', value: '48 Total Hours' },
    { label: 'Entry Level', value: 'Beginner-Friendly · Zero Prior Coding' },
  ],
  classCadence: [
    { segment: 'Concepts & Explanation', minutes: '25 min', method: 'Explain the idea, use cases, terminology and limitations.' },
    { segment: 'Trainer Demonstration', minutes: '35 min', method: 'Show the complete task or workflow live end-to-end.' },
    { segment: 'Guided Hands-On Practice', minutes: '45 min', method: 'Students reproduce and adapt the workflow on screen.' },
    { segment: 'Review, Q&A & Assignment', minutes: '15 min', method: 'Verify outputs, clarify doubts, and set weekly next steps.' },
  ],
  teachingRule:
    'Demonstrate first, practise together, then ask each participant to adapt the skill to a task from their own role or industry.',
  coursePromise:
    'Learn to apply AI to real work, create practical digital assets and prototypes, and organise leads and automate repeatable processes. Results depend on individual practice, tool access and project scope. Employment or income is not guaranteed.',
};

export const PROGRAMME_WEEKS: ProgrammeWeek[] = [
  {
    weekNumber: 1,
    title: 'AI Foundations & Personal Productivity',
    phaseLabel: 'Classes 1–3 · Foundation',
    objective: 'Understand modern AI and apply it safely to everyday work, research, writing, and planning.',
    classes: [
      {
        classNumber: 1,
        title: 'Understanding AI, Generative AI and Large Language Models',
        learningOutcome: 'Explain what AI can and cannot do and identify suitable work tasks.',
        topics: [
          'AI, machine learning, deep learning and generative AI',
          'LLMs at a high level: tokens, context and model responses',
          'Hallucinations, bias, privacy, copyright and human verification',
        ],
        livePractical: 'Compare two AI assistants on the same task & build an AI use-case map.',
        assignment: 'List 10 repetitive or information-heavy tasks and rank suitability for AI.',
        suggestedTools: ['ChatGPT', 'Claude', 'Gemini'],
      },
      {
        classNumber: 2,
        title: 'AI Assistants for Research, Writing and Communication',
        learningOutcome: 'Produce useful first drafts, evidence-based summaries, and structured reports.',
        topics: [
          'Free vs paid assistant capabilities and source checking',
          'Emails, proposals, reports, meeting agendas and minutes',
          'Working with uploaded documents & avoiding fabricated references',
        ],
        livePractical: 'Turn rough notes into an executive email, report & verified action list.',
        assignment: 'Create five reusable communication prompts for your own role or business.',
        suggestedTools: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'NotebookLM'],
      },
      {
        classNumber: 3,
        title: 'Personal Productivity Systems with AI',
        learningOutcome: 'Create repeatable AI-assisted planning, SOPs, and review checklists.',
        topics: [
          'Task breakdown, prioritisation, and weekly time planning',
          'Meeting preparation, action extraction & knowledge organisation',
          'SOPs, templates, presentations, and quality-control checklists',
        ],
        livePractical: 'Build a weekly planner & convert a messy process into a crisp SOP.',
        assignment: 'Create a one-page productivity playbook with three repeatable AI workflows.',
        suggestedTools: ['ChatGPT', 'Gemini', 'Claude', 'Notion'],
      },
    ],
  },
  {
    weekNumber: 2,
    title: 'Prompt Engineering & Custom Assistants',
    phaseLabel: 'Classes 4–6 · Structured Systems',
    objective: 'Write reliable multi-step prompts, extract structured JSON/tables, and build custom role assistants.',
    classes: [
      {
        classNumber: 4,
        title: 'Prompt Engineering Fundamentals',
        learningOutcome: 'Write clear role-context-constraint prompts that yield consistent outputs.',
        topics: [
          'Prompt parts: role, objective, context, input, constraints & output',
          'Zero-shot vs few-shot prompting and breaking complex work into steps',
          'Audience, tone, format, acceptance criteria & prompt evaluation',
        ],
        livePractical: 'Upgrade weak prompts for sales, HR, marketing, education & operations.',
        assignment: 'Build a library of 10 tested prompts tailored to your role or industry.',
        suggestedTools: ['ChatGPT', 'Claude', 'Gemini'],
      },
      {
        classNumber: 5,
        title: 'Advanced Prompting and Structured Data',
        learningOutcome: 'Extract clean records and structured JSON/tables from messy business inputs.',
        topics: [
          'Tables, schemas, JSON concepts & prompt chaining',
          'Classification, extraction, comparison & spreadsheet data cleaning',
          'Testing edge cases and verifying numbers, dates and names',
        ],
        livePractical: 'Extract unstructured enquiry details into a clean standard lead table.',
        assignment: 'Submit a tested prompt converting messy enquiries into structured records.',
        suggestedTools: ['ChatGPT', 'Claude', 'Gemini', 'Excel / Google Sheets'],
      },
      {
        classNumber: 6,
        title: 'Custom AI Assistants, Claude Projects and Skills',
        learningOutcome: 'Design specialised assistants using reference files, boundaries, and escalation rules.',
        topics: [
          'Custom GPTs, Claude Projects, knowledge files & Skills concepts',
          'System instructions, reference SOPs & defining out-of-scope escalation',
          'Testing normal, difficult, and edge-case questions systematically',
        ],
        livePractical: 'Build & stress-test a live study, HR policy, or business FAQ assistant.',
        assignment: 'Submit assistant instructions, reference-file plan, and 10 test cases.',
        suggestedTools: ['Custom GPTs', 'Claude Projects/Skills', 'Gemini Gems'],
      },
    ],
  },
  {
    weekNumber: 3,
    title: 'AI Image, Design & Presentation Production',
    phaseLabel: 'Classes 7–9 · Visual Assets',
    objective: 'Produce brand kits, marketing creatives, and client-ready decks with human editorial control.',
    classes: [
      {
        classNumber: 7,
        title: 'AI Image Generation and Visual Prompting',
        learningOutcome: 'Generate consistent commercial & educational visuals with rights awareness.',
        topics: [
          'Text-to-image & image-to-image composition, lighting & aspect ratios',
          'Product shots, campaign concepts, reference prompts & consistency',
          'Artefacts, quality review, usage rights & responsible disclosure',
        ],
        livePractical: 'Generate multi-channel product & campaign visuals with prompt iteration.',
        assignment: 'Submit three visuals alongside their prompts and a quality review.',
        suggestedTools: ['ChatGPT Images', 'Adobe Firefly', 'Ideogram'],
      },
      {
        classNumber: 8,
        title: 'Graphic Design, Branding and Social Media Assets',
        learningOutcome: 'Turn AI concepts into coherent brand kits, posters, and social carousels.',
        topics: [
          'Visual hierarchy, contrast, typography, alignment & colour systems',
          'Posters, carousels, thumbnails, flyers & multi-channel adaptation',
          'AI-assisted copy matching, export formats & accessibility basics',
        ],
        livePractical: 'Assemble a mini brand kit and adapt campaign creatives across channels.',
        assignment: 'Submit a mini brand kit plus three coordinated campaign assets.',
        suggestedTools: ['Canva', 'ChatGPT Images', 'Adobe Express'],
      },
      {
        classNumber: 9,
        title: 'AI Presentations, Documents and Business Communication',
        learningOutcome: 'Create high-clarity executive decks, proposals, and data narratives.',
        topics: [
          'Story structure: problem, insight, recommendation & clear action',
          'Slide outlines, speaker notes, tables, charts & data storytelling',
          'Editorial proofreading, tone checks & rigorous fact verification',
        ],
        livePractical: 'Turn raw meeting brief notes into an executive presentation & decision memo.',
        assignment: 'Submit a polished 5–7 slide presentation and one-page summary.',
        suggestedTools: ['PowerPoint', 'Google Slides', 'Canva', 'ChatGPT'],
      },
    ],
  },
  {
    weekNumber: 4,
    title: 'AI Video, Voice & Content Workflows',
    phaseLabel: 'Classes 10–12 · Media Workflows',
    objective: 'Plan storyboards, produce responsible voice-led explainers, and run a content pipeline.',
    classes: [
      {
        classNumber: 10,
        title: 'AI Video Generation and Storyboarding',
        learningOutcome: 'Plan short-form videos with strong hooks, shot lists, and scene continuity.',
        topics: [
          'Video hooks, CTAs, storyboards, shot lists & scene continuity',
          'Text-to-video, image-to-video, camera motion & subject consistency',
          'Spot-checking artefacts, commercial rights & synthetic-media disclosure',
        ],
        livePractical: 'Draft a structured storyboard and generate short multi-shot clips.',
        assignment: 'Submit a 20–30 second video storyboard alongside generated clips.',
        suggestedTools: ['Runway', 'Kling'],
      },
      {
        classNumber: 11,
        title: 'AI Voice, Audio, Avatars and Narration',
        learningOutcome: 'Produce crisp narrated clips while respecting consent and impersonation safety.',
        topics: [
          'Text-to-speech, speech-to-text, pacing, pronunciation & localisation',
          'Natural spoken script writing, captions, subtitles & noise cleanup',
          'Voice cloning consent rules and impersonation risk safeguards',
        ],
        livePractical: 'Script and produce a short captioned product explainer or ad.',
        assignment: 'Submit a 30–45 second voice-led video clip with script.',
        suggestedTools: ['ElevenLabs', 'CapCut'],
      },
      {
        classNumber: 12,
        title: 'Video Editing and Content Operations',
        learningOutcome: 'Finish multi-format reels and build a repeatable weekly publishing workflow.',
        topics: [
          'Pacing, cuts, sound design, captions & vertical/square/landscape framing',
          'Repurposing long research docs into short high-retention assets',
          'Content calendars, approval steps, brand QA & multi-platform export',
        ],
        livePractical: 'Edit an educational or promo reel and draft a one-week content calendar.',
        assignment: 'Submit one finished short video paired with a publishing plan.',
        suggestedTools: ['CapCut', 'Canva', 'AI Video Tools'],
      },
    ],
  },
  {
    weekNumber: 5,
    title: 'Data, Workflow Automation & Integrations',
    phaseLabel: 'Classes 13–15 · Automation Engine',
    objective: 'Clean business spreadsheets and wire APIs, webhooks, and live n8n automations.',
    classes: [
      {
        classNumber: 13,
        title: 'AI for Spreadsheets, Data Analysis and Reporting',
        learningOutcome: 'Organise sales/enquiry data cleanly and verify charts & management summaries.',
        topics: [
          'Clean rows, columns, data types, validation & sorting/filtering',
          'AI-assisted formula writing, pivot trends & summary reporting',
          'Anonymising sensitive business data and verifying calculations manually',
        ],
        livePractical: 'Clean a sample enquiry/sales sheet and build an executive trend summary.',
        assignment: 'Submit a cleaned dataset alongside a one-page insight report.',
        suggestedTools: ['Excel', 'Google Sheets', 'ChatGPT', 'Gemini'],
      },
      {
        classNumber: 14,
        title: 'Workflow Automation with n8n',
        learningOutcome: 'Design and test conditional multi-step workflows inside n8n.',
        topics: [
          'Knowing when to automate vs when human/deterministic steps fit better',
          'n8n triggers, schedules, conditional branches, credentials & nodes',
          'Data mapping, transformations, retries, error logs & safe testing',
        ],
        livePractical: 'Build a Form → Google Sheets workflow with conditional Gmail routing.',
        assignment: 'Submit an n8n workflow architecture diagram and verified test run.',
        suggestedTools: ['n8n', 'Google Forms', 'Google Sheets', 'Gmail'],
      },
      {
        classNumber: 15,
        title: 'APIs, Webhooks and Application Integrations',
        learningOutcome: 'Connect external apps cleanly via REST endpoints, JSON mapping, and webhooks.',
        topics: [
          'APIs, endpoints, HTTP methods, status codes & JSON payload structure',
          'Webhooks and event-driven triggers across separate SaaS tools',
          'API keys, OAuth fundamentals, secret safety & failed-request handling',
        ],
        livePractical: 'Receive a live sample webhook, parse JSON fields, and bridge two test apps.',
        assignment: 'Document trigger, input payload, transformation, output, and failure path.',
        suggestedTools: ['n8n', 'Postman', 'REST API Docs'],
      },
    ],
  },
  {
    weekNumber: 6,
    title: 'AI Agents, CRM & Lead Management',
    phaseLabel: 'Classes 16–18 · Agents & CRM',
    objective: 'Build human-supervised AI Agents and deploy a working AI Lead Management & CRM prototype.',
    classes: [
      {
        classNumber: 16,
        title: 'AI Agents and Human-Supervised Automation',
        learningOutcome: 'Constrain AI Agents with approved tools, cost awareness, and human-in-the-loop gates.',
        topics: [
          'Chatbots vs deterministic workflows vs autonomous tool-calling AI Agents',
          'System instructions, memory, approved actions & human sign-off rules',
          'Latency, API cost control, failure fallback & evaluation metrics',
        ],
        livePractical: 'Build an enquiry agent that classifies leads & queues replies for approval.',
        assignment: 'Submit agent workflow diagram, safety rules, and failure test cases.',
        suggestedTools: ['n8n AI Nodes', 'Approved LLM APIs'],
      },
      {
        classNumber: 17,
        title: 'CRM Fundamentals and Lead Management',
        learningOutcome: 'Model full prospect lifecycles from capture and qualification through Won/Lost.',
        topics: [
          'CRM vs ERP vs spreadsheets: leads, contacts, companies & deals',
          'Pipeline stages: New → Contacted → Qualified → Follow-up → Proposal → Won/Lost',
          'Owner assignment, reminders, call logs, deduplication & reporting metrics',
        ],
        livePractical: 'Configure a sandbox CRM pipeline, log activities & schedule follow-ups.',
        assignment: 'Submit CRM schema definitions, pipeline map, and 15 sample lead records.',
        suggestedTools: ['HubSpot CRM Sandbox', 'Google Sheets'],
      },
      {
        classNumber: 18,
        title: 'Build a Basic AI Lead Management System',
        learningOutcome: 'Launch a connected form → CRM → routing → notification → dashboard prototype.',
        topics: [
          'End-to-end flow: form → validation → lead record → assignment → alert',
          'Transparent lead scoring, AI enquiry categorisation & suggested drafts',
          'Follow-up task queues, overdue alerts, conversion metrics & consent rules',
        ],
        livePractical: 'Build a live form-to-CRM workflow, route owners & test duplicate checks.',
        assignment: 'Submit working AI Lead Management prototype with 10 test records.',
        suggestedTools: ['n8n', 'Google Forms', 'Google Sheets', 'CRM Sandbox'],
      },
    ],
  },
  {
    weekNumber: 7,
    title: 'AI-Assisted Website & Application Development',
    phaseLabel: 'Classes 19–21 · Web & DB Apps',
    objective: 'Design wireframes, build responsive web apps with AI tools, and connect real databases & auth.',
    classes: [
      {
        classNumber: 19,
        title: 'Website Planning, UX and Landing Page Design',
        learningOutcome: 'Structure landing pages around clear value propositions, proof, forms, and consent.',
        topics: [
          'Portfolios, business websites, conversion funnels & web apps',
          'Hero, benefits, proof, process, FAQ, CTAs & accessible navigation',
          'Responsive wireframes, form field validation & privacy consent notices',
        ],
        livePractical: 'Wireframe a business landing page and specify lead form fields & UX flow.',
        assignment: 'Submit wireframe, content outline, and validated form specification.',
        suggestedTools: ['Figma', 'Canva', 'Framer'],
      },
      {
        classNumber: 20,
        title: 'AI-Assisted Website Development',
        learningOutcome: 'Build multi-section responsive websites using AI coding tools and clean code review.',
        topics: [
          'Frontend, backend, database & hosting architecture overview',
          'Writing crisp build prompts, layout constraints & reusable sections',
          'Foundational HTML, CSS, JavaScript & React debugging fundamentals',
        ],
        livePractical: 'Build a responsive multi-section landing page and verify mobile + desktop.',
        assignment: 'Submit live preview link or local web prototype with build notes.',
        suggestedTools: ['Lovable', 'Bolt', 'Framer', 'WordPress', 'HTML/CSS'],
      },
      {
        classNumber: 21,
        title: 'Forms, Databases, Authentication and Deployment',
        learningOutcome: 'Wire web forms to persistent databases, role-based access, and production hosting.',
        topics: [
          'Database tables, records, foreign keys & user/lead/submission schemas',
          'Form-to-database persistence, validation, roles & login permissions',
          'Custom domains, environment variables, secrets hygiene & Vercel deployment',
        ],
        livePractical: 'Connect an intake form to a backend database and deploy a live prototype.',
        assignment: 'Submit deployed web app with a working database-connected test form.',
        suggestedTools: ['Supabase', 'GitHub', 'Vercel'],
      },
    ],
  },
  {
    weekNumber: 8,
    title: 'Industry Application & Capstone',
    phaseLabel: 'Classes 22–24 · Real-World Build',
    objective: 'Integrate everything into one tested capstone system, present live, and showcase portfolio proof.',
    classes: [
      {
        classNumber: 22,
        title: 'Industry Use Cases and Capstone Build Sprint',
        learningOutcome: 'Select an industry bottleneck and assemble the first working capstone components.',
        topics: [
          'Sector blueprints: Education, Sales, Marketing, HR, Finance, Retail & Ops',
          'Process mapping: current bottleneck → desired workflow → success metric',
          'Defining scope, inputs, outputs, risks & capstone acceptance criteria',
        ],
        livePractical: 'Lock in capstone choice, map workflow & build the core working module.',
        assignment: 'Submit capstone brief with problem, users, workflow, tools & metrics.',
        suggestedTools: ['Full AIT Stack'],
      },
      {
        classNumber: 23,
        title: 'Capstone Testing, Documentation and Improvement',
        learningOutcome: 'Audit edge cases, missing inputs, privacy safety, and handover documentation.',
        topics: [
          'Running functional tests: missing data, duplicates & failed webhook runs',
          'Privacy checks, security audit, SOPs & user handover documentation',
          'Measuring time saved, response latency & completion reliability',
        ],
        livePractical: 'Execute spreadsheet test logs, fix failures & write a clear user guide.',
        assignment: 'Submit tested project, QA test evidence, SOP guide & before/after comparison.',
        suggestedTools: ['Spreadsheet Test Log', 'Documentation Tools'],
      },
      {
        classNumber: 24,
        title: 'Final Project Presentation and Assessment',
        learningOutcome: 'Present a live 5–8 minute system walkthrough and complete the knowledge evaluation.',
        topics: [
          'Problem-to-solution story & live system architecture walkthrough',
          'Measurable productivity impact, privacy controls & human oversight',
          'Peer/mentor critique, knowledge assessment & portfolio publication',
        ],
        livePractical: 'Deliver a 5–8 minute live capstone demo & complete final assessment.',
        assignment: 'Publish approved anonymised case study to your professional portfolio.',
        suggestedTools: ['Presentation & Portfolio Stack'],
      },
    ],
  },
];

export const CAPSTONE_OPTIONS: CapstoneOption[] = [
  {
    title: 'AI Personal Productivity Assistant',
    expectedBuild: 'A role-specific assistant that organises information, drafts routine documents and creates action lists.',
    weekFocus: 'Weeks 1–2',
  },
  {
    title: 'AI Research & Reporting Assistant',
    expectedBuild: 'A workflow that summarises approved documents, extracts key information and prepares a reviewable report.',
    weekFocus: 'Weeks 1–5',
  },
  {
    title: 'AI Content Production System',
    expectedBuild: 'A repeatable pipeline for campaign ideas, copy, visual creatives, short video and content calendar.',
    weekFocus: 'Weeks 3–4',
  },
  {
    title: 'Employee Task & SOP Assistant',
    expectedBuild: 'A grounded knowledge assistant that answers strictly from approved SOPs and escalates uncertain queries.',
    weekFocus: 'Weeks 2 & 6',
  },
  {
    title: 'AI Lead Management System / Basic CRM',
    expectedBuild: 'Form captures leads, creates records, assigns owners, tracks stages, schedules follow-ups & displays a dashboard.',
    weekFocus: 'Weeks 5–6',
  },
  {
    title: 'Customer Enquiry Workflow',
    expectedBuild: 'An enquiry classifier that drafts responses, routes cases by type and keeps external sends under human control.',
    weekFocus: 'Weeks 5–6',
  },
  {
    title: 'AI-Assisted Business Website',
    expectedBuild: 'A responsive business website with service pages, validated enquiry form, database capture and admin view.',
    weekFocus: 'Week 7',
  },
  {
    title: 'Industry-Specific Automation',
    expectedBuild: 'Custom workflow for appointment requests, order updates, recruitment tracking, service tickets or internal approvals.',
    weekFocus: 'Weeks 5–8',
  },
];

export const CRM_PIPELINE_STAGES: string[] = [
  'New',
  'Contacted',
  'Qualified',
  'Follow-up',
  'Proposal / Offer',
  'Won or Lost',
];

export const CROSS_INDUSTRY_EXAMPLES: CrossIndustryExample[] = [
  { industry: 'Education', useCase: 'Lesson plans, quiz drafts, student enquiry routing', benefit: 'Faster preparation & organised communication' },
  { industry: 'Sales', useCase: 'Lead capture, enquiry summaries, follow-up reminders', benefit: 'More consistent follow-up & pipeline visibility' },
  { industry: 'Marketing', useCase: 'Research, campaign drafts, visual & short-video production', benefit: 'Shorter content production cycles' },
  { industry: 'HR / Recruitment', useCase: 'JD drafts, CV information extraction, interview scheduling', benefit: 'Reduced repetitive admin; human decisions retained' },
  { industry: 'Finance Admin', useCase: 'Invoice data extraction, expense categorisation, report drafts', benefit: 'Faster prep; qualified human verification kept' },
  { industry: 'Retail / E-Commerce', useCase: 'Product descriptions, FAQ drafts, order enquiry routing', benefit: 'Consistent product & customer communication' },
  { industry: 'Real Estate', useCase: 'Property enquiry capture, lead qualification & viewing follow-ups', benefit: 'Higher enquiry tracking discipline' },
  { industry: 'Healthcare Admin', useCase: 'Appointment routing & authorised document summaries', benefit: 'Admin support only; zero automated clinical decisions' },
  { industry: 'Logistics / Operations', useCase: 'Status summaries, exception alerts & dispatch checklists', benefit: 'Stronger cross-team operational coordination' },
  { industry: 'Manufacturing', useCase: 'SOP search, maintenance ticket routing & quality report drafts', benefit: 'Faster floor access to approved documentation' },
  { industry: 'Professional Services', useCase: 'Proposal drafts, meeting minutes & client onboarding checklists', benefit: 'Consistent, repeatable client delivery' },
];

export const ASSESSMENT_WEIGHTS: AssessmentWeight[] = [
  { component: 'Weekly practical assignments', weightPercent: 30 },
  { component: 'Module exercises & participation', weightPercent: 20 },
  { component: 'Capstone project & QA testing', weightPercent: 35 },
  { component: 'Final presentation & knowledge check', weightPercent: 15 },
];

export const RECOMMENDED_TOOL_STACK: ToolStackArea[] = [
  { area: 'AI Assistants & Research', tools: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'NotebookLM'] },
  { area: 'Prompting & Knowledge', tools: ['Custom GPTs', 'Claude Projects / Skills', 'Gemini Gems'] },
  { area: 'Images & Design', tools: ['ChatGPT Images', 'Canva', 'Adobe Firefly', 'Ideogram'] },
  { area: 'Video & Audio', tools: ['Runway', 'Kling', 'ElevenLabs', 'CapCut'] },
  { area: 'Productivity & Data', tools: ['Google Sheets', 'Microsoft Excel', 'Google Workspace', 'Notion'] },
  { area: 'Automation & APIs', tools: ['n8n', 'Webhooks', 'REST APIs', 'Gmail', 'Google Forms'] },
  { area: 'CRM & Lead Systems', tools: ['HubSpot CRM Sandbox', 'Google Sheets Pipelines'] },
  { area: 'Website & App Building', tools: ['Lovable', 'Bolt', 'Framer', 'WordPress', 'HTML / CSS / JS'] },
  { area: 'Database & Deployment', tools: ['Supabase', 'GitHub', 'Vercel'] },
];

export const RESPONSIBLE_AI_RULES: string[] = [
  'Use fictional or anonymised classroom records. Never upload confidential employer, customer, patient, or financial data.',
  'Verify legal, medical, financial, hiring, and safety-critical outputs with qualified humans and authoritative sources.',
  'Keep human approval mandatory before AI agents send external customer messages, trigger payments, or alter core records.',
  'Protect API keys, passwords, and tokens. Never paste secrets into prompts or public code repositories.',
  'Disclose tool free-tier limits vs optional paid credits transparently before cohort hands-on sessions.',
];

export const INITIAL_BONUSES: BonusResource[] = [
  {
    id: 'bonus-certificate',
    code: 'PERK 01',
    title: 'AutoNeural Institute of Technology Certificate',
    subtitle: 'Official participation & completion certificate',
    description:
      'Receive an official AutoNeural Institute of Technology completion certificate after attending your live session.',
    deliverables: [
      'Verifiable AutoNeural Institute of Technology completion certificate',
      'Ready to showcase on LinkedIn and resumes',
    ],
    formatLabel: 'Digital PDF Certificate',
    includedLabel: 'Included Free',
    footnote: 'Issued by AutoNeural Institute of Technology upon meeting session attendance requirements.',
    displayOrder: 1,
  },
  {
    id: 'bonus-automation-ideas',
    code: 'PERK 02',
    title: '25 Ready-to-Use AI Automation Ideas',
    subtitle: 'Practical blueprints across business and productivity',
    description:
      'A structured playbook of 25 actionable AI automation ideas mapped by trigger, AI step, and expected output.',
    deliverables: [
      'Business operations & daily workflow automation blueprints',
      'Marketing, sales follow-up & lead generation flows',
    ],
    formatLabel: 'Structured Playbook & Sheet',
    includedLabel: 'Included Free',
    displayOrder: 2,
  },
  {
    id: 'bonus-toolkit-roadmap',
    code: 'PERK 03',
    title: 'AI Toolkit + Structured Career Roadmap',
    subtitle: 'Curated tools, tested prompts, and skill progression',
    description:
      'Cut through daily tool fatigue with a curated directory of practical AI tools, reusable prompts, and a clear learning roadmap.',
    deliverables: [
      'Curated AI tool directory organized by real-world use case',
      'Beginner-to-advanced skill progression & career paths',
    ],
    formatLabel: 'Resource Directory + PDF',
    includedLabel: 'Included Free',
    displayOrder: 3,
  },
  {
    id: 'bonus-project-templates',
    code: 'PERK 04',
    title: 'Practical Project Templates',
    subtitle: 'Downloadable blueprints for real AI projects',
    description:
      'Ready-to-customize project templates, visual workflow diagrams, and documentation checklists for hands-on practice.',
    deliverables: [
      'AI project blueprints and workflow architecture diagrams',
      'Portfolio documentation templates',
    ],
    formatLabel: 'Template Bundle',
    includedLabel: 'Included Free',
    displayOrder: 4,
  },
  {
    id: 'bonus-project-feedback',
    code: 'PERK 05',
    title: 'Guided Project Feedback',
    subtitle: 'Structured review on your practical build',
    description:
      'Submit the AI Agent exercise you build using our templates to receive structured, rubric-based cohort feedback.',
    deliverables: [
      'Clear submission checklist and rubric shared inside Student LMS Portal',
      'Written actionable feedback within the cohort review window',
    ],
    formatLabel: 'Cohort Exercise Review',
    includedLabel: 'Included Free',
    footnote: 'Covers one submitted practice project per verified participant within the cohort review window.',
    displayOrder: 5,
  },
];

export const PORTAL_LEARN_CARDS = [
  {
    id: 'learn-1',
    title: 'Launch Overview: 8-Week Flagship Curriculum',
    subtitle: 'See how Weeks 1–8 build from prompting & visual AI to n8n workflows, CRM lead systems, and deployed web apps.',
    tag: '24 Live Classes',
  },
  {
    id: 'learn-2',
    title: 'Live Supervised AI Agent & n8n Demo',
    subtitle: 'Watch mentors route forms, sheets, webhooks, and human-approved AI replies step by step — zero prior code needed.',
    tag: 'Hands-On Build',
  },
  {
    id: 'learn-3',
    title: 'Real Client Projects & Certificate Path',
    subtitle: 'Submit your practical build for merit review on AutoNeural client engagements and unlock ₹10,000 perks.',
    tag: 'AutoNeural Track',
  },
];

export const PORTAL_CHECKLIST_ITEMS = [
  {
    id: 'chk-laptop',
    title: 'Keep a laptop ready with Chrome / Edge',
    detail: 'Joining from a desktop or laptop makes following the live AI workflow & n8n build effortless.',
  },
  {
    id: 'chk-accounts',
    title: 'Create free ChatGPT, Claude & Google Gemini accounts',
    detail: 'Having assistant tabs open before the 2-hour session starts saves 15 minutes during guided practice.',
  },
  {
    id: 'chk-calendar',
    title: 'Block 2 hours on your weekend calendar',
    detail: 'Follow our 25m Concepts → 35m Demo → 45m Guided Practice → 15m Q&A cadence without distractions.',
  },
  {
    id: 'chk-email',
    title: 'Save your LMS Login ID (Email) & chosen Password',
    detail: 'Your live meeting link, 8-week syllabus PDF breakdown, and ₹10,000 bonus pack live inside this Student Portal.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is covered in the ₹9 Launch Webinar vs the full 8-week programme?',
    answer:
      'Your ₹9 Weekend Launch Webinar walks you through our flagship 8-Week (24-Class, 48-Hour) "AI Productivity, Development & Business Automation" programme alongside a live hands-on workflow demonstration, ₹10,000 free perks, and your completion certificate.',
  },
  {
    id: 'faq-2',
    question: 'Do I need any prior coding experience?',
    answer:
      'No coding experience is required. Foundation modules start from scratch with ChatGPT, Claude, Gemini, spreadsheets, and Canva before gradually introducing n8n workflows, CRM pipelines, and AI-assisted web builders.',
  },
  {
    id: 'faq-3',
    question: 'How do I log into the Student LMS Portal after paying?',
    answer:
      'During registration on the Checkout form you choose your own Password alongside your Email (Login ID). Right after Razorpay confirmation, you receive your confirmation email and can sign in anytime at /portal with your Email + Password (or Booking Code).',
  },
  {
    id: 'faq-4',
    question: 'How does the chance to work on real client projects at AutoNeural work?',
    answer:
      'Standout learners who actively participate and submit their practical AI workflow or capstone exercise inside the Student LMS Portal are considered on merit for real AutoNeural client sprints mentored by our engineering leaders.',
  },
  {
    id: 'faq-5',
    question: 'Does AIT guarantee a job or salary, or claim university accreditation?',
    answer:
      'No — we stay completely transparent. You learn transferable skills to apply AI to real work, create digital assets/prototypes, and automate CRM/business processes. Outcomes depend on individual practice and scope; completion certificates accurately reflect AIT programme completion.',
  },
  {
    id: 'faq-6',
    question: 'Can I switch between Saturday and Sunday if my weekend schedule changes?',
    answer:
      'Yes. Each ₹9 seat covers your chosen 1-day live slot (Saturday OR Sunday), and you can reschedule freely inside the Reschedule tab of your Student LMS Portal.',
  },
];
