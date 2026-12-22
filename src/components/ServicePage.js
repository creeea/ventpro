import React from 'react';
import Navbar from './Navbar';
import Services from './Services';
import './ServicePage.css';

export const overview = {
  path: '/lueftungsreinigung',
  title: 'Lüftungsreinigung in Luzern und der Zentralschweiz',
  seo: 'Lüftungsreinigung in Luzern und der Zentralschweiz',
  text: 'Wir reinigen Komfortlüftungen, Abluftanlagen und industrielle Kanalnetze in Luzern und der Zentralschweiz.',
  intro: <>Vom Einfamilienhaus bis zur Produktionshalle klären wir mit Ihnen, welche Anlagenteile gereinigt werden sollen. Für Wohnüberbauungen koordinieren wir auf Wunsch die Termine mit der <a href="/verwaltungen">Verwaltung</a> und den Bewohnenden.</>,
};

export default function ServicePage({ service }) {
  const { title, heading, intro, steps, question, answer } = service;

  return (
    <>
      <Navbar hashBase="/" />
      <main className="service-detail">
        <nav aria-label="Brotkrumennavigation">
          <a href="/">Ventpro GmbH</a> / <a href="/lueftungsreinigung">Dienstleistungen</a>
        </nav>
        <div className="service-intro">
          <strong>Horw · Luzern · Zentralschweiz</strong>
          <h1>{heading || title}</h1>
          <p>{intro}</p>
          <a className="service-cta" href="/#offerte">Unverbindliche Offerte anfordern</a>
        </div>
        {steps ? (
          <>
            <h2>So gehen wir vor</h2>
            <ol className="service-steps">
              {steps.map(([name, detail]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
            <section className="service-question">
              <h2>{question}</h2>
              <p>{answer}</p>
              <a href="mailto:info@ventpro.ch">info@ventpro.ch</a>
              <a href="tel:+41783316101">+41 78 331 61 01</a>
            </section>
            <a href="/lueftungsreinigung">Alle Leistungen rund um die Lüftungsreinigung →</a>
          </>
        ) : <Services />}
      </main>
    </>
  );
}
