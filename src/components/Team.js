import React from 'react';
import './Team.css';

const members = [
  {
    name: 'Patrick Horat',
    role: 'Mitgründer',
    email: 'p.horat@ventpro.ch',
    phone: '+41 78 331 61 01',
    phoneHref: 'tel:+41783316101',
    image: 'horat.png',
    credentials: [
      'Hygieneinspektor A',
      'Sanitärinstallateur EFZ',
      'Anschlussbewilligung Niv 15',
      'Servicetechniker Lüftung & Klima',
    ],
  },
  {
    name: 'Joël Bachmann',
    role: 'Mitgründer',
    email: 'j.bachmann@ventpro.ch',
    phone: '+41 78 331 61 02',
    phoneHref: 'tel:+41783316102',
    image: 'bachmann.png',
    credentials: [
      'Hygieneinspektor A',
      'Lüftungsanlagenbauer EFZ',
      'Gebäudetechnikplaner Lüftung EFZ',
      'Dipl. Gebäudetechniker HF mit Schwerpunkt Klima',
    ],
  },
];

function Team() {
  return (
    <section className="section team" aria-labelledby="team-title">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Menschen</p>
          <h2 className="section-title" id="team-title">
            Unschlagbares Team
          </h2>
          <p className="section-lead">
            Zwei Spezialisten, ein Anspruch: saubere Anlagen, klare Kommunikation und
            zuverlässige Ergebnisse.
          </p>
        </header>

        <div className="team__grid">
          {members.map((member) => (
            <article className="card team-card" key={member.name}>
              <div className="team-card__media">
                <img
                  src={`${process.env.PUBLIC_URL}/${member.image}`}
                  alt={member.name}
                />
              </div>
              <div className="team-card__body">
                <h3>{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
                <div className="team-card__contacts">
                  <a href={`mailto:${member.email}`}>{member.email}</a>
                  <a href={member.phoneHref}>{member.phone}</a>
                </div>
                <ul className="team-card__list">
                  {member.credentials.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
