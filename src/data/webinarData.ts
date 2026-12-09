import type {
  BonusResource,
  FaqItem,
  LearningModule,
  LiveDemoItem,
  TrainerProfile,
  WebinarConfig,
} from '../types/webinar';
import { computeUpcomingWeekendDeadlineIst } from '../utils/webinarLogic';

export const BRAND_LOGO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-10-06_at_22.26.51_a41d28a6.jpeg';

export const DEMO_WORKFLOW_IMAGE_URL =
  '/src/assets/images/demo_agent_workflow_1796814412750.jpg';

export const DEFAULT_WEBINAR_CONFIG: WebinarConfig = {
  title: 'Master the Power of AI & Build Your First AI Agent — for Just ₹9',
  originalPriceInr: 5000,
  offerPriceInr: 9,
  gstNote: 'All-inclusive promotional registration fee. No hidden charges or recurring billing.',
  scheduleDays: 'Saturday or Sunday (Pick 1 Day)',
  scheduleTime: '3:00 PM IST onwards',
  nextSessionDate: '',
  countdownDeadlineIso: computeUpcomingWeekendDeadlineIst(Date.now()),
  offerStatus: 'active',
  expiredMessage:
    'The promotional ₹9 registration window for this cohort has closed. Please check back for the next scheduled session.',
};

