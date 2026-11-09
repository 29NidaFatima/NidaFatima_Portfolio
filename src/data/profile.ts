/**
 * Single source of truth for all portfolio content.
 * Everything here is taken from Nida Fatima's resume — edit this file to update the site.
 */

export const profile = {
  name: 'Nida Fatima',
  firstName: 'Nida',
  role: 'Full-Stack Software Developer',
  roles: ['Software Developer', 'Full-Stack Developer', 'React & Node.js Developer'],
  location: 'India · Working remotely',
  email: '2529nida17@gmail.com',
  phone: '+91 9026211687',
  resumeUrl: '/Nida_Fatima_Resume.pdf',
  resumeFileName: 'Nida_Fatima_Resume.pdf',
  socials: {
    github: 'https://github.com/29NidaFatima',
    linkedin: 'https://www.linkedin.com/in/nidafatima29',
    x: 'https://x.com/NidaFatimaaaa',
  },
  tagline: 'I build web applications that hold up in production.',
  intro:
    'Full-stack developer working across React, Node.js, TypeScript and Laravel. I build web apps, secure REST APIs and real-time features, from admin dashboards and booking workflows to live AI voice sessions.',
  currently: 'Software Engineer at Enterprise Monkey',
} as const

export const heroStats = [
  { value: '55+', label: 'Admin modules built across two production platforms' },
  { value: '40%', label: 'Faster API responses after moving work to queues' },
  { value: '30%', label: 'Lower latency in live AI voice sessions' },
] as const

export const about = {
  paragraphs: [
    "I'm a full-stack software developer who graduated in Computer Science from Jamia Hamdard University in 2025. I started out on the frontend, building React interfaces for a youth non-profit, and since then my work has moved steadily further back into the stack.",
    'At Enterprise Monkey I work on two production platforms. One is a STEM booking system that schools use to schedule programs. The other is an AI voice-training app for healthcare teams. That has meant building role-based admin panels, OTP authentication, calendar sync, background job queues, payment flows and WebSocket audio streaming, along with the React Native screens that sit on top of them.',
    'I care about code that the next person can read, components that get reused instead of rewritten, and workflows that behave the same way on the hundredth run as on the first.',
  ],
  interests: [
    'Backend engineering',
    'Database optimisation',
    'Automated testing',
    'Cloud deployment',
    'AI-powered applications',
  ],
  enjoys: [
    {
      title: 'Workflow-heavy products',
      text: 'Booking lifecycles, scheduling, approvals: systems where the edge cases are the real work.',
    },
    {
      title: 'Real-time features',
      text: 'WebSocket streaming, live sessions and notifications that need to feel instant.',
    },
    {
      title: 'AI in real products',
      text: 'LLM integrations with structured outputs, retrieval and validation, not just a chat box.',
    },
  ],
  goal: 'Next, I want to go deeper into backend and systems work: designing APIs and data models that scale, getting serious about testing and cloud infrastructure, and building AI features that are dependable enough to ship.',
} as const

