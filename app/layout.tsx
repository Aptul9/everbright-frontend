import type { Metadata } from 'next'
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
const DESCRIPTION = 'Trasformiamo processi manuali in software e automazioni AI.'

// The social card itself is app/opengraph-image.jpg and app/twitter-image.jpg. Next builds the
// og:image, og:image:width/height/type and og:image:alt tags from those files, resolving the URL
// against metadataBase. Without a card, scrapers fall back to the apple-touch-icon, which is a
// transparent PNG and renders as a logo on a white sheet.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/logo-icon.png?v=3',
    apple: '/logo-icon.png?v=3',
    shortcut: '/logo-icon.png?v=3',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: '/',
    siteName: 'Everbright',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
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
