import React from 'react';
import './References.css';

const LOGOS = [
  { src: '/fluma.png', alt: 'Flüma Klima AG' },
  { src: '/coop.png', alt: 'Coop' },
  { src: '/anis.png', alt: 'Anis Lufttechnik GmbH' },
  { src: '/mago.svg', alt: 'MAGO Lüftung' },
  { src: '/migros.png', alt: 'Migros' },
  { src: '/stadt-luzern.png', alt: 'Stadt Luzern' },
  { src: '/baettig-bucher.png', alt: 'Bättig & Bucher Immobilien' },
];

function References() {
  const band = [...LOGOS, ...LOGOS];

  return (
    <section className="references" id="references">
      <h2>Referenzen</h2>
      <div className="logo-band" aria-label="Referenzen">
        <div className="logo-track">
          {band.map((logo, index) => (
            <div className="logo-item" key={`${logo.alt}-${index}`} aria-hidden={index >= LOGOS.length}>
              <img loading="lazy" src={process.env.PUBLIC_URL + logo.src} alt={index >= LOGOS.length ? '' : logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default References;