export type SkillGroup = {
  title: string
  icon: 'frontend' | 'backend' | 'database' | 'languages' | 'tools' | 'ai'
  description: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Development',
    icon: 'frontend',
    description: 'Responsive, component-driven interfaces.',
    skills: [
      'React.js',
      'Next.js',
      'React Native',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Vite',
      'React Router',
      'Framer Motion',
      'State Management',
      'Responsive Design',
    ],
  },
  {
    title: 'Backend Development',
    icon: 'backend',
    description: 'APIs, auth and server-side workflows.',
    skills: [
      'Node.js',
      'Express.js',
      'Laravel',
      'Payload CMS',
      'RESTful API Design',
      'JWT Authentication',
      'Laravel Sanctum',
      'Role-Based Access Control',
      'Middleware',
      'WebSockets',
      'Stripe Payments',
      'Queued Background Jobs',
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    description: 'Modelling data that stays consistent.',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Drizzle ORM', 'Data Modeling', 'Schema Design', 'SQL Queries'],
  },
  {
    title: 'Programming Languages',
    icon: 'languages',
    description: 'What I write day to day.',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'PHP', 'Java', 'SQL'],
  },
  {
    title: 'Tools & Technologies',
    icon: 'tools',
    description: 'Shipping, testing and running software.',
    skills: [
      'Git',
      'GitHub',
      'npm Workspaces (Monorepo)',
      'ESLint',
      'Docker',
      'AWS',
      'CI/CD',
      'GitHub Actions',
      'Linux',
      'Jest',
      'Unit & Integration Testing',
      'API Testing',
    ],
  },
  {
    title: 'AI Application Development',
    icon: 'ai',
    description: 'LLM features built into real products.',
    skills: [
      'LLM API Integration',
      'OpenAI API',
      'ElevenLabs Conversational AI',
      'Structured Outputs',
      'Prompt Engineering',
      'RAG',
      'Embeddings',
      'Vector Search',
    ],
  },
]

/** Compact list used in the hero marquee */
export const coreStack = [
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'Laravel',
  'PHP',
  'React Native',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'REST APIs',
  'Docker',
  'Git & GitHub',
]

export type ExperienceProject = {
  name: string
  summary: string
  stack: string[]
  highlights: string[]
}

export type LifecycleStep = { step: string; text: string }

export type Experience = {
  company: string
  url?: string
  lifecycle?: LifecycleStep[]
  role: string
  period: string
  type: string
  current?: boolean
  summary?: string
  projects?: ExperienceProject[]
  highlights?: string[]
  stack?: string[]
}

export const experience: Experience[] = [
  {
    company: 'Jawily Education',
    url: 'https://jawily-v2.vercel.app/',
    role: 'Project Tech Lead & Full-Stack Software Developer',
    period: 'Ongoing',
    type: 'Part-time',
    current: true,
    summary:
      'I lead the technical side of Jawily, a free study-abroad platform that helps international students compare universities, courses, scholarships and admission requirements. I own the project end to end, from planning and architecture to development, testing and release.',
    lifecycle: [
      {
        step: 'Plan',
        text: 'Turn product goals into a scoped roadmap, then break it into features, milestones and priorities.',
      },
      {
        step: 'Build',
        text: 'Design the monorepo architecture and build across the Next.js web app, Express API and React admin panel.',
      },
      {
        step: 'Test',
        text: 'Verify each feature before release, catch regressions and fix bugs across devices.',
      },
      {
        step: 'Ship',
        text: 'Release features to the live platform, then iterate based on how students use it.',
      },
    ],
    highlights: [
      'Lead project planning: define scope, plan feature roadmaps and prioritise work across the platform.',
      'Architected an npm Workspaces monorepo with three apps: a Next.js + Payload CMS student-facing site, a Node.js/Express REST API, and a React + Vite admin panel.',
      'Modelled the PostgreSQL database with Drizzle ORM and migrations, with bcrypt-hashed authentication and Stripe payments on the API.',
      'Built university search with filters for country, course, level, budget and IELTS score, plus side-by-side university comparison.',
      'Developed scholarship discovery (university, merit, government and external), a student dashboard for applications, documents, visa guidance and tasks, and GPA, IELTS, cost-of-living and loan calculators.',
      'Own testing and code quality (TypeScript, ESLint) before every release.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Payload CMS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Drizzle ORM',
      'Stripe',
      'Vite',
      'React Router',
      'npm Workspaces',
    ],
  },
  {
    company: 'Enterprise Monkey',
    role: 'Software Engineer',
    period: 'Nov 2025 — Present',
    type: 'Remote',
    current: true,
    projects: [
      {
        name: 'BioLabs: School STEM Program Booking Platform',
        summary:
          'A full-stack platform that runs booking, scheduling and teacher workflows for school STEM programs end to end.',
        stack: ['Laravel', 'PHP', 'MySQL', 'Backpack for Laravel', 'Blade'],
        highlights: [
          'Built 30+ admin modules (bookings, sessions, programs, schools, users, roles, system configuration) with role-based access control, reducing administrative effort by 60%.',
          'Implemented 10+ core features including booking lifecycle management, Email OTP authentication, session scheduling, audit logging and automated notifications, improving booking operations by 40%.',
          'Integrated Microsoft Graph API (Outlook Calendar sync) and Nager.Date API (Australian public holidays) into the scheduling workflow.',
          'Moved bulk CSV import and notifications to queued background jobs, improving API response time by 40%.',
        ],
      },
      {
        name: 'Attuniq: AI-Powered Voice Training Platform',
        summary:
          'An AI-powered healthcare training platform for real-time voice simulation and workforce training.',
        stack: ['React Native', 'Laravel', 'PHP', 'MySQL', 'Backpack for Laravel'],
        highlights: [
          'Built 25+ admin modules for scenarios, personas, surveys and program management, backed by Laravel Sanctum REST APIs, reducing administrative effort by 45%.',
          'Integrated OpenAI API, ElevenLabs Conversational AI and Stripe payments into the platform.',
          'Implemented WebSocket audio streaming for live AI voice sessions, reducing session response latency by 30%.',
          'Developed React Native features including OTP authentication, biometric login, AI voice sessions, push notifications, performance dashboards and 20+ reusable components, improving onboarding by 50%.',
        ],
      },
    ],
  },
  {
    company: 'Ethics For Youth (EFY)',
    role: 'Full Stack Developer Intern',
    period: 'Jun 2025 — Nov 2025',
    type: 'Remote',
    summary: "Worked on EFY's youth engagement web platform for monthly educational events.",
    stack: ['React.js', 'Framer Motion'],
    highlights: [
      "Developed and maintained EFY's youth engagement web platform using React.js, improving accessibility and reach of monthly educational events.",
      'Built an animated, interactive event calendar with React.js and Framer Motion for displaying and updating upcoming events.',
      'Supported web operations for donation drives and workshops, contributing to a 35% increase in attendee registration and engagement.',
    ],
  },
]

