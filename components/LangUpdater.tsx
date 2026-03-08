'use client'

import { useEffect } from 'react'
import { useThaiData } from '@/lib/thai-context'

export function LangUpdater() {
  const { isThai } = useThaiData()

  useEffect(() => {
    document.documentElement.lang = isThai ? 'th' : 'it'
  }, [isThai])

  return null
}
