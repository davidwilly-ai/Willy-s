import Link from 'next/link'
import Image from 'next/image'

/** Renders text and highlights any [[placeholder]] that still has to be filled in. */
export function Fill({ children }: { children: string }) {
  const parts = children.split(/(\[\[[^\]]+\]\])/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[[') ? (
          <mark key={i} className="bg-brand-red/20 text-brand-red px-1">
            {p.slice(2, -2)}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

export default function LegalPage({
  title,
  draft,
  children,
}: {
  title: string
  draft?: boolean
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen bg-brand-black">
      <header className="border-b border-brand-border">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 focus-visible:outline-none focus-visible:opacity-80">
            <span className="relative w-8 h-8">
              <Image src="/logo.png" alt="Willy's" fill className="object-contain" />
            </span>
            <span className="text-xl tracking-wider" style={{ fontFamily: 'var(--font-bebas), Impact, sans-serif' }}>
              WILLY&apos;S
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs tracking-[0.15em] uppercase text-white/60 hover:text-brand-neon transition-colors duration-200 focus-visible:outline-none focus-visible:text-brand-neon"
            style={{ fontFamily: 'var(--font-mono), monospace' }}
          >
            ← Zurück
          </Link>
        </div>
      </header>
      <article className="max-w-3xl mx-auto px-6 py-16">
        <h1
          className="text-5xl md:text-7xl leading-none tracking-[-0.02em] mb-10"
          style={{ fontFamily: 'var(--font-bebas), Impact, sans-serif' }}
        >
          {title}
        </h1>
        {draft && (
          <p className="mb-10 border border-brand-red/40 bg-brand-red/5 p-4 text-sm text-white/80 leading-relaxed">
            <strong className="text-brand-red">Entwurf:</strong> Rot markierte Felder fehlen noch und müssen vor dem
            Livegang ergänzt werden. Die Texte sind eine Vorlage und ersetzen keine Rechtsberatung.
          </p>
        )}
        <div
          className="space-y-10 text-white/70 leading-[1.8] text-[15px] [&_h2]:text-white [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:mb-3 [&_a]:text-brand-neon [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1"
          style={{ fontFamily: 'var(--font-body), sans-serif' }}
        >
          {children}
        </div>
      </article>
    </main>
  )
}
