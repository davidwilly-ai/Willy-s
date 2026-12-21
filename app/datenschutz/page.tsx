import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { COMPANY } from '@/lib/company'

export const metadata: Metadata = { title: "Datenschutzerklärung — Willy's", robots: { index: true } }

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutz" draft>
      <section>
        <h2>1. Verantwortlicher</h2>
        <p>
          {COMPANY.name}, {COMPANY.street}, {COMPANY.city}, {COMPANY.country}
          <br />
          E-Mail: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </section>
      <section>
        <h2>2. Hosting und Server-Logfiles</h2>
        <p>
          Diese Website wird bei einem externen Hosting-Anbieter betrieben. Beim Aufruf werden technisch notwendige
          Daten (IP-Adresse, Datum und Uhrzeit, abgerufene Seite, Browser- und Systeminformationen) in Server-Logfiles
          verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Betrieb und Sicherheit der Website). Mit dem
          Hosting-Anbieter besteht ein Auftragsverarbeitungsvertrag.
        </p>
      </section>
      <section>
        <h2>3. Schriftarten</h2>
        <p>
          Die verwendeten Schriftarten werden beim Erstellen der Website heruntergeladen und von unserem eigenen
          Server ausgeliefert. Es findet keine Verbindung zu Google-Servern statt.
        </p>
      </section>
      <section>
        <h2>4. Lokale Speicherung (Cookies, Local Storage)</h2>
        <p>
          Wir setzen keine Tracking-, Analyse- oder Werbe-Cookies ein. Im lokalen Speicher deines Browsers speichern
          wir ausschließlich:
        </p>
        <ul>
          <li>deine Datenschutz-Auswahl (Schlüssel „willys-consent-v1“),</li>
          <li>deine gewählte Sprache (Schlüssel „willys-lang“).</li>
        </ul>
        <p>
          Diese Speicherung ist für die Bereitstellung der gewünschten Funktionen erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
          Über „Cookie-Einstellungen“ im Footer kannst du deine Auswahl jederzeit ändern.
        </p>
      </section>
      <section>
        <h2>5. Karte (OpenStreetMap)</h2>
        <p>
          Auf der Startseite können wir eine Karte von OpenStreetMap einbinden. Sie wird erst geladen, wenn du auf
          „Karte laden“ klickst oder externe Inhalte erlaubst. Dabei wird deine IP-Adresse an die OpenStreetMap
          Foundation (St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Vereinigtes Königreich)
          übermittelt. Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die du
          jederzeit mit Wirkung für die Zukunft widerrufen kannst.
        </p>
      </section>
      <section>
        <h2>6. Kontakt per E-Mail</h2>
        <p>
          Wenn du uns per E-Mail schreibst, verarbeiten wir deine Angaben zur Bearbeitung der Anfrage (Art. 6 Abs. 1
          lit. b bzw. f DSGVO) und löschen sie, sobald sie nicht mehr erforderlich sind.
        </p>
      </section>
      <section>
        <h2>7. Externe Links</h2>
        <p>
          Links zu Drittseiten (z. B. LinkedIn, Spotify) sind einfache Verweise. Erst beim Anklicken werden Daten an
          den jeweiligen Anbieter übertragen; es gelten dessen Datenschutzbestimmungen.
        </p>
      </section>
      <section>
        <h2>8. Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit
          und Widerspruch sowie das Recht, dich bei einer Aufsichtsbehörde zu beschweren (z. B. dem Landesbeauftragten
          für den Datenschutz und die Informationsfreiheit Baden-Württemberg).
        </p>
      </section>
    </LegalPage>
  )
}
