import React from 'react';
import Navbar from './Navbar';
import './PrivacyPage.css';

export default function PrivacyPage() {

  return (
    <>
      <Navbar hashBase="/" />
      <main className="privacy-page">
        <a href="/">← Zur Startseite</a>
        <h1>Datenschutzerklärung</h1>
        <p>Stand 22. Dezember 2026</p>

        <h2>Wer ist verantwortlich?</h2>
        <p>Für die Bearbeitung Ihrer Personendaten auf dieser Website ist die Ventpro GmbH verantwortlich. Bei Fragen zum Datenschutz erreichen Sie uns hier.</p>
        <address>
          Ventpro GmbH<br />
          Kleinwilhöhe 2, 6048 Horw, Schweiz<br />
          <a href="mailto:info@ventpro.ch">info@ventpro.ch</a><br />
          <a href="tel:+41783316101">+41 78 331 61 01</a>
        </address>

        <h2>Wenn Sie unsere Website besuchen</h2>
        <p>
          Wir nutzen <a href="https://www.netlify.com/privacy/">Netlify, Inc.</a> für den Betrieb der Website.
          Netlify verarbeitet technische Daten wie Ihre IP-Adresse, die aufgerufene Seite, den Zeitpunkt des
          Zugriffs und Angaben zum Browser. Das dient der Auslieferung der Seiten, der Fehleranalyse
          und dem Schutz vor Missbrauch.
        </p>
        <p>
          Für die Darstellung der Schrift Poppins lädt Ihr Browser Schriftdateien von Google Fonts.
          Dabei erhält Google Ihre IP-Adresse und technische Angaben zur Anfrage, etwa zum Browser.
          Weitere Informationen finden Sie in der <a href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</a>.
        </p>

        <h2>Wenn Sie eine Offerte anfragen</h2>
        <p>
          Wir verwenden Ihre Angaben, um Rückfragen zu klären, Besichtigungen zu vereinbaren und eine
          Offerte zu erstellen. Im Formular benötigen wir Ihre Kundengruppe, Ihren Namen und Ihre
          E-Mail-Adresse. Freiwillig können Sie je nach Kundengruppe die Telefonnummer, die Firma,
          die Objektadresse, die Gebäudeart und Angaben zu Ihrer Anlage oder den gewünschten Arbeiten ergänzen.
          Bitte übermitteln Sie nur Informationen, die für Ihre Anfrage nötig sind.
        </p>
        <p>
          Erst beim Absenden überträgt Ihr Browser die Formulardaten verschlüsselt an Web3Forms
          (Web3Creative, Indien). Der Dienst leitet die Anfrage per E-Mail an uns weiter.
          Für die Zustellung, Fehlersuche und Spamabwehr kann Web3Forms auch Ihre IP-Adresse, Browserangaben,
          den Zeitpunkt und die verweisende Seite speichern. Zur Spamprüfung können CleanTalk und
          Akismet Ihre IP-Adresse und E-Mail-Adresse erhalten.
        </p>
        <p>
          Sie können uns auch direkt anrufen oder eine E-Mail schreiben. Dann läuft Ihre Anfrage
          ohne Web3Forms über den gewählten Kommunikationsweg und die beteiligten Telefon- oder E-Mail-Dienstleister.
        </p>

        <h2>Wo werden Ihre Daten bearbeitet?</h2>
        <p>
          Neben der Schweiz kommen insbesondere die USA für Netlify und Google sowie Indien, Deutschland,
          Finnland und die USA für Web3Forms und dessen Dienstleister infrage. Web3Forms nutzt unter
          anderem Amazon Web Services für die Speicherung und den E-Mail-Versand, Hetzner für den Betrieb
          und Cloudflare für die sichere Übermittlung. Die beteiligten Standorte hängen von der Konfiguration
          und dem jeweiligen Netzwerk ab.
        </p>
        <p>
          Netlify und <a href="https://policies.google.com/privacy/frameworks?hl=de">Google LLC</a> geben an,
          am Swiss-U.S. Data Privacy Framework teilzunehmen. Dieser Schutz gilt für die von der jeweiligen
          Zertifizierung erfassten Übermittlungen in die USA. Für andere Übermittlungen beschreibt Web3Forms
          in seinen <a href="https://web3forms.com/dpa">Vertragsbedingungen zur Datenbearbeitung</a> unter
          anderem Standardvertragsklauseln mit den erforderlichen Schweizer Anpassungen.
          Auskünfte zu den für Ihre Anfrage geltenden Schutzmassnahmen erhalten Sie bei uns.
        </p>

        <h2>Wie lange bleiben Ihre Angaben gespeichert?</h2>
        <p>
          Wir bewahren Ihre Anfrage so lange auf, wie wir sie für die Bearbeitung, einen daraus entstehenden
          Auftrag, gesetzliche Aufbewahrungspflichten oder die Klärung von Ansprüchen benötigen.
          Laut <a href="https://web3forms.com/privacy">Datenschutzerklärung von Web3Forms</a> beträgt die
          voreingestellte Speicherfrist für Formulareingaben drei Jahre. Sie lässt sich je Formular ändern.
          Eine Löschung bei Web3Forms erfasst bereits zugestellte E-Mails nicht.
        </p>

        <h2>Welche Rechte haben Sie?</h2>
        <p>
          Sie können Auskunft über Ihre Personendaten und die Berichtigung falscher Angaben verlangen.
          Je nach gesetzlichen Voraussetzungen können Sie der Bearbeitung widersprechen, die Löschung
          Ihrer Daten oder deren Herausgabe oder Übertragung verlangen. Schreiben Sie uns dafür an{' '}
          <a href="mailto:info@ventpro.ch">info@ventpro.ch</a>. Zum Schutz Ihrer Daten können wir
          einen Identitätsnachweis verlangen. Sie können sich auch an den{' '}
          <a href="https://www.edoeb.admin.ch/">Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten</a> wenden.
        </p>
        <a href="/#offerte">Zur Offertanfrage →</a>
      </main>
    </>
  );
}
