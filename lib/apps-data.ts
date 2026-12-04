/**
 * Live phone mock data.
 *
 * Every screen is rendered in code as a placeholder.
 * To use real screenshots later, drop images in /public/mockups/<app>/ and set
 * `image` on a screen, e.g. { image: '/mockups/inaya/home.png', label: 'Home' }.
 * When `image` is set it replaces the code-rendered screen (object-cover, 9:19.5).
 */

export type ScreenKind = 'splash' | 'stream' | 'player' | 'list' | 'dashboard' | 'detail'

export interface MockScreen {
  label: string
  image?: string
  kind?: ScreenKind
  title?: string
  subtitle?: string
  cta?: string
  /** Row / list labels. List rows use "Title|meta"; dashboard: [value, caption, ..."label|value" stats] */
  items?: string[]
  /** Show circular artist avatars instead of poster tiles (stream screens) */
  circles?: boolean
  live?: boolean
}

export interface AppTheme {
  bg: string
  surface: string
  primary: string
  secondary: string
  text: string
  muted: string
  /** text color on top of primary */
  onPrimary: string
}

export interface AppShowcase {
  id: string
  name: string
  mark: string
  category: string
  tagline: string
  description: string
  theme: AppTheme
  tabs: string[]
  screens: MockScreen[]
  stats: { value: string; label: string }[]
  stack: string[]
  link?: string
}

