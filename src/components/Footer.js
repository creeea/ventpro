import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img
            src={`${process.env.PUBLIC_URL}/ventprologo.png`}
            alt=""
            className="footer__logo"
          />
          <div>
            <p className="footer__name">VentPro</p>
            <p className="footer__tagline">Lüftungshygiene mit Anspruch.</p>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__section">
            <h4>Mail</h4>
            <a href="mailto:info@ventpro.ch">info@ventpro.ch</a>
          </div>
          <div className="footer__section">
            <h4>Handelsregister</h4>
            <p>CH-100.4.819.465-1</p>
          </div>
          <div className="footer__section">
            <h4>Adresse</h4>
            <p>
              Kleinwilhöhe 2
              <br />
              6048 Horw
            </p>
          </div>
          <div className="footer__section">
            <h4>Dokumente</h4>
            <a
              href={`${process.env.PUBLIC_URL}/Vorstellung Ventpro.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Vorstellung Ventpro
            </a>
            <a
              href={`${process.env.PUBLIC_URL}/AGB_Ventpro_GmbH.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              AGB von Ventpro
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} VentPro. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
