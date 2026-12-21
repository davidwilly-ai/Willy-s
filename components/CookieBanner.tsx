'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useT } from '@/context/LanguageContext'
import { saveConsent, useConsent } from '@/lib/consent'

const copy = {
  en: {
    title: 'Privacy',
    body: "Willy's does not use tracking or advertising cookies. We only store your choice here. Embedded third-party content (e.g. the OpenStreetMap map) is loaded only if you allow it.",
    more: 'Privacy policy',
    reject: 'Essential only',
    accept: 'Allow external content',
  },
  de: {
    title: 'Datenschutz',
    body: 'Willy\'s setzt keine Tracking- oder Werbe-Cookies ein. Wir speichern hier nur deine Auswahl. Eingebundene Inhalte Dritter (z. B. die OpenStreetMap-Karte) werden nur geladen, wenn du das erlaubst.',
    more: 'Datenschutzerklärung',
    reject: 'Nur notwendige',
    accept: 'Externe Inhalte erlauben',
  },
} as const

export default function CookieBanner() {
  const consent = useConsent()
  const { lang } = useT()
  const c = copy[lang === 'de' ? 'de' : 'en']

  return (
    <AnimatePresence>
      {consent === null && (
        <motion.div
          role="dialog"
          aria-label={c.title}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 p-3 md:p-6 pointer-events-none"
        >
          <div className="max-w-4xl mx-auto pointer-events-auto">
            <div className="bg-brand-surface border border-brand-border p-4 md:p-6 relative overflow-hidden shadow-[0_-8px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(255,77,77,0.08)]">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-red via-brand-neon to-brand-red" />
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div
                    className="text-xs font-bold text-white mb-1 tracking-[0.1em] uppercase"
                    style={{ fontFamily: 'var(--font-mono), monospace' }}
                  >
                    {c.title}
                  </div>
                  <p className="text-white/65 text-xs leading-relaxed max-w-xl">
                    {c.body}{' '}
                    <Link href="/datenschutz" className="text-brand-neon underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none">
                      {c.more}
                    </Link>
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <button
                    onClick={() => saveConsent(false)}
                    className="px-4 py-2.5 text-[11px] font-bold tracking-[0.12em] uppercase text-white/70 border border-white/20 hover:border-white/40 hover:text-white active:scale-[0.97] transition-[color,border-color,transform] duration-200 focus-visible:outline-none focus-visible:border-brand-neon"
                    style={{ fontFamily: 'var(--font-mono), monospace' }}
                  >
                    {c.reject}
                  </button>
                  <button
                    onClick={() => saveConsent(true)}
                    className="px-4 py-2.5 bg-brand-neon text-black text-[11px] font-black tracking-[0.12em] uppercase hover:brightness-110 active:scale-[0.97] transition-[filter,transform] duration-200 focus-visible:outline-none focus-visible:shadow-neon-green"
                    style={{ fontFamily: 'var(--font-mono), monospace' }}
                  >
                    {c.accept}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
