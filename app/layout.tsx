import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { NotificationProvider } from '@/components/NotificationProvider'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ZakJobs | Modern Tech Career Marketplace',
  description:
    'ZakJobs is a vibrant, professional job platform with real-time opportunities, company insights, and deep hiring analytics.',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'ZakJobs',
    description:
      'Find modern tech roles with real-time updates, company profiles, and polished job matches.',
    type: 'website',
    images: [{ url: '/icon.svg', width: 128, height: 128 }],
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9FAFB' },
    { media: '(prefers-color-scheme: dark)', color: '#0F172A' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${_geist.className} ${_geistMono.className} font-sans antialiased bg-background text-foreground`}>
        <ThemeProvider>
          <NotificationProvider>
            {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
