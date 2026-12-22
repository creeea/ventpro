import React, { useState } from 'react';
import openingBefore from '../assets/anschluss-vorher.jpg';
import openingAfter from '../assets/anschluss-nachher.webp';
import ductBefore from '../assets/rohr-vorher.webp';
import ductAfter from '../assets/rohr-nachher.webp';
import './Results.css';

function Comparison({ title, type, before, after }) {
  const [position, setPosition] = useState(50);
  return (
    <figure>
      <div className={`comparison ${type}`} style={{ '--split': position + '%' }}>
        <img className="after" src={after} alt={title + ' nach der Reinigung'} loading="lazy" />
        <div className="before">
          <img src={before} alt={title + ' vor der Reinigung'} loading="lazy" />
        </div>
        {position >= 32 && <span className="before-label">Vorher</span>}
        {position <= 68 && <span className="after-label">Nachher</span>}
        <div className="comparison-line" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 10l-6 6 6 6M20 10l6 6-6 6" />
          </svg>
        </div>
        <input type="range" min="0" max="100" value={position}
          aria-label={title + ' vor und nach der Reinigung vergleichen'}
          aria-valuetext={`${position} % vorher, ${100 - position} % nachher`}
          onChange={event => setPosition(Number(event.target.value))} />
      </div>
    </figure>
  );
}

export default function Results() {
  return (
    <section className="results" id="ergebnisse" aria-labelledby="results-title">
      <h2 id="results-title">Unsere Arbeit im direkten Vergleich</h2>
      <div className="results-grid">
        <Comparison title="Lüftungsanschluss" type="opening" before={openingBefore} after={openingAfter} />
        <Comparison title="Lüftungsleitung" type="duct" before={ductBefore} after={ductAfter} />
      </div>
    </section>
  );
}