export type Project = {
  name: string
  kind: string
  description: string
  problem: string
  contribution: string
  features: string[]
  stack: string[]
  visual: 'calendar' | 'voice' | 'tenants' | 'rag' | 'study'
  github?: string
  live?: string
}

export const projects: Project[] = [
  {
    name: 'Jawily',
    kind: 'Live · Part-time · Tech Lead',
    description:
      'A free study-abroad platform: students compare universities, courses, scholarships and admission requirements, with guidance tailored to their goals.',
    problem:
      'Planning to study abroad means piecing together scattered information on universities, scholarships, entry requirements, costs and visas across many countries.',
    contribution:
      'Leading the project as tech lead and full-stack developer: planning the roadmap, designing the architecture, building features, testing releases and deploying to production.',
    features: [
      'University search by country, course, level, budget & IELTS',
      'Side-by-side university comparison',
      'Scholarship discovery by category',
      'Student dashboard: applications, documents, visa, tasks',
      'GPA, IELTS, cost-of-living & loan calculators',
      'Guided 5-step journey from shortlist to visa',
    ],
    stack: ['Next.js', 'TypeScript', 'Payload CMS', 'Node.js', 'Express.js', 'PostgreSQL', 'Drizzle ORM', 'Stripe'],
    visual: 'study',
    live: 'https://jawily-v2.vercel.app/',
  },
  {
    name: 'BioLabs',
    kind: 'Production · Enterprise Monkey',
    description: 'A school STEM program booking platform covering booking, scheduling and teacher workflows end to end.',
    problem:
      'Running STEM program bookings for schools involves a lot of manual admin: sessions, programs, schools, roles, holidays and calendar coordination.',
    contribution:
      'Built 30+ RBAC-protected admin modules and 10+ core features, which cut administrative effort by 60%. Moved heavy work to queues for 40% faster API responses.',
    features: [
      'Booking lifecycle management',
      'Email OTP authentication',
      'Outlook Calendar sync (Microsoft Graph)',
      'Australian public holidays (Nager.Date)',
      'Audit logging & automated notifications',
      'Queued bulk CSV import',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Backpack', 'Blade'],
    visual: 'calendar',
  },
  {
    name: 'Attuniq',
    kind: 'Production · Enterprise Monkey',
    description: 'An AI-powered voice training platform for healthcare teams, with real-time voice simulation sessions.',
    problem:
      'Healthcare workforce training needs realistic, repeatable practice conversations, plus the tools to manage scenarios, personas and programs.',
    contribution:
      'Built 25+ admin modules on Sanctum REST APIs, WebSocket audio streaming (30% lower latency), and React Native features that improved onboarding by 50%.',
    features: [
      'Live AI voice sessions over WebSockets',
      'OpenAI + ElevenLabs Conversational AI',
      'Stripe payments',
      'OTP & biometric login',
      'Push notifications & performance dashboards',
      '20+ reusable React Native components',
    ],
    stack: ['React Native', 'Laravel', 'PHP', 'MySQL', 'OpenAI', 'Stripe'],
    visual: 'voice',
  },
  {
    name: 'Multi-Tenant SaaS Platform',
    kind: 'Personal project',
    description:
      'A multi-tenant management platform with isolated customer workspaces, central administration and organisation-scoped data access.',
    problem:
      'SaaS products serving many organisations need strict data isolation per tenant without giving up a single, central place to administer everything.',
    contribution:
      'Designed the multi-tenant architecture, REST APIs and PostgreSQL data model, and set up Docker and GitHub Actions build and deployment.',
    features: [
      'Isolated tenant workspaces',
      'Authentication & role-based authorisation',
      'Constraints, indexing & transactions',
      'Request validation & centralised errors',
      'Structured logging & automated tests',
      'Dockerised CI/CD with GitHub Actions',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    visual: 'tenants',
  },
  {
    name: 'AI Knowledge Assistant',
    kind: 'Personal project',
    description:
      'A document-based Q&A app: upload knowledge sources and ask questions through a conversational interface.',
    problem:
      "Answers buried across long documents are slow to find, and LLM answers can't be trusted unless they point back to the source text.",
    contribution:
      'Built the RAG pipeline (chunking, embeddings, vector search), the LLM integration with validated structured output, and the backend APIs.',
    features: [
      'Document chunking & embeddings',
      'Vector search retrieval',
      'Context-grounded answers',
      'Structured LLM outputs, validated server-side',
      'Source references for every answer',
      'Retrieval evaluation',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'LLM APIs', 'RAG'],
    visual: 'rag',
  },
]

export const education = {
  degree: 'Bachelor of Technology in Computer Science',
  institution: 'Jamia Hamdard University',
  graduated: 'June 2025',
  grade: 'CGPA 8.2 / 10',
  coursework: ['Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks'],
}

export const certifications = [
  {
    name: 'Full Stack Development Program',
    url: 'https://www.skillected.com/share-certificate?serialno=QJCC4BH3',
  },
  {
    name: 'NPTEL Java',
    url: 'https://drive.google.com/file/d/1WAAL2DmyNeBColJ3zQcLvZFrXz-n-wKK/view?usp=drivesdk',
  },
  {
    name: 'Node.js & MongoDB',
    url: 'https://drive.google.com/file/d/1_dNPq2tiwyOkmxxa4jCbNIO2Hu7evUkr/view?usp=sharing',
  },
]

export const hackathons = [
  {
    name: 'HackJMI',
    url: 'https://certificate.givemycertificate.com/c/74ba64f5-861b-403d-a818-2351efd49fef',
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const
