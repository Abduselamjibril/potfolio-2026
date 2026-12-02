export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  image?: string
  role: string
  context: string
  highlights: string[]
  metrics?: string[]
  link?: string
  linkLabel?: string
  status?: string
  statusTone?: 'amber' | 'muted'
  type?: 'featured' | 'additional'
}

export interface Experience {
  id: number
  title: string
  company: string
  location: string
  period: string
  description: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    id: 1,
    title: 'Senior Software Developer',
    company: 'Sky Link Technologies PLC',
    location: 'Addis Ababa, Ethiopia',
    period: 'June 2026 - Present',
    description: 'Lead backend-focused and full-stack delivery for production web and mobile products, from requirements and architecture through deployment and maintenance.',
    highlights: [
      'Provide technical guidance and code reviews for teams typically comprising 2-3 developers.',
      'Work across API design, integrations, database and background processing, production infrastructure, security, monitoring, and technical documentation.',
    ],
  },
  {
    id: 2,
    title: 'Software Developer',
    company: 'Sky Link Technologies PLC',
    location: 'Addis Ababa, Ethiopia',
    period: 'February 2026 - May 2026',
    description: 'Delivered backend functionality and full-stack features for production media, business, and administrative applications.',
    highlights: [
      'Implemented REST APIs, authentication, role-based access, payment integrations, webhooks, relational data models, and transaction workflows.',
      'Built background jobs and real-time features; supported Docker, Linux, Nginx, and CI/CD deployments.',
    ],
  },
  {
    id: 3,
    title: 'Junior Software Developer',
    company: 'Sky Link Technologies PLC',
    location: 'Addis Ababa, Ethiopia',
    period: 'June 2025 - January 2026',
    description: 'Developed and maintained application features across backend services and administrative platforms.',
    highlights: [
      'Worked on Minber TV, Alfaruq, iNaya Records, and RMS during full-time employment.',
      'Applied database migrations, indexing, query optimization, caching, pagination, and pre-QA security checks.',
    ],
  },
  {
    id: 4,
    title: 'Remote Software Developer',
    company: 'Sky Link Technologies PLC',
    location: 'Remote',
    period: 'September 2024 - June 2025',
    description: 'Delivered remote software development work before moving into the full-time on-site role.',
    highlights: [
      'Developed major backend, administrative, web, and Flutter components for Basirah.',
      'Integrated payment services, Google sign-in, Firebase Cloud Messaging, and media features.',
    ],
  },
  {
    id: 5,
    title: 'Software Engineering Intern',
    company: 'Sky Link Technologies PLC',
    location: 'Addis Ababa, Ethiopia',
    period: 'July-September 2023 and July-September 2024 (45 days each)',
    description: 'Completed two 45-day software engineering internships during university.',
    highlights: [
      'Built secure PHP/MySQL authentication functionality and contributed to a WordPress LMS.',
      'Supported testing, bug reporting, client training, and technical support.',
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'minber',
    title: 'Minber TV - Multi-Service Media Super App',
    description: 'Backend for a multi-service media and community platform spanning streaming, events, donations, advertising, quizzes, and Islamic finance tools.',
    tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Redis', 'Docker'],
    image: '/minber-tv.jpg',
    role: 'Backend Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Built ticket generation and QR-based redemption workflows.',
      'Implemented permissions, notifications, administrative operations, and reporting.',
    ],
    metrics: ['10K+ Google Play downloads'],
    link: 'https://play.google.com/store/apps/details?id=com.minbertv.minber',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'alfaruq',
    title: 'Alfaruq - Streaming & Media Platform',
    description: 'Backend API and administrative web application for movies, series, documentaries, news, and Quran content.',
    tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'React', 'Docker'],
    image: '/alfaruk.jpg',
    role: 'Backend & Admin Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Implemented content management, media and resumable uploads, playback history, and user management.',
      'Built notifications, promotions, analytics, and reporting features.',
    ],
    metrics: ['10K+ downloads', '5.0 rating · 144 reviews'],
    link: 'https://play.google.com/store/apps/details?id=com.alfaruk.app',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'basirah',
    title: 'Basirah - Islamic Learning & Media Platform',
    description: 'Backend, administrative, web, and Flutter development for an Islamic learning and media platform.',
    tags: ['Laravel', 'PHP', 'React', 'Flutter', 'Firebase', 'Chapa', 'Stripe'],
    image: '/basirah tv.png',
    role: 'Full-Stack & Flutter Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Implemented audio and video content, learning progress synchronization, content discovery, and user management.',
      'Integrated Google sign-in, Firebase Cloud Messaging, Chapa, and Stripe.',
    ],
    metrics: ['5K+ downloads'],
    link: 'https://play.google.com/store/apps/details?id=com.basirahtv.app',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'inaya',
    title: 'iNaya Records - Digital Records & Media Platform',
    description: 'Backend and administrative platform for digital records, subscriptions, and media, with additional Flutter contributions.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Chapa'],
    image: '/inaya-records.jpg',
    role: 'Backend & Admin Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Implemented authentication, Google sign-in, subscriptions, entitlements, payments, and media storage.',
      'Integrated Chapa and S3-compatible object storage.',
    ],
    metrics: ['5K+ downloads'],
    link: 'https://play.google.com/store/apps/details?id=com.inayarecords.song',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'rms',
    title: 'RMS - Real Estate Management System',
    description: 'Property and real estate operations system covering inventory, customers, leads, brokerage, bookings, sales, and finances.',
    tags: ['NestJS', 'Angular', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Socket.IO', 'Docker'],
    image: '/rms.png',
    role: 'Full-Stack Developer',
    context: 'Sky Link Technologies PLC project',
    highlights: [
      'Implemented reporting, notifications, role-based permissions, and approval workflows.',
      'Built backend services and the administrative frontend.',
    ],
  },
  {
    id: 'bms',
    title: 'BMS - Building Management System',
    description: 'Building management product independently developed, then sold to Sky Link Technologies PLC.',
    tags: ['NestJS', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    image: '/bms.png',
    role: 'Independent Product Developer',
    context: 'Independently developed and sold to Sky Link Technologies PLC',
    highlights: [
      'Designed and developed the backend API and React administrative frontend.',
      'Implemented the system architecture and core building management functionality.',
    ],
  },
  {
    id: 'cafe',
    title: 'Cafe Management System',
    description: 'Full-stack cafe operations system developed for a private client.',
    tags: ['Laravel', 'PHP', 'React', 'MySQL', 'Node.js'],
    image: '/cafe-arigato.png',
    role: 'Independent Full-Stack Developer',
    context: 'Private client',
    highlights: [
      'Implemented ordering, waiter operations, inventory, user administration, reporting, and system settings.',
      'Built a local printing service for receipt and kitchen printers.',
    ],
    metrics: ['Tens of thousands of transactions handled'],
  },
  {
    id: 'hobbe',
    title: 'HOBBE Event Management System',
    description: 'Flutter event management and ticketing project with event, communication, and live-streaming features.',
    tags: ['Flutter', 'Supabase', 'Socket.IO', 'Firebase', 'WebRTC'],
    image: '/hobee.jpeg',
    role: 'Flutter Developer',
    context: 'Additional project',
    highlights: [
      'Worked on event and ticketing workflows, real-time communication, and streaming features.',
      'Project is currently on hold.',
    ],
    status: 'On hold',
    statusTone: 'amber',
    type: 'additional',
  },
  {
    id: 'diabetic',
    title: 'Diabetic Aid - Graduation Capstone',
    description: 'Academic project exploring Type 2 diabetes management with a Flutter app and a Python machine-learning risk prediction model.',
    tags: ['Flutter', 'Python', 'Scikit-learn', 'Node.js', 'Socket.IO'],
    image: '/diabatic aid.jpg',
    role: 'Full-Stack & ML Developer',
    context: 'University graduation capstone',
    highlights: [
      'Implemented vitals tracking and doctor-patient chat.',
      'Integrated a Python machine-learning model for risk prediction.',
    ],
    status: 'Academic project',
    statusTone: 'muted',
    type: 'additional',
  },
]

