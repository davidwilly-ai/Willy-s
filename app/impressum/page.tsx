import type { Metadata } from 'next'
import LegalPage, { Fill } from '@/components/LegalPage'
import { COMPANY, isPlaceholder } from '@/lib/company'

export const metadata: Metadata = { title: "Impressum — Willy's", robots: { index: true } }

export default function Impressum() {
  const draft = Object.values(COMPANY).some(isPlaceholder)
  return (
    <LegalPage title="Impressum" draft={draft}>
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {COMPANY.name}
          <br />
          {COMPANY.street}
          <br />
          {COMPANY.city}
          <br />
          {COMPANY.country}
        </p>
        <p>
          Vertreten durch den Geschäftsführer: {COMPANY.managingDirector}
        </p>
      </section>
      <section>
        <h2>Kontakt</h2>
        <p>
          Telefon: <Fill>{COMPANY.phone}</Fill>
          <br />
          E-Mail: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </section>
      <section>
        <h2>Registereintrag</h2>
        <p>
          <Fill>{COMPANY.register}</Fill>
        </p>
      </section>
      <section>
        <h2>Umsatzsteuer-ID</h2>
        <p>
          <Fill>{COMPANY.vatId}</Fill>
        </p>
      </section>
      <section>
        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          {COMPANY.managingDirector}, {COMPANY.street}, {COMPANY.city}
        </p>
      </section>
      <section>
        <h2>Hinweis zu Nährwert- und Gesundheitsangaben</h2>
        <p>
          Die Inhalte dieser Website dienen der allgemeinen Information und stellen keine medizinische Beratung dar.
          Nahrungsergänzungsmittel und Proteinshakes sind kein Ersatz für eine abwechslungsreiche, ausgewogene
          Ernährung und eine gesunde Lebensweise. Individuelle Ergebnisse können variieren.
        </p>
      </section>
      <section>
        <h2>Streitbeilegung</h2>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>
    </LegalPage>
  )
}
