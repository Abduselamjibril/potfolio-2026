/* Content mirrors public/Abduselam_Ahmed_CV.pdf, so the web resume and the PDF stay in sync. */

export const resume = {
  name: 'Abduselam Jibril Ahmed',
  headline: 'Backend-Focused Software Engineer',
  subline: 'Full-Stack & Flutter Developer',
  location: 'Addis Ababa, Ethiopia',
  phone: '+251 946 693 599',
  phoneHref: 'tel:+251946693599',
  email: 'Abduselamjibril78@gmail.com',
  linkedin: { label: 'linkedin.com/in/abduselam-jibril-641698371', href: 'https://linkedin.com/in/abduselam-jibril-641698371' },
  github: { label: 'github.com/Abduselamjibril', href: 'https://github.com/Abduselamjibril' },

  profile: [
    'Backend-focused Software Engineer with 3+ years of experience building, deploying, and maintaining production web and mobile applications. Experienced in backend architecture, REST APIs, relational databases, payment integrations, administrative platforms, and media systems. Skilled in NestJS, Node.js, Laravel, TypeScript, PostgreSQL, React, and Flutter.',
    'Experienced in delivering backend systems from requirements gathering and technology evaluation through architecture, implementation, deployment, and production maintenance. Strong background in Docker-based deployments, Linux server administration, CI/CD, application security, performance optimization, and technical leadership. Contributed to consumer applications reaching 10K+ downloads.',
  ],

  highlights: [
    { value: '3+', label: 'Years in production' },
    { value: '7', label: 'Projects delivered' },
    { value: '10K+', label: 'Downloads, top apps' },
    { value: '5.0★', label: 'Alfaruq rating' },
  ],

  company: {
    name: 'Sky Link Technologies PLC',
    location: 'Addis Ababa, Ethiopia',
    period: 'July 2023 – Present',
  },

  /** newest first */
  roles: [
    { title: 'Senior Software Developer', period: 'June 2026 – Present', current: true },
    { title: 'Software Developer', period: 'February 2026 – May 2026' },
    { title: 'Junior Software Developer', period: 'June 2025 – January 2026' },
    { title: 'Remote Software Developer', period: 'September 2024 – June 2025' },
    { title: 'Software Engineering Intern', period: 'July – September 2023 & July – September 2024', note: '45 days each' },
  ],

  contributions: [
    'Progressed through two internships, remote development, permanent employment, and successive promotions.',
    'Contributed to Basirah during the remote period; worked on Minber, Alfaruq, iNaya Records, and RMS during full-time employment.',
    'Led end-to-end development across production projects, from requirements and architecture through implementation, deployment, and maintenance.',
    'Designed APIs, authentication/RBAC, payment integrations and webhooks; managed relational schemas, migrations, indexing, query optimization, and transactions.',
    'Built background workers and scheduled jobs with Redis/BullMQ; implemented real-time features with Socket.IO/WebSockets and performance techniques including caching and pagination.',
    'Managed Docker/Linux/Nginx deployments, CI/CD, SSL/domains, production monitoring, logs, backups, and recovery; conducted security checks and Swagger API testing before QA.',
    'Guided developers through reviews and implementation feedback; prepared API, architecture, deployment, and setup documentation.',
  ],

  internship: [
    'Developed secure PHP/MySQL authentication, contributed to a WordPress LMS, and supported testing, bug reporting, QA, client training, and technical support.',
  ],

  education: {
    degree: 'Bachelor of Science in Software Engineering',
    school: 'Adama Science and Technology University',
    location: 'Adama, Ethiopia',
    date: 'Graduated June 19, 2025',
  },

  projects: [
    {
      name: 'Minber TV',
      kind: 'Multi-Service Media Super App',
      role: 'Backend Developer',
      stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Redis', 'Docker'],
      points: [
        'Independently developed the backend for a media and community platform covering media services, event ticketing, donations, advertising, quizzes, and Islamic finance tools.',
        'Built ticket generation and QR redemption, permissions, notifications, administrative operations, and reporting.',
      ],
      reach: ['10K+ downloads'],
    },
    {
      name: 'Alfaruq App',
      kind: 'Streaming & Media Platform',
      role: 'Backend & Admin Developer',
      stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'React', 'Docker'],
      points: [
        'Independently developed the backend API and admin web app for movies, series, documentaries, news, and Quran content.',
        'Implemented media uploads, resumable upload support, playback history, user management, notifications, promotions, analytics, and reports.',
      ],
      reach: ['10K+ downloads', '5.0 rating · 144 reviews'],
    },
    {
      name: 'Basirah',
      kind: 'Islamic Learning & Media Platform',
      role: 'Full-Stack & Flutter Developer',
      stack: ['Laravel', 'PHP', 'React', 'Flutter', 'Firebase', 'Chapa', 'Stripe'],
      points: [
        'Built major backend, admin, and Flutter features for audio/video content, learning progress sync, discovery, and user management.',
        'Integrated Google sign-in, Firebase Cloud Messaging, Chapa, and Stripe.',
      ],
      reach: ['5K+ downloads'],
    },
    {
      name: 'iNaya Records',
      kind: 'Digital Records & Media Platform',
      role: 'Backend & Admin Developer',
      stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Chapa'],
      points: [
        'Independently developed the backend and admin platform for catalog, authentication, subscriptions, entitlements, payments, and S3-compatible media storage.',
        'Contributed to the Flutter app.',
      ],
      reach: ['5K+ downloads'],
    },
    {
      name: 'RMS',
      kind: 'Real Estate Management System',
      role: 'Full-Stack Developer',
      stack: ['NestJS', 'Angular', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Socket.IO', 'Docker'],
      points: [
        'Developed Sky Link’s property, customer, lead, brokerage, bookings, sales, and financial workflows.',
        'Implemented reporting, notifications, role-based permissions, and approval workflows.',
      ],
      reach: [] as string[],
    },
  ],

  independent: [
    {
      name: 'BMS',
      kind: 'Building Management System',
      role: 'Independent Product Developer',
      stack: ['NestJS', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
      points: [
        'Independently designed and developed the updated BMS backend and React admin app, including modular services, authentication, and background processing.',
        'Developed in personal time and sold to Sky Link Technologies PLC.',
      ],
      reach: ['Sold to Sky Link'],
    },
    {
      name: 'Cafe Management System',
      kind: 'Private Client',
      role: 'Full-Stack Developer',
      stack: ['Laravel', 'PHP', 'React', 'MySQL', 'Node.js'],
      points: [
        'Developed ordering, waiter operations, inventory, administration, and reporting for a private client; the live system has handled tens of thousands of transactions.',
        'Built a local printing service for receipt and kitchen printers.',
      ],
      reach: ['Tens of thousands of transactions'],
    },
  ],

  skills: [
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'PHP', 'Dart', 'Python', 'C#', 'SQL'] },
    { label: 'Backend & APIs', items: ['NestJS', 'Node.js', 'Laravel', 'ASP.NET Core', 'REST APIs', 'GraphQL'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'Angular', 'Redux', 'Material UI', 'Tailwind CSS'] },
    { label: 'Mobile Development', items: ['Flutter', 'BLoC', 'Provider'] },
    { label: 'Databases & Caching', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'Supabase'] },
    {
      label: 'Architecture & Processing',
      items: ['Modular monolith', 'Microservices', 'Layered architecture', 'BullMQ', 'Background workers', 'Scheduled jobs'],
    },
    {
      label: 'DevOps & Infrastructure',
      items: ['Docker', 'Docker Compose', 'Linux', 'Nginx', 'GitHub Actions', 'GitLab CI/CD', 'VPS deployment'],
    },
    { label: 'Integrations & Real-Time Systems', items: ['Chapa', 'Stripe', 'Socket.IO', 'WebRTC', 'Firebase Cloud Messaging'] },
    { label: 'Cloud & Media Services', items: ['Cloudflare R2', 'Cloudflare DNS and Security', 'Bunny.net', 'Cloudinary'] },
    { label: 'Development Practices', items: ['Agile', 'Scrum', 'Code Review', 'API Documentation', 'Technical Documentation'] },
  ],
}

export type ResumeProject = (typeof resume.projects)[number]