export const skillCategories = {
  Languages: ['TypeScript', 'JavaScript', 'PHP', 'Dart', 'Python', 'C#', 'SQL'],
  'Backend & APIs': ['NestJS', 'Node.js', 'Laravel', 'ASP.NET Core', 'REST APIs', 'GraphQL'],
  Frontend: ['React', 'Next.js', 'Angular', 'Redux', 'Material UI', 'Tailwind CSS'],
  'Mobile Development': ['Flutter', 'BLoC', 'Provider'],
  'Databases & Caching': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'Supabase'],
  'Architecture & Processing': ['Modular monolith', 'Microservices', 'Layered architecture', 'BullMQ', 'Background workers', 'Scheduled jobs'],
  'DevOps & Infrastructure': ['Docker', 'Docker Compose', 'Linux', 'Nginx', 'GitHub Actions', 'GitLab CI/CD', 'VPS deployment'],
  'Integrations & Real-Time Systems': ['Chapa', 'Stripe', 'Socket.IO', 'WebRTC', 'Firebase Cloud Messaging'],
  'Cloud & Media Services': ['Cloudflare R2', 'Cloudflare DNS and Security', 'Bunny.net', 'Cloudinary'],
  'Development Practices': ['Agile', 'Scrum', 'Code review', 'API documentation', 'Technical documentation'],
}

export const allSkills = [
  'NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Laravel', 'React',
  'Flutter', 'Docker', 'Redis', 'Angular', 'ASP.NET Core', 'BullMQ',
]

export const education = {
  school: 'Adama Science and Technology University',
  degree: 'BSc in Software Engineering',
  location: 'Adama, Ethiopia',
  graduation: 'June 2025',
}
