import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar/Navbar'
import { ThaiProvider } from '@/lib/thai-context'
import { LangUpdater } from '@/components/LangUpdater'
import { WebMCP } from '@/components/agent/WebMCP'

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

export const metadata: Metadata = {
  title: 'Everbright',
  description: 'Illumina il tuo business',
  icons: {
    icon: '/logo-icon.png?v=3',
    apple: '/logo-icon.png?v=3',
    shortcut: '/logo-icon.png?v=3',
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
