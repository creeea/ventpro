import React from 'react';
import './Team.css';

const Team = ({ standalone = false }) => {
  return (
    <div className="team" id="team">
      <div className="team-container">
        {standalone ? <h1>Über die Ventpro GmbH in Horw</h1> : <h2>Über uns</h2>}
        <p className="team-subtitle">
          Lüftungshygiene mit Fachkompetenz aus Planung, Ausführung und Service
        </p>
        
        <div className="team-grid">
          <div className="team-item">
            <div className="team-icon">
              <img loading="lazy" src={process.env.PUBLIC_URL + '/horat-schwarz.webp'} alt="Patrick Horat" />
            </div>
            <h3>Patrick Horat</h3>
            <p className="team-position">Geschäftsführer &amp; Mitgründer</p>
            <p className="team-email"><a href="mailto:p.horat@ventpro.ch"><i>p.horat@ventpro.ch</i></a></p>
            <p className="team-phone"><a href="tel:+41783316101">+41 78 331 61 01</a></p>
            
            <div className="education-section">
              <div className="education-card">
                <ul className="education-list">
                  <li>Hygieneinspektor A</li>
                  <li>Servicetechniker Lüftung & Klima</li>
                  <li>Anschlussbewilligung Niv 15</li>
                  <li>Ressourcenplaner</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="team-item">
            <div className="team-icon">
              <img loading="lazy" src={process.env.PUBLIC_URL + '/bachmann.webp'} alt="Joël Bachmann" />
            </div>
            <h3>Joël Bachmann</h3>
            <p className="team-position">Geschäftsführer &amp; Mitgründer</p>
            <p className="team-email"><a href="mailto:j.bachmann@ventpro.ch"><i>j.bachmann@ventpro.ch</i></a></p>
            <p className="team-phone"><a href="tel:+41783316102">+41 78 331 61 02</a></p>
            
            <div className="education-section">
              <div className="education-card">
                <ul className="education-list">
                  <li>Hygieneinspektor A</li>
                  <li>Lüftungsanlagenbauer EFZ</li>
                  <li>Gebäudetechnikplaner Lüftung EFZ</li>
                  <li>Dipl. Gebäudetechniker HF mit Schwerpunkt Klima</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="team-summary">
          <p>
            Unsere beruflichen Wurzeln liegen in der Montage. Von dort führten uns unsere Wege in die
            Planung und<br />
            Projektleitung sowie in den Service für Lüftungs- und Klimaanlagen. Heute
            vereinen wir bei der Ventpro GmbH <strong>über 30 Jahre Berufserfahrung</strong>, davon mehrere Jahre im Unterhalt.
            Wir beschäftigen heute sechs Mitarbeitende.
          </p>
          <p>
            Wir kennen Lüftungsanlagen vom ersten Plan bis zum laufenden Betrieb. Als Hygieneinspektoren
            der Kategorie A beurteilen wir den Zustand Ihrer Anlage und zeigen Ihnen, welche Massnahmen
            sinnvoll sind. Von der Inspektion über die Reinigung und Wartung bis zur Instandsetzung
            und Dokumentation erhalten Sie bei uns alles aus einer Hand.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;
