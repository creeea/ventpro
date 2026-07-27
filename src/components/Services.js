import React from 'react';
import './Services.css';

const services = [
  {
    title: 'Hygiene-Inspektion',
    description:
      'Inspektion Ihrer Lüftungsanlagen nach SWKI VA104-01. Wir identifizieren potenzielle Gesundheitsrisiken und stellen sicher, dass Ihre Anlagen den gesetzlichen Standards entsprechen.',
  },
  {
    title: 'Desinfektion von Lüftungsanlagen',
    description:
      'Gründliche Desinfektion zur Beseitigung von Keimen, Bakterien und Schimmelpilzen. Wir sorgen für hygienisch einwandfreie Luftqualität in Ihren Räumen.',
  },
  {
    title: 'Reinigung KWL',
    description:
      'Spezialisierte Reinigung von kontrollierten Wohnraumlüftungsanlagen. Wir gewährleisten optimale Luftqualität und Energieeffizienz für Ihr Zuhause.',
  },
  {
    title: 'Reinigung Industrie- & Gewerbeanlagen',
    description:
      'Umfassende Reinigung von industriellen und gewerblichen Lüftungsanlagen. Angepasst an Ihre spezifischen Anforderungen und Betriebszeiten.',
  },
  {
    title: 'Reinigung WC-Lüftungsanlagen',
    description:
      'Hygienische Reinigung von WC-Lüftungsanlagen. Wir beseitigen Gerüche und sorgen für ein angenehmes Raumklima.',
  },
  {
    title: 'Kamera-Inspektion',
    description:
      'Moderne Kameratechnik für präzise Einblicke in Ihre Lüftungsanlagen mit Fotodokumentation. Wir machen das Unsichtbare sichtbar.',
  },
];

function Services() {
  return (
    <section className="section services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Leistungen</p>
          <h2 className="section-title" id="services-title">
            Unsere Dienstleistungen
          </h2>
          <p className="section-lead">
            Von der Inspektion bis zur Desinfektion — alles aus einer Hand, mit Fokus auf Hygiene,
            Sicherheit und saubere Luft.
          </p>
        </header>

        <div className="services__grid">
          {services.map((service, index) => (
            <article className="card service-card" key={service.title}>
              <span className="service-card__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
