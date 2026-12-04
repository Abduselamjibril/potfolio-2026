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
  logo?: string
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
    id: 'alfaruk',
    name: 'Alfaruk',
    mark: 'AF',
    logo: '/mockups/alfaruq/logo.png',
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
        label: 'Home',
        image: '/mockups/alfaruq/home.jpg',
      },
      {
        label: 'Ibada Center',
        image: '/mockups/alfaruq/ibada center.jpg',
      },
      {
        label: 'Services',
        image: '/mockups/alfaruq/services.jpg',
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
    logo: '/mockups/inaya/logo.jpg',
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
        label: 'Home',
        image: '/mockups/inaya/home.jpg',
      },
      {
        label: 'Library',
        image: '/mockups/inaya/library.jpg',
      },
      {
        label: 'Player',
        image: '/mockups/inaya/player.jpg',
      },
      {
        label: 'Guide',
        image: '/mockups/inaya/guide.jpg',
      },
      {
        label: 'Quran',
        image: '/mockups/inaya/quran.jpg',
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
    logo: '/mockups/minber/logo.webp',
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
        image: '/mockups/minber/home.jpg',
      },
      {
        label: 'Videos',
        image: '/mockups/minber/videos.jpg',
      },
      {
        label: 'Prayer',
        image: '/mockups/minber/prayer.jpg',
      },
      {
        label: 'Sub App',
        image: '/mockups/minber/sub app.jpg',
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
    logo: '/mockups/basirah/logo.jpg',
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
        label: 'Home',
        image: '/mockups/basirah/home.jpg',
      },
      {
        label: 'My Learning',
        image: '/mockups/basirah/my learning.jpg',
      },
      {
        label: 'Library',
        image: '/mockups/basirah/library.jpg',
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
]

/** Slides cycled in the hero phone: the Home screen of each app */
export const heroSlides: { appId: string; screen: number }[] = [
  { appId: 'inaya', screen: 0 },
  { appId: 'alfaruk', screen: 0 },
  { appId: 'minber', screen: 0 },
  { appId: 'basirah', screen: 0 },
]