export const apps: AppShowcase[] = [
  {
    id: 'alfaruq',
    name: 'Alfaruq',
    mark: 'AF',
    category: 'Video Streaming',
    tagline: 'Islamic Content Streaming',
    description:
      'Streaming for movies, series, documentaries, news, and Quran content. I built the backend API and admin web app, including resumable uploads, playback history, promotions, analytics, and reports.',
    theme: {
      bg: '#101218',
      surface: '#1a1d26',
      primary: '#e0b03c',
      secondary: '#c2410c',
      text: '#f7f4ec',
      muted: '#9a9aa6',
      onPrimary: '#1a1408',
    },
    tabs: ['Movies', 'Service', 'Khadim', 'Iqra', 'Settings'],
    screens: [
      {
        label: 'Welcome',
        kind: 'splash',
        title: 'Watch at your own convenience',
        subtitle: 'Stream from one or more devices, anytime, from anywhere.',
        cta: 'Continue with phone number',
      },
      {
        label: 'Home',
        kind: 'stream',
        title: 'Featured Movies',
        subtitle: 'Omar · Historical drama',
        cta: 'Watch Now',
        items: ['Related Films', 'Series', 'Documentaries'],
      },
      {
        label: 'Details',
        kind: 'detail',
        title: 'The Messenger',
        subtitle: '2024 · Drama · HD',
        cta: 'Watch Now',
      },
    ],
    stats: [
      { value: '10K+', label: 'Downloads' },
      { value: '5.0★', label: '144 reviews' },
      { value: 'VOD', label: 'Streaming' },
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'React', 'Docker'],
    link: 'https://play.google.com/store/apps/details?id=com.alfaruk.app',
  },
  {
    id: 'inaya',
    name: 'iNaya Records',
    mark: 'iN',
    category: 'Audio Streaming',
    tagline: 'For Your Soul',
    description:
      "Audio streaming for Ethiopia's spiritual sound: Menzuma, Neshida, Madih and Hadra. I built the backend API, catalog, subscriptions, entitlements, Chapa payments, and the S3-compatible audio pipeline.",
    theme: {
      bg: '#0c1512',
      surface: '#15211d',
      primary: '#1fa37a',
      secondary: '#e9c46a',
      text: '#f1f7f4',
      muted: '#8fa79d',
      onPrimary: '#ffffff',
    },
    tabs: ['Home', 'Library', 'Deen', 'Shorts', 'Profile'],
    screens: [
      {
        label: 'Welcome',
        kind: 'splash',
        title: "The home of Ethiopia's spiritual sound.",
        subtitle: 'Hundreds of beloved Menzuma and Neshida recordings in one place.',
        cta: 'Continue',
      },
      {
        label: 'Home',
        kind: 'stream',
        title: 'Recommended for you',
        subtitle: 'Sober · New release',
        cta: 'Play',
        items: ['Madih', 'Nasheed', 'Hadra'],
        circles: true,
      },
      {
        label: 'Now Playing',
        kind: 'player',
        title: 'Getaye Endet Nehu',
        subtitle: 'Muhammed Amin',
      },
      {
        label: 'Library',
        kind: 'list',
        title: 'Your Library',
        cta: 'Play',
        items: ['Liked Songs|128 tracks', 'Jumua Collection|Playlist · 24 tracks', 'Mawlid Specials|Album · 12 tracks', 'Downloaded|Offline · 46 tracks'],
      },
    ],
    stats: [
      { value: '5K+', label: 'Downloads' },
      { value: 'Audio', label: 'Streaming' },
      { value: 'Chapa', label: 'Payments' },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Chapa', 'Flutter'],
    link: 'https://play.google.com/store/apps/details?id=com.inayarecords.song',
  },
  {
    id: 'minber',
    name: 'Minber TV',
    mark: 'MT',
    category: 'Media Super App',
    tagline: 'Media · Events · Community',
    description:
      'A multi-service super app for media, event ticketing, donations, advertising, quizzes, and Islamic finance tools. I built the backend on my own: QR ticket redemption, permissions, notifications, and reporting.',
    theme: {
      bg: '#0a1020',
      surface: '#131b30',
      primary: '#3b82f6',
      secondary: '#22d3ee',
      text: '#eef3ff',
      muted: '#8b98b8',
      onPrimary: '#ffffff',
    },
    tabs: ['Home', 'Live', 'Tickets', 'Donate', 'Me'],
    screens: [
      {
        label: 'Home',
        kind: 'stream',
        title: 'Live & Trending',
        subtitle: 'Friday Khutbah · Live now',
        cta: 'Watch Live',
        items: ['Programs', 'Quizzes', 'Shows'],
      },
      {
        label: 'Tickets',
        kind: 'list',
        title: 'Upcoming Events',
        cta: 'Ticket',
        items: ['Annual Mawlid Night|Sat, 12 Oct · Millennium Hall', 'Youth Conference|Sun, 20 Oct · Skylight', 'Charity Iftar|Fri, 1 Nov · Addis Ababa', 'Quran Competition|Sat, 9 Nov · Grand Masjid'],
      },
      {
        label: 'Donations',
        kind: 'dashboard',
        title: 'Donation Campaign',
        subtitle: 'Masjid renovation fund',
        cta: 'Donate Now',
        items: ['ETB 842K', 'raised of ETB 1.2M goal', 'Donors|3,184', 'Days left|12', 'Tickets sold|9.6K', 'Live viewers|1.2K'],
      },
    ],
    stats: [
      { value: '10K+', label: 'Downloads' },
      { value: 'QR', label: 'Ticketing' },
      { value: 'Redis', label: 'Queues' },
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Redis', 'Docker'],
    link: 'https://play.google.com/store/apps/details?id=com.minbertv.minber',
  },
  {
    id: 'basirah',
    name: 'Basirah',
    mark: 'BS',
    category: 'Learning & Media',
    tagline: 'Learn · Listen · Grow',
    description:
      'An Islamic learning and media platform with audio and video lessons, synced learning progress, and discovery. I built major backend, admin, and Flutter features, plus Google sign-in, FCM, Chapa and Stripe.',
    theme: {
      bg: '#0b1618',
      surface: '#132326',
      primary: '#14b8a6',
      secondary: '#f59e0b',
      text: '#ecfbf8',
      muted: '#86a8a4',
      onPrimary: '#04201c',
    },
    tabs: ['Home', 'Courses', 'Audio', 'Saved', 'Profile'],
    screens: [
      {
        label: 'Welcome',
        kind: 'splash',
        title: 'Knowledge that lights the way.',
        subtitle: 'Courses, lectures and audio from trusted scholars.',
        cta: 'Get Started',
      },
      {
        label: 'Courses',
        kind: 'stream',
        title: 'Continue learning',
        subtitle: 'Seerah · Lesson 12 of 30',
        cta: 'Resume',
        items: ['Popular Courses', 'Audio Series', 'Short Clips'],
      },
      {
        label: 'Lecture',
        kind: 'player',
        title: 'Lessons from the Seerah',
        subtitle: 'Episode 12',
      },
    ],
    stats: [
      { value: '5K+', label: 'Downloads' },
      { value: 'Stripe', label: '+ Chapa' },
      { value: 'FCM', label: 'Push' },
    ],
    stack: ['Laravel', 'PHP', 'React', 'Flutter', 'Firebase', 'Stripe'],
    link: 'https://play.google.com/store/apps/details?id=com.basirahtv.app',
  },
  {
    id: 'hobbe',
    name: 'HOBBE',
    mark: 'HB',
    category: 'Events & Live',
    tagline: 'Events, tickets & live streams',
    description:
      'A Flutter app for event management and ticketing, with real-time communication and WebRTC live streaming. I worked on the event and ticket flows, chat, and streaming features.',
    theme: {
      bg: '#120c1f',
      surface: '#1d1530',
      primary: '#8b5cf6',
      secondary: '#f97316',
      text: '#f5f0ff',
      muted: '#a397bd',
      onPrimary: '#ffffff',
    },
    tabs: ['Explore', 'Live', 'Tickets', 'Chat', 'Me'],
    screens: [
      {
        label: 'Explore',
        kind: 'list',
        title: 'Discover Events',
        cta: 'Join',
        items: ['Photography Walk|Sat · Entoto Park', 'Indie Music Night|Live · 2.4K watching', 'Startup Mixer|Thu · Bole', 'Art & Coffee|Sun · Piassa'],
      },
      {
        label: 'Live',
        kind: 'detail',
        title: 'Indie Music Night',
        subtitle: '2.4K watching · Live',
        cta: 'Join Stream',
        live: true,
      },
    ],
    stats: [
      { value: 'WebRTC', label: 'Live video' },
      { value: 'Socket.IO', label: 'Realtime' },
      { value: 'On hold', label: 'Status' },
    ],
    stack: ['Flutter', 'Supabase', 'Socket.IO', 'Firebase', 'WebRTC'],
  },
  {
    id: 'diabetic',
    name: 'Diabetic Aid',
    mark: 'DA',
    category: 'HealthTech · ML',
    tagline: 'Smarter Type 2 care',
    description:
      'My graduation capstone: a Flutter app for managing Type 2 diabetes, with vitals tracking, doctor-patient chat, and a Python machine-learning model that predicts risk.',
    theme: {
      bg: '#fbf7f4',
      surface: '#ffffff',
      primary: '#e11d48',
      secondary: '#0ea5e9',
      text: '#1c1917',
      muted: '#8a817c',
      onPrimary: '#ffffff',
    },
    tabs: ['Today', 'Vitals', 'Chat', 'Risk', 'Me'],
    screens: [
      {
        label: 'Vitals',
        kind: 'dashboard',
        title: 'Glucose today',
        subtitle: 'Within healthy range',
        cta: 'Log reading',
        items: ['108 mg/dL', 'Fasting · 7:30 AM', 'Heart rate|72 bpm', 'Pressure|118/76', 'Steps|6,240', 'Risk score|Low'],
      },
      {
        label: 'Doctors',
        kind: 'list',
        title: 'Your Care Team',
        cta: 'Chat',
        items: ['Dr. Hanan|Endocrinology · Online', 'Dr. Yonas|Nutrition · Replied 2m ago', 'Dr. Sara|General practice', 'Lab Results|HbA1c · 6.4%'],
      },
    ],
    stats: [
      { value: 'ML', label: 'Risk model' },
      { value: 'Chat', label: 'Realtime' },
      { value: 'Capstone', label: 'Academic' },
    ],
    stack: ['Flutter', 'Python', 'Scikit-learn', 'Node.js', 'Socket.IO'],
  },
]

/** Slides cycled in the hero phone: a curated mix across apps */
export const heroSlides: { appId: string; screen: number }[] = [
  { appId: 'inaya', screen: 2 },
  { appId: 'alfaruq', screen: 1 },
  { appId: 'inaya', screen: 1 },
  { appId: 'minber', screen: 1 },
  { appId: 'basirah', screen: 0 },
]