export const INITIAL_TRAINERS: TrainerProfile[] = [
  {
    id: 'trainer-amit-kumar-das',
    name: 'Amit Kumar Das',
    headline: 'Engineering Manager at FYND · Founder / Co-founder of Ratl.ai · Ex-Microsoft, Jio, SAS, Infosys',
    featured: true,
    featuredLabel: 'Featured Industry Leader',
    yearsExperience: 'Enterprise Engineering Leader',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.25_e0e22f6a.png',
    linkedinUrl: 'https://www.linkedin.com/in/amitkiit1994/',
    keyAchievement:
      'He started JioMart OS alone, and today the entire JioMart quick-commerce fleet runs on it, supporting 3,500+ stores.',
    highlights: [
      'Engineering Manager at FYND leading large-scale engineering delivery',
      'Founder / Co-founder of Ratl.ai',
      'Former Software Engineer at Microsoft, Jio, SAS, and Infosys',
      'Bachelor’s and Master’s degrees from KIIT',
    ],
    bioSummary:
      'Brings deep production systems engineering and product leadership across global software firms and high-scale Indian retail infrastructure, guiding participants on how real-world software and AI automation systems are architected from zero to scale.',
    affiliations: [
      { name: 'FYND', shortMark: 'FYND', relationship: 'Current', roleDetail: 'Engineering Manager' },
      { name: 'Ratl.ai', shortMark: 'RATL.AI', relationship: 'Founder', roleDetail: 'Founder / Co-founder' },
      { name: 'Microsoft', shortMark: 'Microsoft', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'Jio', shortMark: 'Jio', relationship: 'Former', roleDetail: 'Software Engineer · JioMart OS' },
      { name: 'SAS', shortMark: 'SAS', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'Infosys', shortMark: 'Infosys', relationship: 'Former', roleDetail: 'Software Engineer' },
      { name: 'KIIT', shortMark: 'KIIT', relationship: 'Alumnus', roleDetail: 'Graduate & Master’s Degree' },
    ],
    displayOrder: 1,
  },
  {
    id: 'trainer-subhasish-halder',
    name: 'Subhasish Halder',
    headline: 'Assistant Manager – Gen AI at EXL · Ex-McKinsey · IIIT Bangalore Graduate',
    featured: true,
    featuredLabel: 'Featured Gen AI Industry Professional',
    yearsExperience: '15+ Years Experience',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-09_at_16.20.01_60e88f59.png',
    linkedinUrl: 'https://www.linkedin.com/in/subhasish-halder-b72355219/',
    keyAchievement:
      '15+ years of industry experience combining strategy and applied Generative AI leadership across McKinsey and EXL.',
    highlights: [
      'Formerly associated with McKinsey',
      'Currently Assistant Manager – Gen AI at EXL',
      'Graduate of IIIT Bangalore with 15+ years of professional experience',
    ],
    bioSummary:
      'Specializes in translating Generative AI capabilities into measurable enterprise workflows. Helps students and working professionals bridge foundational AI concepts with practical business adoption.',
    affiliations: [
      { name: 'EXL', shortMark: 'EXL', relationship: 'Current', roleDetail: 'Assistant Manager – Gen AI' },
      { name: 'McKinsey', shortMark: 'McKinsey', relationship: 'Former', roleDetail: 'Former Associate / Professional' },
      { name: 'IIIT Bangalore', shortMark: 'IIIT-B', relationship: 'Alumnus', roleDetail: 'Graduate' },
    ],
    displayOrder: 2,
  },
  {
    id: 'trainer-akash-gupta',
    name: 'Akash Gupta',
    headline: 'Artificial Intelligence Engineer at CNH · Ex-Accenture, TCS, Deloitte · IIT Kharagpur',
    featured: false,
    featuredLabel: 'AI & Data Science Specialist',
    yearsExperience: '11+ Years Experience',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-09_at_16.20.47_e0f740c8.png',
    linkedinUrl: 'https://www.linkedin.com/in/akash-gupta-5677708b/',
    keyAchievement:
      '11+ years spanning Artificial Intelligence engineering, Data Science, and enterprise analytics across CNH, Accenture, TCS, and Deloitte.',
    highlights: [
      'Artificial Intelligence Engineer at CNH',
      'Former AI Specialist at Accenture',
      'Former Data Scientist at Tata Consultancy Services',
      'Former Assistant Manager at Deloitte',
      'Graduate of IIT Kharagpur',
    ],
    bioSummary:
      'Combines an IIT Kharagpur foundation with over a decade of production AI and data science work, breaking down complex AI models into clear, actionable workflows.',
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
    headline: 'System Design Specialist III at Yum! Brands · Ex-Deloitte USI · Ex-TCS',
    featured: false,
    featuredLabel: 'System Design Specialist',
    yearsExperience: 'Enterprise Systems Specialist',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-09_at_16.34.02_f39f2e83.png',
    linkedinUrl: 'https://www.linkedin.com/in/priyabratasaha99/',
    keyAchievement:
      'System Design Specialist III at Yum! Brands with enterprise technology consulting experience at Deloitte USI and TCS.',
    highlights: [
      'System Design Specialist III at Yum! Brands',
      'Former professional at Deloitte USI and Tata Consultancy Services',
      'MBA from IMI New Delhi',
      'Engineering graduate from WBUT Kolkata',
    ],
    bioSummary:
      'Brings structured systems thinking and enterprise architecture discipline to help learners design dependable, scalable automation pipelines.',
    affiliations: [
      { name: 'Yum! Brands', shortMark: 'Yum! Brands', relationship: 'Current', roleDetail: 'System Design Specialist III' },
      { name: 'Deloitte USI', shortMark: 'Deloitte', relationship: 'Former', roleDetail: 'Former Consultant / Analyst' },
      { name: 'Tata Consultancy Services', shortMark: 'TCS', relationship: 'Former', roleDetail: 'Former Engineer' },
      { name: 'IMI New Delhi', shortMark: 'IMI Delhi', relationship: 'Alumnus', roleDetail: 'MBA' },
      { name: 'WBUT Kolkata', shortMark: 'WBUT', relationship: 'Alumnus', roleDetail: 'Engineering Graduate' },
    ],
    displayOrder: 4,
  },
  {
    id: 'trainer-devrat-dubey',
    name: 'Devrat Dubey',
    headline: 'Senior Software Engineer at Solytics Partners · VIT Vellore Graduate',
    featured: false,
    featuredLabel: 'Senior Software Engineer',
    yearsExperience: '5 Years Experience',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.43_c6199c2f.png',
    linkedinUrl: 'https://www.linkedin.com/in/devbrat-dubey-b055a021b/',
    keyAchievement:
      '5 years of hands-on software engineering experience building analytics-driven platforms at Solytics Partners.',
    highlights: [
      'Currently Senior Software Engineer at Solytics Partners',
      'Graduated from VIT Vellore',
      '5 years of applied software engineering experience',
    ],
    bioSummary:
      'Guides learners through practical implementation patterns, connecting modern AI interfaces, APIs, and structured workflows with engineering clarity.',
    affiliations: [
      { name: 'Solytics Partners', shortMark: 'Solytics', relationship: 'Current', roleDetail: 'Senior Software Engineer' },
      { name: 'VIT Vellore', shortMark: 'VIT', relationship: 'Alumnus', roleDetail: 'Graduate' },
    ],
    displayOrder: 5,
  },
  {
    id: 'trainer-sayak-moulic',
    name: 'Sayak Moulic',
    headline: 'IIT Kharagpur Student · AI Automations, Web Development & Digital Workflows',
    featured: false,
    featuredLabel: 'IIT Kharagpur · AI Automations',
    yearsExperience: 'Applied AI Builder',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-09_at_16.19.05_5a65f999.png',
    linkedinUrl: 'https://www.linkedin.com/in/sayak-moulic-seo-web-dev-ai-automations/',
    keyAchievement:
      'Currently studying at IIT Kharagpur while building practical AI automations, SEO workflows, and modern web systems.',
    highlights: [
      'Currently studying at IIT Kharagpur',
      'Hands-on focus on AI automations, web development, and practical digital workflows',
      'Bridges student learning curves with clear, step-by-step live walkthroughs',
    ],
    bioSummary:
      'Helps students and early-career learners get started rapidly with practical AI workflows, web integrations, and repeatable automation templates.',
    affiliations: [
      { name: 'IIT Kharagpur', shortMark: 'IIT KGP', relationship: 'Student', roleDetail: 'Currently Studying' },
    ],
    displayOrder: 6,
  },
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    number: '01',
    title: 'AI Fundamentals',
    summary:
      'Build a grounded mental model of how modern AI models work, where they excel, and how to evaluate them for real tasks without drowning in theory.',
    outcomes: [
      'Understand LLMs, tokens, context windows, and reasoning modes clearly',
      'Identify high-leverage tasks suited for AI assistance vs human judgment',
      'Avoid common reliability and hallucination pitfalls in daily work',
    ],
    toolsCovered: ['Foundational LLM Concepts', 'Prompt Architecture'],
  },
  {
    number: '02',
    title: 'Generative AI and ChatGPT',
    summary:
      'Move beyond generic one-line prompts to structured prompting frameworks that produce consistent research, documentation, and analysis.',
    outcomes: [
      'Write repeatable role-context-constraint prompts for professional output',
      'Summarize complex reports, draft structured proposals, and analyze spreadsheets',
      'Create reusable personal prompt libraries tailored to your discipline',
    ],
    toolsCovered: ['ChatGPT', 'Structured Prompting Frameworks'],
  },
  {
    number: '03',
    title: 'Gemini and AI Productivity',
    summary:
      'Use multimodal AI workflows across documents, slides, email, and research to compress hours of routine coordination into minutes.',
    outcomes: [
      'Analyze long documents, visual notes, and structured tables with Gemini',
      'Automate meeting notes, action items, and cross-document synthesis',
      'Design a clean daily productivity stack for study or office work',
    ],
    toolsCovered: ['Google Gemini', 'Document & Research Workflows'],
  },
  {
    number: '04',
    title: 'Introduction to AI Agents',
    summary:
      'Learn the difference between a basic chatbot and an AI Agent that plans steps, uses tools, reads external data, and executes actions.',
    outcomes: [
      'Understand triggers, memory, instructions, tool calls, and guardrails',
      'Design your first working AI Agent blueprint step-by-step during the session',
      'Test, debug, and refine agent reliability before deploying it to a workflow',
    ],
    toolsCovered: ['AI Agent Architecture', 'Tool & Action Routing'],
  },
  {
    number: '05',
    title: 'AI Workflow Automation',
    summary:
      'Connect forms, sheets, email, WhatsApp, and AI models together to automate repetitive daily tasks reliably.',
    outcomes: [
      'Build trigger-action AI automation pipelines step by step',
      'Pass structured JSON data between apps and AI reasoning nodes',
      'Add human-in-the-loop approvals so automations remain safe and predictable',
    ],
    toolsCovered: ['AI Workflow Pipelines', 'Webhooks & APIs'],
  },
  {
    number: '06',
    title: 'Business Automation',
    summary:
      'Map real operational bottlenecks across marketing, sales follow-up, lead routing, and customer support into repeatable automated systems.',
    outcomes: [
      'Design an automated lead capture, qualification, and follow-up pipeline',
      'Standardize client onboarding, invoice reminders, and FAQ triage',
      'Estimate time saved and prioritize which workflows to automate first',
    ],
    toolsCovered: ['CRM & Lead Pipelines', 'Operations Playbooks'],
  },
  {
    number: '07',
    title: 'Practical AI Applications',
    summary:
      'Translate what you build during the weekend session into concrete portfolio artifacts, workplace upgrades, or freelancing service ideas.',
    outcomes: [
      'Package your AI workflow into a clear portfolio case study',
      'Follow a structured beginner-to-advanced AI learning roadmap',
      'Prepare practical work for guided feedback after the masterclass',
    ],
    toolsCovered: ['Portfolio Templates', 'Career & Freelance Roadmap'],
  },
];

