import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nikhit Joshva T — AI & Data Science',
  description:
    'Interactive portfolio of Nikhit Joshva T, an AI & Data Science student building intelligent, multimodal systems. Explore projects, skills, and the journey from diploma to data scientist.',
  generator: 'v0.app',
  keywords: [
    'Nikhit Joshva',
    'AI',
    'Data Science',
    'Machine Learning',
    'Portfolio',
    'REVA University',
  ],
  openGraph: {
    title: 'Nikhit Joshva T — AI & Data Science',
    description:
      'A futuristic AI developer’s interactive digital identity.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0e16',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
