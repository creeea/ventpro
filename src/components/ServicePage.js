import React from 'react';
import './Landing.css';
import Navbar from './Navbar';
import usePageMeta from '../usePageMeta';

function ServicePage({ path, title, description, heading, text, relatedHref, relatedLabel }) {
  usePageMeta({ title, description, path });

  return (
    <div className="hero topic-page">
      <Navbar hashBase="/" />
      <div className="hero-content">
        <div className="hero-text">
          <h1>{heading}</h1>
          <p className="hero-description">{text}</p>
          <div className="hero-buttons">
            <a href="/#offerte" className="hero-button hero-button-primary">Offerte anfordern</a>
            <a href={relatedHref} className="hero-button">{relatedLabel}</a>
          </div>
        </div>
        <div className="circle-animation">
          <img
            src={process.env.PUBLIC_URL + '/logo_outside.png'}
            alt="Logo der Ventpro GmbH, Lüftungsreinigung aus Horw"
            className="logo-image"
          />
          <img
            src={process.env.PUBLIC_URL + '/logo_inside.png'}
            alt=""
            className="logo-image-inner"
          />
        </div>
      </div>
    </div>
  );
}

export function LueftungsreinigungPage() {
  return (
    <ServicePage
      path="/lueftungsreinigung"
      title="Lüftungsreinigung Luzern und Zentralschweiz | Ventpro GmbH"
      description="Ventpro reinigt Lüftungsanlagen, Kanäle und Wohnungslüftungen in Luzern und der Zentralschweiz. Unverbindliche Offerte anfordern."
      heading="Lüftungsreinigung in Luzern und der Zentralschweiz"
      text="Ventpro reinigt Lüftungsanlagen, Lüftungskanäle und Wohnungslüftungen (KWL) in Luzern und der Zentralschweiz. Dazu gehören Anlagen in Wohnungen, Einfamilienhäusern, Gewerbe und Industrie, inklusive WC-Lüftungen. Die Arbeiten stimmen wir auf Ihre Anlage und Ihre Betriebszeiten ab."
      relatedHref="/hygieneinspektion"
      relatedLabel="Hygieneinspektion"
    />
  );
}

export function HygieneinspektionPage() {
  return (
    <ServicePage
      path="/hygieneinspektion"
      title="Hygieneinspektion von Lüftungsanlagen | Ventpro GmbH"
      description="Hygieneinspektion von Lüftungsanlagen nach SWKI VA104-01 in Luzern und der Zentralschweiz. Ventpro dokumentiert den Befund."
      heading="Hygieneinspektion von Lüftungsanlagen"
      text="Ventpro GmbH prüft Lüftungsanlagen in Luzern und der Zentralschweiz nach SWKI VA104-01. Wir beurteilen den Hygienezustand der Anlage und dokumentieren den Befund. Daraus sehen Sie, ob eine Reinigung oder eine Desinfektion nötig ist."
      relatedHref="/lueftungsreinigung"
      relatedLabel="Lüftungsreinigung"
    />
  );
}
