'use client'

import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from '@/context/LanguageContext'
import { NeonProvider } from '@/context/NeonContext'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <NeonProvider>{children}</NeonProvider>
      </LanguageProvider>
    </MotionConfig>
  )
}