export const LIVE_DEMOS: LiveDemoItem[] = [
  {
    id: 'demo-agent',
    tabLabel: '01. Build Your First AI Agent',
    title: 'Live Build: Automated Inquiry-to-CRM AI Agent',
    problem:
      'Manual lead qualification and slow email follow-ups cost teams hours every week and cause high-intent inquiries to go cold.',
    workflowSteps: [
      'Capture inbound form or email inquiry automatically via webhook trigger',
      'Run AI Agent classification to extract intent, urgency, and structured fields',
      'Log clean structured data into a tracking sheet / CRM without manual copy-paste',
      'Draft a personalized, context-aware reply for instant dispatch or 1-click approval',
    ],
    outputPreview: [
      'Trigger: New Inbound Lead Received (Form / Email)',
      'Agent Reasoning: Classified as "Enterprise Training Inquiry · Priority High"',
      'Action 1: Appended structured row to Operations Sheet',
      'Action 2: Drafted customized syllabus reply & queued follow-up reminder',
    ],
  },
  {
    id: 'demo-research',
    tabLabel: '02. Research & Document Copilot',
    title: 'Live Build: Multi-Document Analyst & Brief Generator',
    problem:
      'Students, analysts, and managers spend hours reading dense PDFs, comparing spreadsheets, and formatting executive summaries.',
    workflowSteps: [
      'Ingest PDF reports, lecture notes, or meeting transcripts into a structured prompt pipeline',
      'Extract key findings, numeric comparisons, and unanswered questions in a consistent schema',
      'Cross-verify claims against source excerpts to eliminate ungrounded output',
      'Export ready-to-share study guides, presentation outlines, or stakeholder memos',
    ],
    outputPreview: [
      'Input: 42-page Industry Operations Report + Meeting Transcript',
      'Extraction: 6 Core Trends, 4 Bottlenecks, 12 Action Items with source citations',
      'Output: Formatted 1-page Executive Brief + 8-slide Presentation Outline',
    ],
  },
  {
    id: 'demo-ops',
    tabLabel: '03. AI Business Automation',
    title: 'Live Build: Customer Communication & Follow-Up Engine',
    problem:
      'Small businesses and freelancers struggle to maintain consistent onboarding, status updates, and client follow-ups.',
    workflowSteps: [
      'Monitor incoming client requests and categorize support vs billing vs onboarding',
      'Match against an approved knowledge base before drafting any response',
      'Route complex edge cases to a human owner with a concise 3-bullet summary',
      'Trigger scheduled reminders so no deliverable or follow-up falls through the cracks',
    ],
    outputPreview: [
      'Event: New Client Onboarding Form Completed',
      'Workflow: Welcome Email Sent · Folder Checklist Created · Kickoff Tasks Logged',
      'Guardrail: Escalated custom scope request to Account Owner with summary',
    ],
  },
];

