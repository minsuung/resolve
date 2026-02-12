'use client'

import type { ReactNode } from 'react'

import { EmotionProvider } from './EmotionProvider'
import { JotaiProvider } from './JotaiProvider'
import { QueryProvider } from './QueryProvider'

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <QueryProvider>
      <JotaiProvider>
        <EmotionProvider>{children}</EmotionProvider>
      </JotaiProvider>
    </QueryProvider>
  )
}
