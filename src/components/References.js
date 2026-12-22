import React from 'react';
import './References.css';

const LOGOS = [
  { src: '/fluma.png', alt: 'Flüma Klima AG' },
  { src: '/as-komfort.webp', alt: 'AS Komfort', ratio: '266 / 112' },
  { src: '/coop.png', alt: 'Coop' },
  { src: '/gemeinde-horw.webp', alt: 'Gemeinde Horw', ratio: '335 / 150', width: '68%', filter: 'horw-on-dark' },
  { src: '/anis.png', alt: 'Anis Lufttechnik GmbH' },
  { src: '/mago.svg', alt: 'MAGO Lüftung' },
  { src: '/migros.png', alt: 'Migros' },
  { src: '/kundenlogo-tuerkis.png', alt: 'Türkis-graues Kundenlogo', ratio: '2.1', width: '68%', filter: 'teal-on-dark' },
  { src: '/stadt-luzern.png', alt: 'Stadt Luzern', ratio: '550 / 216', width: '68%' },
  { src: '/imboden-solista.webp', alt: 'Imboden Solista', ratio: '379 / 132' },
];

function References() {
  const band = [...LOGOS, ...LOGOS];

  return (
    <section className="references" id="references">
      <h2>Kunden</h2>
      {/* Remove the white matte on screen, keeping blue marks and light lettering. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <filter id="customer-on-dark" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="
              1.6 0 -1.6 0 1
              0.8 0 -0.8 0 1
              0.2 0 -0.2 0 1
              -1.65 0 0 1.55 0" />
          </filter>
          {/* Horw: preserve RGB. Unlike white, the yellow crest has very little blue. */}
          <filter id="horw-on-dark" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix" values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 -3 2.85 0" result="horw" />
            {/* A fine outer edge keeps the original black type legible on dark surfaces. */}
            <feMorphology in="horw" operator="dilate" radius="1" x="45%" width="57%" result="edge" />
            <feFlood floodColor="white" floodOpacity="0.8" result="light" />
            <feComposite in="light" in2="edge" operator="in" result="outline" />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="horw" />
            </feMerge>
          </filter>
          <filter id="teal-on-dark" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="
              2.2 -2.2 0 0 0.88
              1.2 -1.2 0 0 0.88
              1.2 0 -1.2 0 0.88
              -1.4 0 0 1.4 0" />
          </filter>
        </defs>
      </svg>
      <div className="logo-band" aria-label="Kunden">
        <div className="logo-track" style={{ '--logo-count': LOGOS.length }}>
          {band.map((logo, index) => (
            <div className="logo-item" key={`${logo.alt}-${index}`} aria-hidden={index >= LOGOS.length}>
              <img
                className={logo.ratio ? 'customer-on-dark' : undefined}
                style={logo.ratio ? {
                  aspectRatio: logo.ratio,
                  width: logo.width,
                  filter: logo.filter ? `url(#${logo.filter})` : undefined,
                } : undefined}
                loading="eager"
                src={process.env.PUBLIC_URL + logo.src}
                alt={index >= LOGOS.length ? '' : logo.alt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default References;
