import React from 'react';
import './Services.css';

const SERVICES = [
  {
    title: 'Hygieneinspektion',
    text: 'Inspektion Ihrer Lüftungsanlagen nach SWKI VA104-01. Wir beurteilen den Hygienezustand der Anlage und dokumentieren den Befund.',
  },
  {
    title: 'Desinfektion von Lüftungsanlagen',
    text: 'Desinfektion von Lüftungsanlagen zur Reduktion von Keimen, Bakterien und Schimmelpilzen.',
  },
  {
    title: 'Reinigung KWL',
    text: 'Reinigung von Wohnungslüftungen in Wohnungen und Einfamilienhäusern.',
  },
  {
    title: 'Reinigung Industrie- & Gewerbeanlagen',
    text: 'Reinigung von Lüftungsanlagen, Lüftungsleitungen und Lüftungskanälen in Industrie und Gewerbe. Angepasst an Ihre Anforderungen und Betriebszeiten.',
  },
  {
    title: 'Reinigung WC-Lüftungsanlagen',
    text: 'Reinigung von WC-Lüftungsanlagen zur Verbesserung der Hygiene und zur Reduktion von Gerüchen.',
  },
  {
    title: 'Kamera-Inspektion',
    text: 'Moderne Kameratechnik für präzise Einblicke in Ihre Lüftungsanlagen mit Fotodokumentation. Wir machen das Unsichtbare sichtbar.',
  },
];

function Services() {
  return (
    <section className="services-section">
      <h2>Unsere Dienstleistungen</h2>
      <div className="services-grid">
        {SERVICES.map((service) => (
          <div className="service-card" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services; 