export const INITIAL_BONUSES: BonusResource[] = [
  {
    id: 'bonus-certificate',
    code: 'PERK 01',
    title: 'AutoNeural Institute of Technology Certificate',
    subtitle: 'Get Your AutoNeural Institute of Technology Certificate',
    description:
      'Receive an official AutoNeural Institute of Technology participation and completion certificate after fulfilling the applicable live session attendance requirements.',
    deliverables: [
      'Verifiable AutoNeural Institute of Technology completion certificate',
      'Suitable for showcasing completed training on LinkedIn and resumes',
    ],
    formatLabel: 'Digital PDF Certificate',
    includedLabel: 'Included with ₹9 Registration',
    footnote:
      'Issued by AutoNeural Institute of Technology upon meeting session attendance requirements; not a government-accredited degree.',
    displayOrder: 1,
  },
  {
    id: 'bonus-automation-ideas',
    code: 'PERK 02',
    title: '25 Ready-to-Use AI Automation Ideas',
    subtitle: 'Practical blueprints across business and personal productivity',
    description:
      'A structured playbook of 25 actionable AI automation ideas mapped by trigger, AI step, and expected output so you never start from a blank canvas.',
    deliverables: [
      'Business operations & daily workflow automation blueprints',
      'Marketing automation, sales follow-up & lead generation flows',
      'Customer communication & personal productivity templates',
    ],
    formatLabel: 'Structured Playbook & Sheet',
    includedLabel: 'Included with ₹9 Registration',
    displayOrder: 2,
  },
  {
    id: 'bonus-toolkit-roadmap',
    code: 'PERK 03',
    title: 'AI Toolkit + Structured Career Roadmap',
    subtitle: 'Curated tools, tested prompts, and step-by-step skill progression',
    description:
      'Cut through daily tool fatigue with a curated directory of practical AI productivity tools, reusable prompt frameworks, and a clear beginner-to-advanced learning path.',
    deliverables: [
      'Curated AI tool directory organized by real-world use case',
      'Practical prompt library for research, coding, writing, and analysis',
      'Beginner-to-advanced skill progression, career & freelancing paths',
    ],
    formatLabel: 'Interactive Resource Directory + PDF',
    includedLabel: 'Included with ₹9 Registration',
    displayOrder: 3,
  },
  {
    id: 'bonus-project-templates',
    code: 'PERK 04',
    title: 'Practical Project Templates',
    subtitle: 'Downloadable blueprints to build and document real AI projects',
    description:
      'Ready-to-customize project templates, visual workflow diagrams, automation planning canvases, and documentation checklists designed for hands-on practice.',
    deliverables: [
      'AI project blueprints and visual workflow architecture diagrams',
      'Automation planning worksheets and guided practice exercises',
      'Clean project documentation templates for portfolio presentation',
    ],
    formatLabel: 'Downloadable Template Bundle',
    includedLabel: 'Included with ₹9 Registration',
    displayOrder: 4,
  },
  {
    id: 'bonus-project-feedback',
    code: 'PERK 05',
    title: 'Guided Project Feedback',
    subtitle: 'Structured review to strengthen your practical implementation',
    description:
      'Submit the practical workflow or AI Agent exercise you build using our templates to receive structured, rubric-based feedback highlighting strengths and next improvements.',
    deliverables: [
      'Clear submission checklist and evaluation criteria shared post-webinar',
      'Written actionable feedback on your submitted practical exercise within the cohort review window',
    ],
    formatLabel: 'Cohort Exercise Review',
    includedLabel: 'Included with ₹9 Registration',
    footnote:
      'Feedback covers one submitted webinar practice project per verified participant within the announced cohort submission window (webinar training only — does not include 1-on-1 personal coaching).',
    displayOrder: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Is the webinar really available for ₹9?',
    answer:
      'Yes. While the standard workshop registration value is ₹5,000, this promotional registration window allows you to attend the live weekend AI Masterclass and access the included digital learning resources for a one-time fee of ₹9 (inclusive of applicable taxes, with no recurring charges).',
  },
  {
    id: 'faq-2',
    question: 'Who can attend this AI Masterclass?',
    answer:
      'College students, working professionals across tech and non-tech roles, job seekers, freelancers, entrepreneurs, and business owners who want to understand and implement practical AI tools, AI Agents, and real-world automation.',
  },
  {
    id: 'faq-3',
    question: 'Do I need prior coding knowledge?',
    answer:
      'No coding background is required. We start from clear AI fundamentals and walk through practical prompting, Gemini/ChatGPT productivity workflows, and AI Agent automations that anyone can follow step by step.',
  },
  {
    id: 'faq-4',
    question: 'Is this suitable for complete beginners?',
    answer:
      'Yes. The curriculum is structured progressively—starting with AI Fundamentals in Module 1 and building up to your first AI Agent and Business Automation workflows—so beginners follow comfortably while experienced professionals pick up structured architecture patterns.',
  },
  {
    id: 'faq-5',
    question: 'Who will conduct the sessions?',
    answer:
      'Sessions are led by our panel of experienced industry trainers and technologists with backgrounds across Microsoft, McKinsey, EXL, FYND, Jio, Deloitte, Accenture, TCS, CNH, Yum! Brands, Solytics Partners, IIT Kharagpur, IIIT Bangalore, KIIT, and VIT Vellore.',
  },
  {
    id: 'faq-6',
    question: 'What will I learn during the webinar?',
    answer:
      'You will cover seven structured modules: AI Fundamentals, Generative AI & ChatGPT, Gemini & AI Productivity, Introduction to AI Agents, AI Workflow Automation, Business Automation, and Practical AI Applications.',
  },
  {
    id: 'faq-7',
    question: 'What free perks will I receive after joining?',
    answer:
      'Verified participants receive ₹10,000 worth of free learning perks included with their ₹9 seat: the AutoNeural Institute of Technology Certificate (upon meeting attendance requirements), 25 Ready-to-Use Automation Ideas, the AI Toolkit + Career Roadmap, Practical Project Templates, and Guided Project Feedback.',
  },
  {
    id: 'faq-8',
    question: 'Will I receive a certificate?',
    answer:
      'Yes. Participants who attend the live session and complete the stated attendance requirements receive a digital AutoNeural Institute of Technology completion certificate. Please note this is an institute completion certificate and does not represent government accreditation.',
  },
  {
    id: 'faq-9',
    question: 'How do I access the live classes?',
    answer:
      'When booking for ₹9, you select either the Saturday slot (3:00 PM IST onwards) OR the Sunday slot (3:00 PM IST onwards). Each ₹9 seat covers your chosen 1-day session. Immediately after payment verification, your booking screen and email/WhatsApp confirmation provide your session joining link.',
  },
  {
    id: 'faq-10',
    question: 'How do I receive payment confirmation?',
    answer:
      'Right after checkout completes and our server cryptographically verifies your Razorpay payment signature, you immediately receive an on-screen confirmation receipt with your unique Booking Code and Payment ID, alongside configured email/WhatsApp confirmation.',
  },
  {
    id: 'faq-11',
    question: 'What happens after I register?',
    answer:
      'Once your payment is confirmed, you unlock your instant confirmation receipt, weekend session joining instructions, community updates link, and access to the bonus resource kit as scheduled for your cohort.',
  },
];
