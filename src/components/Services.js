import React from 'react';
import { services } from './serviceData';
import './Services.css';

export default function Services() {
  return (
    <section className="services-section">
      <h2>Unsere Dienstleistungen</h2>
      <div className="services-grid">
        {services.map(service => (
          <a
            className="service-card service-link"
            key={service.path}
            href={service.path}
            style={{ '--service-image': `url("${service.image}")` }}
          >
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <span>Mehr erfahren <span aria-hidden="true">→</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
