import type { Metadata, Viewport } from 'next'
import { DM_Sans } from 'next/font/google'
import { ReactNode } from 'react'
import './globals.css'
import GoogleAnalytics from './GoogleAnalytics'
import AnalyticsEvents from './components/AnalyticsEvents'
import { JsonLd, organizationJsonLd, personJsonLd, websiteJsonLd } from './lib/jsonLd'
import { SITE } from './lib/site'
import CustomCursor from './components/CustomCursor'

const bodyFont = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  generator: 'Next.js',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  applicationName: SITE.siteName,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  keywords: [
    'full-stack developer',
    'software engineer',
    'Next.js developer',
    'React developer',
    'React Native developer',
    'Figma to Next.js',
    'AI automation',
    'n8n developer',
    'SaaS dashboard development',
    'TypeScript developer',
    'web developer in Hisar',
    'web developer in Haryana',
    'Innovaft co-founder',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.siteName,
    locale: SITE.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    creator: SITE.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
  // Set GOOGLE_SITE_VERIFICATION in the host's environment to verify the site in Google
  // Search Console without editing code. Skipped when not set.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
}

// Runs before paint: use the saved theme, else the visitor's system setting.
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark'}`

type RootLayoutProps = {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${bodyFont.className} scroll-smooth scrollbar-thin scrollbar-track-primary scrollbar-thumb-secondary`}
      >
        <JsonLd data={personJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={organizationJsonLd} />
        <GoogleAnalytics />
        <AnalyticsEvents />
        {children}
        <CustomCursor />
      </body>
    </html>
  )
}
