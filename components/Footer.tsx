'use client'

import Image from 'next/image'
import Link from 'next/link'
import { COMPANY } from '@/lib/company'
import { resetConsent } from '@/lib/consent'
import { useT } from '@/context/LanguageContext'

const partnerLogos = [
  { name: 'ESN', src: '/esn-logo.webp', invert: true },
  { name: 'More Nutrition', src: '/more-nutrition-logo.png', invert: true },
]

export default function Footer() {
  const { lang } = useT()
  const de = lang === 'de'
  return (
    <footer
      className="relative border-t border-brand-border overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080B0C 0%, #060809 100%)',
      }}
    >
      {/* Pixel grid */}
      <div className="absolute inset-0 bg-pixel-grid bg-grid-40 opacity-30" />

      {/* Top glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="pt-20 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image src="/logo.png" alt="Willy's" fill className="object-contain" />
              </div>
              <span
                className="text-2xl font-black text-white tracking-wider"
                style={{ fontFamily: 'var(--font-bebas), Impact, sans-serif' }}
              >
                WILLY&apos;S
              </span>
            </div>
            <p
              className="text-white/40 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: 'var(--font-body), sans-serif', lineHeight: 1.7 }}
            >
              {de
                ? 'Frische High-Protein-Shakes direkt im Gym. Stell deinen Shake zusammen und sieh genau, was drin ist.'
                : 'Fresh high-protein shakes right in your gym. Build your shake and see exactly what goes in.'}
            </p>

            {/* Partner logos */}
            <div className="mt-10">
              <div
                className="text-[10px] tracking-[0.3em] text-white/25 uppercase mb-5"
                style={{ fontFamily: 'var(--font-mono), monospace' }}
              >
                {de ? 'Partner' : 'Partners'}
              </div>
              <div className="flex items-center gap-8 flex-wrap">
                {partnerLogos.map((p) => (
                  <div key={p.name} className="opacity-75 hover:opacity-100 transition-opacity duration-200">
                    <div className="relative h-12" style={{ width: 'auto', minWidth: '90px' }}>
                      <Image
                        src={p.src}
                        alt={p.name}
                        height={48}
                        width={160}
                        className="object-contain h-12 w-auto"
                        style={p.invert ? { filter: 'brightness(0) invert(1)' } : undefined}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Links column */}
          <div>
            <div
              className="text-[10px] tracking-[0.3em] text-white/25 uppercase mb-6"
              style={{ fontFamily: 'var(--font-mono), monospace' }}
            >
              {de ? 'Navigation' : 'Navigate'}
            </div>
            <ul className="space-y-3">
              {[
                { label: de ? 'Signature-Produkt' : 'Signature Product', href: '#signature' },
                { label: de ? 'Konfigurator' : 'Configurator', href: '#configurator' },
                { label: de ? 'Produktpalette' : 'Product Palette', href: '#palette' },
                { label: de ? 'Community' : 'Community', href: '#quotes' },
                { label: de ? 'Unsere Geschichte' : 'Our Story', href: '#heritage' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-brand-neon transition-colors duration-200 focus-visible:outline-none focus-visible:text-brand-neon"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Impressum column */}
          <div>
            <div
              className="text-[10px] tracking-[0.3em] text-white/25 uppercase mb-6"
              style={{ fontFamily: 'var(--font-mono), monospace' }}
            >
              Impressum
            </div>
            <address
              className="text-sm text-white/40 not-italic space-y-1 leading-relaxed"
              style={{ fontFamily: 'var(--font-body), sans-serif' }}
            >
              <div className="text-white/70 font-medium">{COMPANY.name}</div>
              <div>{COMPANY.street}</div>
              <div>{COMPANY.city}</div>
              <div>{de ? 'Geschäftsführer' : 'Managing director'}: {COMPANY.managingDirector}</div>
              <div className="pt-3 space-y-1">
                <div>
                  <span className="text-white/25 text-xs" style={{ fontFamily: 'var(--font-mono), monospace' }}>
                    E:
                  </span>{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-brand-neon transition-colors duration-200"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div
            className="text-[10px] text-white/20 tracking-[0.15em]"
            style={{ fontFamily: 'var(--font-mono), monospace' }}
          >
            © {new Date().getFullYear()} {COMPANY.name}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              { label: 'Impressum', href: '/impressum' },
              { label: de ? 'Datenschutz' : 'Privacy', href: '/datenschutz' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] text-white/45 hover:text-white/80 transition-colors duration-200 tracking-[0.1em] focus-visible:outline-none focus-visible:text-brand-neon"
                style={{ fontFamily: 'var(--font-mono), monospace' }}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={resetConsent}
              className="text-[11px] text-white/45 hover:text-white/80 transition-colors duration-200 tracking-[0.1em] focus-visible:outline-none focus-visible:text-brand-neon"
              style={{ fontFamily: 'var(--font-mono), monospace' }}
            >
              {de ? 'Cookie-Einstellungen' : 'Cookie settings'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
