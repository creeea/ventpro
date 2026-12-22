import React, { useEffect } from 'react';
import './Landing.css';
import Navbar from './Navbar';
import Services from './Services';
import Audiences, { OfferProvider, Offer } from './Audiences';
import Team from './Team';
import References from './References';
import Projects from './Projects';
import Results from './Results';

function Landing() {
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id) return;
    const scrollToTarget = () => {
      document.getElementById(id)?.scrollIntoView();
    };
    scrollToTarget();
    const timer = window.setTimeout(scrollToTarget, 50);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />

      <div className="hero" id="hero">
        <div className="hero-content">
          <header className="hero-heading">
            <h1>Lüftungsreinigung und <span className="highlighted-text-no-underline">Hygieneinspektion</span></h1>
            <p className="hero-subtitle">Ihr Spezialist für Lüftungshygiene</p>
          </header>
          <div className="hero-text">
            <p className="hero-description">
              Die Ventpro GmbH ist auf die professionelle Lüftungsreinigung in Luzern und der gesamten
              Zentralschweiz spezialisiert. Wir reinigen Lüftungsanlagen und Lüftungsleitungen in
              Wohnhäusern, Gewerbe- und Industriebauten. Bei der Hygieneinspektion prüfen wir den
              Zustand Ihrer Anlage und zeigen Ihnen, wo Handlungsbedarf besteht.
            </p>
            <div className="hero-buttons">
              <a href="#offerte" className="hero-button hero-button-primary">
                Unverbindliche Offerte anfordern
              </a>
              <a href="tel:+41783316101" className="hero-button">
                <i className="fas fa-phone"></i> +41 78 331 61 01
              </a>
              <a href="mailto:info@ventpro.ch" className="hero-button">
                <i className="fas fa-envelope"></i> info@ventpro.ch
              </a>
            </div>
          </div>
          <div className="circle-animation">
            <img src={process.env.PUBLIC_URL + '/logo_outside.png'} alt="Logo der Ventpro GmbH, Lüftungsreinigung aus Horw" className="logo-image" />
            <img src={process.env.PUBLIC_URL + '/logo_inside.png'} alt="" className="logo-image-inner" />
            <div className="air-dots" aria-hidden="true">
              {[...Array(40)].map((_, i) => (
                <div key={i} className={`air-dot ${i % 3 === 0 ? 'white' : ''}`}></div>
              ))}
            </div>
          </div>
          <div className="hero-separator"></div>
        </div>
      </div>
      <OfferProvider>
        <Audiences />
        <div id="services">
          <Services />
        </div>
        <Results />
        <References />
        <Projects />
        <Team />
        <Offer />
      </OfferProvider>
    </>
  );
}

export default Landing;
