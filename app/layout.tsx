import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Barlow_Condensed, JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'
import LightSwitch from '@/components/LightSwitch'

const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas', display: 'swap' })
const barlow = Barlow_Condensed({ weight: ['400', '600', '700', '800'], subsets: ['latin'], variable: '--font-barlow', display: 'swap' })
const mono = JetBrains_Mono({ weight: ['400', '500', '700'], subsets: ['latin'], variable: '--font-mono', display: 'swap' })
const inter = Inter({ weight: ['300', '400', '500', '600'], subsets: ['latin'], variable: '--font-body', display: 'swap' })

const description =
  "Frisch gemixte High-Protein-Shakes direkt im Gym: Magerquark, Whey oder Isoclear, optional Creatin. Fresh high-protein shakes, mixed inside your gym."

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://willys.de'),
  title: "Willy's — Fresh High-Protein Shakes Inside Your Gym",
  description,
  keywords: ['protein shake', 'fitness', 'nutrition', 'gym', 'fresh shake', 'magerquark', 'whey', 'isoclear', 'willys'],
  icons: { icon: '/icon.png', apple: '/icon.png' },
  openGraph: {
    title: "Willy's — Fresh High-Protein Shakes Inside Your Gym",
    description,
    type: 'website',
    siteName: "Willy's",
    images: [{ url: '/gym-1.png', width: 1536, height: 1024, alt: "Willy's Shake-Bar im Gym" }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#0B0F10' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`scroll-smooth ${bebas.variable} ${barlow.variable} ${mono.variable} ${inter.variable}`}>
      <body className="bg-brand-black text-white antialiased">
        <Providers>
          {children}
          <LightSwitch />
        </Providers>
      </body>
    </html>
  )
}
