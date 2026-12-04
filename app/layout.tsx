import type { Metadata, Viewport } from 'next'
import { Caveat, Inter, JetBrains_Mono, Sora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat', display: 'swap' })

export const metadata: Metadata = {
  title: 'Abduselam Jibril Ahmed | Backend-Focused Software Engineer',
  description:
    'Portfolio of Abduselam Jibril Ahmed, a backend-focused software engineer building production web and mobile applications with NestJS, Node.js, Laravel, TypeScript, PostgreSQL, React, and Flutter.',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#040b18' },
    { media: '(prefers-color-scheme: light)', color: '#f6f1e9' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} ${mono.variable} ${caveat.variable}`}
    >
      <head>
        {/* before paint: returning visitors (same session) skip the intro */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('intro-seen','ready')}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen overflow-x-hidden">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;filter:none!important}.rise>span{transform:none!important}`}</style>
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="aj-theme" disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
