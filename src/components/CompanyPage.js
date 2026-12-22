import React from 'react';
import Navbar from './Navbar';
import Team from './Team';
import References from './References';
import Projects from './Projects';
import Results from './Results';
import { Offer, OfferProvider } from './Audiences';
import './CompanyPage.css';

export default function CompanyPage({ path }) {
  return (
    <>
      <Navbar hashBase="/" />
      <main className="company-page">
        <a href="/">← Zur Startseite</a>
        {path === '/ueber-uns' && <Team standalone />}
        {path === '/referenzen' && (
          <>
            <h1>Kunden und Projekte der Ventpro GmbH</h1>
            <p>Die Aufnahmen zeigen einen Lüftungsanschluss und eine Lüftungsleitung vor und nach der Reinigung. Mit den Schiebereglern können Sie die Ablagerungen und die gereinigten Innenflächen direkt vergleichen.</p>
            <Results />
            <References />
            <Projects />
          </>
        )}
        {path === '/kontakt' && (
          <>
            <h1>Kontakt und Offerte für Ihre Lüftungsreinigung</h1>
            <p>Ventpro GmbH · Kleinwilhöhe 2 · 6048 Horw</p>
            <p><a href="tel:+41783316101">+41 78 331 61 01</a> · <a href="mailto:info@ventpro.ch">info@ventpro.ch</a></p>
            <p>Für <a href="/verwaltungen">Mehrfamilienhäuser</a> helfen uns die Anzahl Wohnungen und die Adresse der Liegenschaft. Für eine <a href="/hygieneinspektion">Hygieneinspektion</a> nennen Sie uns bitte die Anzahl Anlagen.</p>
            <OfferProvider><Offer /></OfferProvider>
          </>
        )}
      </main>
    </>
  );
}
