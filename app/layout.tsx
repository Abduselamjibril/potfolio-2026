import type { Metadata } from 'next'
import { Inter, Manrope, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const _manrope = Manrope({ subsets: ["latin"], variable: '--font-manrope' });
const _mono = JetBrains_Mono({ subsets: ["latin"], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Abduselam Jibril Ahmed | Backend-Focused Software Engineer',
  description: 'Portfolio of Abduselam Jibril Ahmed, a backend-focused software engineer building production web and mobile applications with NestJS, Node.js, Laravel, TypeScript, PostgreSQL, React, and Flutter.',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_inter.variable} ${_manrope.variable} ${_mono.variable} dark scroll-smooth`}>
      <body className="font-sans antialiased bg-[#090D16] text-slate-100 min-h-screen selection:bg-teal-500/30 selection:text-teal-200">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
