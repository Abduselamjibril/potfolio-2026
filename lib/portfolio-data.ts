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
  category?: string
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
    description: 'Lead end-to-end development across production web and mobile projects, from requirements and architecture through implementation, deployment, and maintenance.',
    highlights: [
      'Guide developers through code reviews and implementation feedback; prepare API, architecture, deployment, and setup documentation.',
      'Manage Docker, Linux, and Nginx deployments, CI/CD, SSL/domains, production monitoring, logs, backups, and recovery.',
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
      'Designed REST APIs, authentication/RBAC, payment integrations, and webhooks; managed relational schemas and transaction workflows.',
      'Built background workers and scheduled jobs with Redis/BullMQ, plus real-time features using Socket.IO/WebSockets.',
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
      'Worked on Minber TV, Alfaruk, iNaya Records, and RMS during full-time employment.',
      'Applied database migrations, indexing, query optimization, caching, pagination, security checks, and Swagger API testing before QA.',
    ],
  },
  {
    id: 4,
    title: 'Remote Software Developer',
    company: 'Sky Link Technologies PLC',
    location: 'Remote',
    period: 'September 2024 - June 2025',
    description: 'Delivered remote software development work before transitioning into full-time permanent employment.',
    highlights: [
      'Built major backend, administrative, web, and Flutter components for Basirah.',
      'Integrated Google sign-in, Firebase Cloud Messaging, Chapa, Stripe, and audio/video media features.',
    ],
  },
  {
    id: 5,
    title: 'Software Engineering Intern',
    company: 'Sky Link Technologies PLC',
    location: 'Addis Ababa, Ethiopia',
    period: 'July - September 2023 & July - September 2024 (45 days each)',
    description: 'Completed two 45-day software engineering internships during university.',
    highlights: [
      'Developed secure PHP/MySQL authentication functionality and contributed to a WordPress LMS.',
      'Supported testing, bug reporting, QA, client training, and technical support.',
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'minber',
    category: 'Super App',
    title: 'Minber TV - Multi-Service Media Super App',
    description: 'Independently developed the backend for a media and community platform covering media services, event ticketing, donations, advertising, quizzes, and Islamic finance tools.',
    tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Redis', 'Docker'],
    image: '/projects/minber-tv.webp',
    role: 'Backend Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Built ticket generation and QR redemption, permissions, notifications, administrative operations, and reporting.',
    ],
    metrics: ['10K+ downloads'],
    link: 'https://play.google.com/store/apps/details?id=com.minbertv.minber',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'alfaruk',
    category: 'Video Streaming',
    title: 'Alfaruk App - Streaming & Media Platform',
    description: 'Independently developed the backend API and admin web app for movies, series, documentaries, news, and Quran content.',
    tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'React', 'Docker'],
    image: '/projects/alfaruk.webp',
    role: 'Backend & Admin Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Implemented media uploads, resumable upload support, playback history, user management, notifications, promotions, analytics, and reports.',
    ],
    metrics: ['10K+ downloads', '5.0 rating · 144 reviews'],
    link: 'https://play.google.com/store/apps/details?id=com.alfaruk.app',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'basirah',
    category: 'E-Learning',
    title: 'Basirah - Islamic Learning & Media Platform',
    description: 'Built major backend, admin, and Flutter features for audio/video content, learning progress sync, discovery, and user management.',
    tags: ['Laravel', 'PHP', 'React', 'Flutter', 'Firebase', 'Chapa', 'Stripe'],
    image: '/projects/basirah-tv.webp',
    role: 'Full-Stack & Flutter Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Integrated Google sign-in, Firebase Cloud Messaging, Chapa, and Stripe.',
    ],
    metrics: ['5K+ downloads'],
    link: 'https://play.google.com/store/apps/details?id=com.basirahtv.app',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'inaya',
    title: 'iNaya Records - Audio Streaming Platform',
    description: 'Independently developed the backend API and admin web app for an Islamic audio streaming platform: Menzuma, Neshida, Madih, and Hadra from Ethiopia’s spiritual artists.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Chapa', 'Flutter'],
    image: '/projects/inaya-records.webp',
    category: 'Audio Streaming',
    role: 'Backend & Admin Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Implemented artist & album catalog, audio streaming delivery, playlists, subscriptions, entitlements, Chapa payments, and S3-compatible media storage.',
      'Contributed to the Flutter app.',
    ],
    metrics: ['5K+ downloads'],
    link: 'https://play.google.com/store/apps/details?id=com.inayarecords.song',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'rms',
    category: 'Web Platform',
    title: 'RMS - Real Estate Management System',
    description: 'Developed Sky Link’s property, customer, lead, brokerage, bookings, sales, and financial workflows.',
    tags: ['NestJS', 'Angular', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Socket.IO', 'Docker'],
    image: '/projects/rms.webp',
    role: 'Full-Stack Developer',
    context: 'Sky Link Technologies PLC',
    highlights: [
      'Implemented reporting, notifications, role-based permissions, and approval workflows.',
    ],
  },
  {
    id: 'bms',
    category: 'Web Platform',
    title: 'BMS - Building Management System',
    description: 'Independently designed and developed the updated BMS backend and React admin app, including modular services, authentication, and background processing.',
    tags: ['NestJS', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    image: '/projects/bms.webp',
    role: 'Independent Product Developer',
    context: 'Developed in personal time & sold to Sky Link Technologies PLC',
    highlights: [
      'Developed in personal time and sold to Sky Link Technologies PLC.',
    ],
  },
  {
    id: 'cafe',
    category: 'POS System',
    title: 'Cafe Management System',
    description: 'Full-stack cafe operations system developed for a private client.',
    tags: ['Laravel', 'PHP', 'React', 'MySQL', 'Node.js'],
    image: '/projects/cafe-arigato.webp',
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
    category: 'Mobile App',
    title: 'HOBBE Event Management System',
    description: 'Flutter event management and ticketing project with event, communication, and live-streaming features.',
    tags: ['Flutter', 'Supabase', 'Socket.IO', 'Firebase', 'WebRTC'],
    image: '/projects/hobee.webp',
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
    category: 'HealthTech · ML',
    title: 'Diabetic Aid - Graduation Capstone',
    description: 'Academic project exploring Type 2 diabetes management with a Flutter app and a Python machine-learning risk prediction model.',
    tags: ['Flutter', 'Python', 'Scikit-learn', 'Node.js', 'Socket.IO'],
    image: '/projects/diabetic-aid.webp',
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
  'Development Practices': ['Agile', 'Scrum', 'Code Review', 'API Documentation', 'Technical Documentation'],
}

export const allSkills = [
  'NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Laravel', 'React',
  'Flutter', 'Docker', 'Redis', 'Angular', 'ASP.NET Core', 'BullMQ',
]

export const education = {
  school: 'Adama Science and Technology University',
  degree: 'Bachelor of Science in Software Engineering',
  location: 'Adama, Ethiopia',
  graduation: 'June 19, 2025',
}
