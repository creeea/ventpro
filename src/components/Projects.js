import React, { useEffect, useRef, useState } from 'react';
import './Projects.css';

const projects = [
  { name: 'Geistlich Pharma Wohlhausen', file: 'geistlich-pharma-wohlhausen.webp' },
  { name: 'Pilatusmarkt Kriens', file: 'pilatusmarkt-kriens.webp' },
  { name: 'Jaeger LeCoultre Luzern', file: 'jaeger-lecoultre-luzern.webp' },
  { name: 'Migros Oberdorf', file: 'migros-oberdorf.webp' },
  { name: 'Migros Papieri Cham', file: 'migros-papieri-cham.webp' },
  { name: 'Einkaufscenter Urnertor', file: 'einkaufscenter-urnertor.webp' },
  { name: 'WÜB Fuchsloch Oberwil', file: 'wueb-fuchsloch-oberwil.jpg' },
  { name: 'Feuerwehr Horw', file: 'feuerwehr-horw.webp' },
  { name: 'IWC Schaffhausen Luzern', file: 'iwc-schaffhausen-luzern.webp' },
  { name: 'Chopard Boutique Luzern', file: 'chopard-boutique-luzern.webp' },
  { name: 'WÜB Kleinwilhöhe Horw', file: 'wueb-kleinwilhoehe-horw.webp' },
  { name: 'Hotel Krone Sihlbrugg', file: 'hotel-krone-sihlbrugg.webp' },
  { name: 'WÜB Weitblick Gisikon', file: 'wueb-weitblick-gisikon.webp' },
  { name: 'MFH Lauerzring Kriens', file: 'mfh-lauerzring-kriens.webp' },
  { name: 'WÜB Bahnhofstrasse Ebikon', file: 'wueb-bahnhofstrasse-ebikon.webp' },
  { name: 'WG Fluematt Dagmersellen', file: 'wg-fluematt-dagmersellen.webp' },
  { name: 'Aquacenter Obwalden', file: 'aquacenter-obwalden.webp' },
  { name: 'Alterswohnheim Sonne Inwil', file: 'alterswohnheim-sonne-inwil.jpg' },
  { name: 'Sarnencenter', file: 'sarnencenter.webp' },
  { name: 'WÜB Malters', file: 'wueb-malters.webp' },
  { name: 'Coop Sarnen', file: 'coop-sarnen.webp' },
];

function Controls({ onMove, children }) {
  return (
    <div className="project-controls">
      <button type="button" aria-label="Vorheriges Projekt" onClick={() => onMove(-1)}>←</button>
      <span aria-live="polite">{children}</span>
      <button type="button" aria-label="Nächstes Projekt" onClick={() => onMove(1)}>→</button>
    </div>
  );
}

export default function Projects() {
  const track = useRef(null);
  const dialog = useRef(null);
  const [first, setFirst] = useState(0);
  const [visible, setVisible] = useState(3);
  const [selected, setSelected] = useState(null);
  const current = projects[selected];

  function step() {
    const [a, b] = track.current.children;
    return b.offsetLeft - a.offsetLeft;
  }

  useEffect(() => {
    const row = track.current;
    function measure() {
      if (!step()) return;
      setVisible(Math.round(row.clientWidth / step()));
      setFirst(Math.round(row.scrollLeft / step()));
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  function move(direction) {
    const row = track.current;
    const end = row.scrollWidth - row.clientWidth;
    if (direction > 0 && row.scrollLeft >= end - 1) row.scrollLeft = 0;
    else if (direction < 0 && row.scrollLeft <= 1) row.scrollLeft = end;
    else row.scrollLeft = (first + direction) * step();
  }

  function changePhoto(direction) {
    setSelected(index => (index + direction + projects.length) % projects.length);
  }

  return (
    <section className="projects" id="projekte" aria-labelledby="projects-title">
      <h2 id="projects-title">Unsere ausgeführten Projekte</h2>
      <div className="project-track" ref={track}
        onScroll={event => setFirst(Math.round(event.currentTarget.scrollLeft / step()) || 0)}>
        {projects.map(({ name, file }, index) => (
          <button key={file} type="button" className="project-card" aria-haspopup="dialog"
            onClick={() => {
              setSelected(index);
              dialog.current.showModal();
            }}>
            <span>{name}</span>
            <img src={'/projekte/' + file} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <Controls onMove={move}>
        {visible > 1 ? `${first + 1}–${Math.min(first + visible, projects.length)}` : first + 1} / {projects.length}
      </Controls>
      <dialog ref={dialog} className="project-view" aria-labelledby="project-name"
        onClose={() => setSelected(null)}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') changePhoto(-1);
          if (event.key === 'ArrowRight') changePhoto(1);
        }}>
        <button type="button" className="project-close" aria-label="Schliessen"
          onClick={() => dialog.current.close()}>×</button>
        {current && (
          <>
            <h3 id="project-name">{current.name}</h3>
            <img src={'/projekte/' + current.file} alt={current.name} />
            <Controls onMove={changePhoto}>{selected + 1} / {projects.length}</Controls>
          </>
        )}
      </dialog>
    </section>
  );
}
