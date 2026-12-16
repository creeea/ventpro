import React, { useEffect } from 'react';
import './Landing.css';
import Navbar from './Navbar';
import Services from './Services';
import Audiences, { OfferProvider, Offer } from './Audiences';
import Team from './Team';
import References from './References';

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
          <div className="hero-text">
            <h1><span className="hero-line">Lüftungsreinigung</span> <span className="hero-line-rest"><span className="hero-and">und </span><span className="highlighted-text-no-underline">Hygieneinspektion</span></span></h1>
            <p className="hero-description">
              Professionelle Lüftungsreinigung in Luzern und der Zentralschweiz. Ventpro reinigt Lüftungsanlagen, Lüftungsleitungen und Lüftungskanäle und führt Hygieneinspektionen durch.
            </p>
            <p className="contact-prompt">Fordern Sie unverbindlich eine Offerte an.</p>
            <div className="hero-buttons">
              <a href="#offerte" className="hero-button hero-button-primary">
                Offerte anfordern
              </a>
              <a href="tel:+41783316102" className="hero-button">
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
            <div className="air-dots">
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
        <References />
        <div id="team">
          <Team />
        </div>
        <Offer />
      </OfferProvider>
    </>
  );
}

export default Landing; 