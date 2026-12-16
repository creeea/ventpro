import React from 'react';
import inspection from '../assets/inspektion.png';
import disinfection from '../assets/desinfektion.jpg';
import residential from '../assets/kwl.jpg';
import industrial from '../assets/industrie.jpg';
import exhaust from '../assets/wc.jpg';
import camera from '../assets/kamera.jpg';
import './Services.css';

const SERVICES = [
  {
    title: 'Hygieneinspektion',
    image: inspection,
    text: 'Inspektion Ihrer Lüftungsanlagen nach SWKI VA104-01. Wir beurteilen den Hygienezustand der Anlage und dokumentieren den Befund.',
  },
  {
    title: 'Desinfektion von Lüftungsanlagen',
    image: disinfection,
    text: 'Desinfektion von Lüftungsanlagen zur Reduktion von Keimen, Bakterien und Schimmelpilzen.',
  },
  {
    title: 'Reinigung KWL',
    image: residential,
    text: 'Reinigung von Wohnungslüftungen in Wohnungen und Einfamilienhäusern.',
  },
  {
    title: 'Reinigung Industrie- & Gewerbeanlagen',
    image: industrial,
    text: 'Reinigung von Lüftungsanlagen, Lüftungsleitungen und Lüftungskanälen in Industrie und Gewerbe. Angepasst an Ihre Anforderungen und Betriebszeiten.',
  },
  {
    title: 'Reinigung WC-Lüftungsanlagen',
    image: exhaust,
    text: 'Reinigung von WC-Lüftungsanlagen zur Verbesserung der Hygiene und zur Reduktion von Gerüchen.',
  },
  {
    title: 'Kamera-Inspektion',
    image: camera,
    text: 'Moderne Kameratechnik für präzise Einblicke in Ihre Lüftungsanlagen mit Fotodokumentation. Wir machen das Unsichtbare sichtbar.',
  },
];

function Services() {
  return (
    <section className="services-section">
      <h2>Unsere Dienstleistungen</h2>
      <div className="services-grid">
        {SERVICES.map((service) => (
          <div
            className="service-card"
            key={service.title}
            style={{ '--service-image': `url("${service.image}")` }}
          >
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
