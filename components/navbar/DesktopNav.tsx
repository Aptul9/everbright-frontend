'use client'

import { useThaiData } from '@/lib/thai-context'

interface DesktopNavProps {
  onScroll: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void
}

export function DesktopNav({ onScroll }: DesktopNavProps) {
  const { labels, isThai } = useThaiData()

  return (
    <nav className="relative z-10 hidden md:flex flex-1 items-center justify-center pl-24 pr-4">
      <div className="flex items-center gap-12 lg:gap-16 xl:gap-24">
        {[
          { name: labels.services, id: '#servizi' },
          { name: labels.projects, id: '#progetti' },
          { name: labels.values, id: '#values' },
          { name: isThai ? 'บริษัท' : 'AZIENDA', id: '#azienda' },
        ].map((link) => (
          <a
            key={link.id}
            href={link.id}
            onClick={(e) => onScroll(e, link.id)}
            className="relative text-sm font-bold tracking-[0.2em] text-gray-300 hover:text-cyan-400 hover:scale-110 focus-visible:text-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:rounded transition-all duration-300 cursor-pointer whitespace-nowrap uppercase outline-none"
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  )
}
