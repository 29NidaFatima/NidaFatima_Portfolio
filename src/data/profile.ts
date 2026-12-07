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
    'Full-stack developer building web apps, REST APIs, authentication systems and AI-powered features with JavaScript, TypeScript, React.js, Node.js and Laravel.',
  currently: 'Software Engineer at Enterprise Monkey',
} as const

export const heroStats = [
  { value: '55+', label: 'Admin modules built across two production platforms' },
  { value: '40%', label: 'Faster API responses after moving work to queues' },
  { value: '30%', label: 'Lower latency in live AI voice sessions' },
] as const

export const about = {
  paragraphs: [
    "I'm a full-stack software developer and a 2025 Computer Science graduate from Jamia Hamdard University.",
    'At Enterprise Monkey I build  production platforms: BioLabs, a STEM booking system for schools, and Attuniq, an AI voice-training app for healthcare teams. My work there covers RBAC admin panels, OTP authentication, calendar sync, background job queues, payments and WebSocket audio streaming.',
    'I focus on maintainable, scalable code, better application performance and complete end-to-end delivery.',
  ],
  interests: ['Backend engineering', 'Real-time applications', 'Automated testing', 'Cloud deployment', 'AI-powered applications'],
  enjoys: [
    { title: 'Workflow-heavy products', text: 'Booking, scheduling and approval flows.' },
    { title: 'Real-time features', text: 'WebSocket streaming and live sessions.' },
    { title: 'AI in real products', text: 'LLM features with structured, validated output.' },
  ],
  goal: 'Next: deeper backend and systems work: scalable APIs and data models, testing, cloud infrastructure and production-ready AI features.',
} as const

export type SkillGroup = {
  title: string
  description: string
  skills: string[]
}

/** Mirrors the "Technical Skills" section of the resume. */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    description: 'What I write day to day.',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'SQL'],
  },
  {
    title: 'Frontend',
    description: 'Responsive, component-driven interfaces.',
    skills: ['React.js', 'Next.js', 'React Native', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    title: 'Backend',
    description: 'APIs, auth and server-side workflows.',
    skills: ['Node.js', 'Express.js', 'Laravel', 'PHP', 'RESTful APIs', 'JWT Authentication', 'Laravel Sanctum'],
  },
  {
    title: 'Databases',
    description: 'Data models that stay consistent.',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Data Modeling', 'Schema Design', 'SQL Queries'],
  },
  {
    title: 'Testing & Quality',
    description: 'Catching problems before users do.',
    skills: ['Jest', 'Unit Testing', 'Integration Testing', 'API Testing', 'Debugging'],
  },
  {
    title: 'Cloud & DevOps',
    description: 'Shipping and running software.',
    skills: ['AWS', 'Docker', 'Git', 'GitHub', 'CI/CD', 'Linux'],
  },
  {
    title: 'AI & Integrations',
    description: 'LLM and real-time features in real products.',
    skills: ['OpenAI API', 'LLM Integration', 'RAG', 'Embeddings', 'Vector Search', 'ElevenLabs', 'WebSockets'],
  },
]

export type ExperienceProject = {
  name: string
  summary: string
  stack: string[]
  highlights: string[]
}

export type Experience = {
  company: string
  url?: string
  role: string
  period: string
  type: string
  current?: boolean
  summary?: string
  projects?: ExperienceProject[]
  highlights?: string[]
  stack?: string[]
}

/** Mirrors the "Professional Experience" section of the resume. */
export const experience: Experience[] = [
  {
    company: 'Enterprise Monkey',
    role: 'Software Engineer',
    period: 'Nov 2025 — Present',
    type: 'Remote',
    current: true,
    projects: [
      {
        name: 'BioLabs: School STEM Program Booking Platform',
        summary: 'Full-stack platform for end-to-end booking, scheduling and teacher workflows.',
        stack: ['React.js', 'Laravel', 'MySQL'],
        highlights: [
          'Built 30+ admin modules with role-based access control (RBAC), cutting administrative effort by 60%.',
          'Shipped 10+ core features (booking lifecycle, Email OTP auth, scheduling, audit logging, notifications), improving booking operations by 40%.',
          'Integrated Microsoft Graph API (Outlook Calendar sync) and Nager.Date API (Australian public holidays).',
          'Moved bulk CSV imports and notifications to queued background jobs, improving API response time by 40%.',
        ],
      },
      {
        name: 'Attuniq: AI-Powered Voice Training Platform',
        summary: 'AI healthcare training platform with real-time voice simulation and workforce training.',
        stack: ['React Native', 'Laravel', 'MySQL', 'Backpack'],
        highlights: [
          'Built 25+ admin modules on Laravel Sanctum REST APIs, cutting administrative effort by 45%.',
          'Integrated OpenAI API, ElevenLabs Conversational AI and Stripe payments.',
          'Implemented WebSocket audio streaming for live AI voice sessions, reducing response latency by 30%.',
          'Built React Native features (OTP, biometric login, AI voice sessions, push notifications, dashboards) and 20+ reusable components, improving onboarding by 50%.',
        ],
      },
    ],
  },
  {
    company: 'Ethics For Youth (EFY)',
    role: 'Full Stack Developer Intern',
    period: 'Jun 2025 — Nov 2025',
    type: 'Remote',
    stack: ['React.js', 'Framer Motion'],
    highlights: [
      'Developed and maintained a youth engagement web platform in React.js for monthly educational events.',
      'Built an animated, interactive event calendar with React.js and Framer Motion.',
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
  github?: string
  live?: string
}

/** The resume's selected project, followed by the two production platforms. */
export const projects: Project[] = [
  {
    name: 'AI-Powered Knowledge Assistant',
    kind: 'Personal project',
    description: 'A document-based Q&A app: upload knowledge sources and query them through a conversational interface.',
    problem: "Answers buried in long documents are slow to find, and LLM answers can't be trusted without sources.",
    contribution:
      'Built the RAG pipeline, LLM integration with server-validated structured output, and backend APIs for documents, retrieval and conversations.',
    features: [
      'Document chunking & embeddings',
      'Vector search, context-grounded answers',
      'Structured LLM output, validated server-side',
      'Source references & retrieval evaluation',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'LLM APIs', 'RAG'],
  },
  {
    name: 'BioLabs',
    kind: 'Production · Enterprise Monkey',
    description: 'School STEM program booking platform covering booking, scheduling and teacher workflows.',
    problem: 'STEM program bookings meant heavy manual admin across sessions, schools, holidays and calendars.',
    contribution: '30+ RBAC admin modules and 10+ core features (60% less admin effort), plus queued jobs for 40% faster APIs.',
    features: [
      'Booking lifecycle & Email OTP auth',
      'Outlook Calendar sync (Microsoft Graph)',
      'Audit logging & automated notifications',
      'Queued bulk CSV import',
    ],
    stack: ['React.js', 'Laravel', 'MySQL'],
  },
  {
    name: 'Attuniq',
    kind: 'Production · Enterprise Monkey',
    description: 'AI-powered voice training platform for healthcare teams with real-time voice simulation.',
    problem: 'Healthcare training needs realistic, repeatable practice conversations and tools to manage them.',
    contribution:
      '25+ admin modules on Sanctum REST APIs, WebSocket audio streaming (30% lower latency) and React Native features (50% better onboarding).',
    features: [
      'Live AI voice sessions over WebSockets',
      'OpenAI + ElevenLabs Conversational AI',
      'Stripe payments, OTP & biometric login',
      '20+ reusable React Native components',
    ],
    stack: ['React Native', 'Laravel', 'MySQL', 'Backpack'],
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
