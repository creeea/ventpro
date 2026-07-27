import React, { useEffect, useRef, useState } from 'react';
import './References.css';

function AnimatedCounter({ endValue, suffix = '', active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    setCount(0);
    const duration = 1200;
    const start = performance.now();

    let frameId;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(endValue * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, endValue]);

  return (
    <span className="metric__value">
      {count}
      {suffix}
    </span>
  );
}

function References() {
  const metricsRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section references" aria-labelledby="references-title">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Partnerschaft</p>
          <h2 className="section-title" id="references-title">
            Unser Partner
          </h2>
          <p className="section-lead">
            Vertrauen, Qualität und gemeinsame Werte — in der Zentralschweiz und darüber hinaus.
          </p>
        </header>

        <div className="references__layout">
          <article className="card partner-card">
            <h3>Zusammenarbeit mit Flüma Klima AG</h3>
            <p>
              In der Zentralschweiz arbeiten wir eng mit führenden Unternehmen unterschiedlichster
              Branchen zusammen. Besonders stolz sind wir auf unsere Partnerschaft mit Flüma Klima AG.
              Diese Kooperation steht für Vertrauen, Qualität und gemeinsame Werte.
            </p>
            <a
              href="https://www.fluema.ch/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary partner-card__cta"
            >
              Zur Website
            </a>
          </article>

          <a
            href="https://www.fluema.ch/"
            target="_blank"
            rel="noreferrer"
            className="card partner-logo"
            aria-label="Flüma Klima AG Website"
          >
            <img
              src={`${process.env.PUBLIC_URL}/flüma4.png`}
              alt="Flüma Klima AG"
            />
          </a>
        </div>

        <div className="metrics" ref={metricsRef}>
          <div className="card metric">
            <p className="metric__label">Erfahrung in der Lüftungsbranche</p>
            <AnimatedCounter endValue={25} suffix=" Jahre" active={active} />
          </div>
          <div className="card metric">
            <p className="metric__label">Ausgeführte Aufträge</p>
            <AnimatedCounter endValue={157} active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default References;
