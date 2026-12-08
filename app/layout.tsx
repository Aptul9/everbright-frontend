import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar/Navbar'
import { ThaiProvider } from '@/lib/thai-context'
import { LangUpdater } from '@/components/LangUpdater'
import { WebMCP } from '@/components/agent/WebMCP'
import { SITE_URL } from '@/lib/site'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const TITLE = 'Everbright: Illumina il tuo business'

// Two audiences, two lines. SEO_DESCRIPTION goes to <meta name="description"> and is read off a
// results page by someone who just typed a query, so it carries the service words. SHARE_DESCRIPTION
// goes to og:description and twitter:description, where the reader already got the link from a
// person and sees two lines inside a chat bubble.
const SEO_DESCRIPTION =
  'Sviluppo software su misura, automazioni AI, cloud e cyber security per le aziende. Trasformiamo processi manuali in sistemi che funzionano.'
const SHARE_DESCRIPTION = 'Trasformiamo processi manuali in software e automazioni AI.'

// Icons come from app/icon.png, app/favicon.ico and app/apple-icon.png, all square canvases so
// browsers stop letterboxing them. The tab icons hold the full mark on its dark ground, masked to a
// circle: /logo-icon.png fades to white at the highlights, so on a transparent ground it used to
// vanish against a white tab and against the Google result row, and the dark disc is what carries
// it on light and dark alike. apple-icon keeps the plain square, since iOS applies its own mask.
// Next hashes every URL, which is what evicts the old favicon from the caches.
//
// The social card itself is app/opengraph-image.jpg and app/twitter-image.jpg. Next builds the
// og:image, og:image:width/height/type and og:image:alt tags from those files, resolving the URL
// against metadataBase. Without a card, scrapers fall back to the apple-touch-icon, which is a
// transparent PNG and renders as a logo on a white sheet.
// The site is dark only: scrollbars, form controls and the first paint follow it.
export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: '/',
    siteName: 'Everbright',
    title: TITLE,
    description: SHARE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: SHARE_DESCRIPTION,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <ThaiProvider>
          <LangUpdater />
          <WebMCP />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-cyan-400 focus:text-black focus:rounded-lg focus:font-bold focus:text-sm"
          >
            Vai al contenuto principale
          </a>
          <Navbar />
          {children}
        </ThaiProvider>
      </body>
    </html>
  )
}
