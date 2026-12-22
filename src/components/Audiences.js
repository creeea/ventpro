import React, { createContext, useContext, useEffect, useState } from 'react';
import './Services.css';
import './Audiences.css';

const GROUPS = [
  {
    id: 'privat',
    title: 'Privatpersonen',
    focus: 'Einfamilienhäuser und Eigentumswohnungen',
    text: 'Eine saubere Lüftungsanlage trägt zu einer guten Raumluftqualität und einem angenehmen Wohnklima in Ihrem Zuhause bei. Im Laufe der Jahre können sich trotz regelmässigem Filterwechsel Staub, Pollen und weitere Verunreinigungen in den Lüftungsleitungen und im Lüftungsgerät ablagern.',
    detail: [
      'Wir von der Ventpro GmbH in Horw sind auf die professionelle Reinigung von Lüftungsanlagen spezialisiert. Ob Einfamilienhaus oder Eigentumswohnung, wir reinigen Ihre Komfortlüftung vom Lüftungsgerät über die Zu- und Abluftleitungen bis hin zu den Luftauslässen in den einzelnen Räumen.',
      'Gemeinsam bringen wir über 30 Jahre Erfahrung in der Planung und Ausführung von Lüftungsanlagen sowie im Service mit. Als Hygieneinspektoren der Kategorie A beurteilen wir den hygienischen Zustand Ihrer Anlage und beraten Sie fachkundig zu Reinigung, Filterwechsel und Unterhalt.',
      'Bei der Ausführung legen wir besonderen Wert auf eine sorgfältige und saubere Arbeitsweise sowie einen schonenden Umgang mit Ihrer Einrichtung. Auf Wunsch dokumentieren wir den Zustand Ihrer Lüftungsanlage vor und nach der Reinigung mit Fotos.',
      'Gerne besichtigen wir Ihre Lüftungsanlage, beraten Sie persönlich und erstellen Ihnen eine unverbindliche Offerte für Ihr Zuhause.',
    ],
  },
  {
    id: 'verwaltung',
    organizationLabel: 'Verwaltung',
    title: 'Verwaltungen',
    focus: 'Mehrfamilienhäuser und Liegenschaften',
    text: 'Wir unterstützen Immobilienverwaltungen bei der fachgerechten Reinigung und Kontrolle von Lüftungsanlagen in Wohnliegenschaften. Von der Objektaufnahme bis zur Ausführung bieten wir eine zuverlässige und koordinierte Abwicklung.',
    detail: [
      'Wir von der Ventpro GmbH in Horw sind auf die professionelle Reinigung von Lüftungsleitungen und -kanälen spezialisiert. In Wohngebäuden reinigen wir das Leitungsnetz vom zentralen Lüftungsgerät bis zu den Auslässen in den einzelnen Räumen. In Gewerbe- und Industriebauten übernehmen wir auch umfangreiche Reinigungen weit verzweigter Kanalnetze.',
      'Gemeinsam bringen wir über 30 Jahre Erfahrung in der Planung und Ausführung von Lüftungsanlagen sowie im Service mit. Als Hygieneinspektoren der Kategorie A beurteilen wir den hygienischen Zustand Ihrer Anlage und zeigen Ihnen, welche Massnahmen für Reinigung und Unterhalt sinnvoll sind.',
      'Für Ihre Verwaltung übernehmen wir auch die Organisation vor Ort. In bewohnten Liegenschaften erstellen wir den Terminplan, informieren die Bewohnenden und klären den Zutritt mit der Hauswartung. Bei gewerblich genutzten Flächen stimmen wir die Arbeiten mit den Betrieben ab.',
      'Gerne besichtigen wir Ihre Anlage und zeigen Ihnen vor Ort, wo eine Reinigung sinnvoll ist.',
    ],
  },
  {
    id: 'unternehmen',
    organizationLabel: 'Unternehmen',
    title: 'Unternehmen',
    focus: 'Gewerbe, Industrie und öffentliche Gebäude',
    text: 'Die Ventpro GmbH reinigt Lüftungsanlagen, Lüftungsleitungen und Lüftungskanäle in gewerblichen und öffentlichen Gebäuden. Wir unterstützen Unternehmen von der Beurteilung des Reinigungsumfangs bis zur fachgerechten Ausführung.',
    detail: [
      'Gerne offerieren wir Ihnen die Lüftungsreinigung für Ihre nächsten Submissionen und Kundenanfragen. Auch wenn sich in einem laufenden Projekt oder bei einem Serviceeinsatz Reinigungsbedarf zeigt, unterstützen wir Sie von der Begehung bis zur Ausführung.',
      'Die Ventpro GmbH in Horw ist auf die professionelle Reinigung von Lüftungsleitungen und -kanälen spezialisiert. Wir übernehmen Erstreinigungen vor der Inbetriebnahme ebenso wie umfangreiche Reinigungen bestehender Kanalnetze und Monoblöcke.',
      'Für Submissionen kalkulieren wir die Arbeiten anhand Ihres Leistungsverzeichnisses und weisen die Preise pro Position aus. Bei einer direkten Anfrage genügt zunächst eine kurze Beschreibung der Anlage und der gewünschten Arbeiten.',
      'Gemeinsam bringen wir über 30 Jahre Erfahrung in der Planung und Ausführung von Lüftungsanlagen sowie im Service mit. Als Hygieneinspektoren der Kategorie A führen wir auch Hygieneinspektionen nach SWKI VA104-01 durch.',
    ],
  },
];

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  company: '',
  address: '',
  note: '',
};

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'b565571b-ea13-46b4-89ab-0a1a3bd831fb';

const OfferContext = createContext(null);

export function OfferProvider({ children }) {
  const [selectedId, setSelectedId] = useState(null);
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const selected = GROUPS.find((group) => group.id === selectedId) || null;

  const selectGroup = (id, scroll = true) => {
    setSelectedId(id);
    if (id !== selectedId) setValues(current => ({ ...current, company: '' }));
    setStatus((current) => (current === 'hint' ? 'idle' : current));
    if (!scroll) return;
    window.requestAnimationFrame(() => {
      document.getElementById('offerte')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const update = (field) => (event) => {
    const next = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues((current) => ({ ...current, [field]: next }));
    setStatus((current) => (current === 'hint' ? 'idle' : current));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!selected || status === 'sending') return;
    if (event.currentTarget.elements.botcheck?.checked) return;
    const required = [values.name, values.email, values.address, values.note];
    if (selected.organizationLabel) required.push(values.company);
    if (!required.every(value => value.trim())) {
      setStatus('hint');
      return;
    }

    const lines = [
      `Anfrageweg: ${selected.title}`,
      'Online-Preis: keiner. Die Offerte berechnet die Ventpro GmbH anhand dieser Angaben.',
      `Name: ${values.name}`,
      `Telefon: ${values.phone}`,
      `E-Mail: ${values.email}`,
      `Objektadresse: ${values.address.trim()}`,
    ];

    if (selected.organizationLabel) {
      lines.push(`${selected.organizationLabel}: ${values.company.trim()}`);
    }

    lines.push(`Bemerkung: ${values.note.trim()}`);

    const subject = `Offertanfrage ${selected.title}`;
    setStatus('sending');

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: 'Ventpro GmbH | Website',
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: lines.join('\n'),
          replyto: values.email,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Senden fehlgeschlagen');
      }
      setValues(EMPTY);
      setStatus('sent');
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <OfferContext.Provider value={{ selected, selectGroup, values, update, submit, status }}>
      {children}
    </OfferContext.Provider>
  );
}

function useOffer() {
  return useContext(OfferContext);
}

function AudienceIcon({ id }) {
  const props = {
    className: 'audience-icon',
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (id === 'privat') {
    return (
      <svg {...props}>
        <path d="M8 22 24 9l16 13" />
        <path d="M13 20.5V39h22V20.5" />
        <path d="M21 39V28h6v11" />
      </svg>
    );
  }

  if (id === 'verwaltung') {
    return (
      <svg {...props}>
        <path d="M10 40V12h28v28" />
        <path d="M10 40h28" />
        <path d="M16 18h4M24 18h4M16 25h4M24 25h4M16 32h4M24 32h4" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M6 40h36" />
      <path d="M12 40V26h26v14" />
      <path d="M12 26l6.5-8 6.5 8 6.5-8 6.5 8" />
      <path d="M22 40v-8h6v8" />
      <path d="M8 24V15h3v9" />
    </svg>
  );
}

function Audiences() {
  const [openId, setOpenId] = useState(null);
  const open = GROUPS.find((group) => group.id === openId) || null;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpenId(null);
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <section className="services-section audiences-section" id="zielgruppen">
      <p className="audience-experience">
        <strong>30 Jahre</strong> Erfahrung in der Lüftungsbranche
      </p>
      <h2>Unsere Lösungen für Sie</h2>
      <p className="audiences-lead">
        Ob Privatperson, Immobilienverwaltung oder Unternehmen, wir bieten Ihnen professionelle Lüftungshygiene, abgestimmt auf Ihre individuellen Anforderungen.
      </p>
      <div className="services-grid">
        {GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            className="service-card audience-card"
            onClick={() => setOpenId(group.id)}
          >
            <AudienceIcon id={group.id} />
            <h3>{group.title}</h3>
            <p className="audience-focus">{group.focus}</p>
          </button>
        ))}
      </div>
      {open && (
        <div className="audience-modal" onClick={() => setOpenId(null)}>
          <div
            className="audience-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="audience-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="audience-modal-close" onClick={() => setOpenId(null)} autoFocus>
              Schliessen
            </button>
            <h3 id="audience-modal-title">{open.title}</h3>
            <p>{open.text}</p>
            {open.detail?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

const requiredHint = 'Bitte füllen Sie alle Pflichtfelder aus, damit wir Ihre Anfrage bearbeiten können. Vielen Dank!';

export function Offer() {
  const { selected, selectGroup, values, update, submit, status } = useOffer();

  return (
    <section className="services-section offer-section" id="offerte">
      <h2>Unverbindliche Offerte</h2>
      <p className="audiences-lead">
        {selected
          ? selected.text
          : 'Wählen Sie Privatpersonen, Verwaltungen oder Unternehmen. Die Anfrage bleibt unverbindlich.'}
      </p>
      <form className="offer-form" onSubmit={submit}>
        <input type="checkbox" name="botcheck" className="offer-botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <fieldset className="offer-groups" aria-label="Kundengruppe">
          {GROUPS.map((group) => (
            <label key={group.id} className={selected?.id === group.id ? 'is-selected' : ''}>
              <input
                type="radio"
                name="zielgruppe"
                value={group.id}
                checked={selected?.id === group.id}
                onChange={() => selectGroup(group.id, false)}
                required
              />
              {group.title}
            </label>
          ))}
        </fieldset>
        <div className="offer-grid">
          <label>
            <span>
              {selected?.id === 'privat' ? 'Name' : 'Ansprechpartner'}
              <abbr className="offer-required" title="Pflichtfeld">*</abbr>
            </span>
            <input type="text" name="name" value={values.name} onChange={update('name')} autoComplete="name" />
          </label>
          <label>
            <span>Telefon</span>
            <input type="tel" name="phone" value={values.phone} onChange={update('phone')} autoComplete="tel" />
          </label>
          <label>
            <span>
              E-Mail
              <abbr className="offer-required" title="Pflichtfeld">*</abbr>
            </span>
            <input type="email" name="email" value={values.email} onChange={update('email')} autoComplete="email" />
          </label>

          {selected?.organizationLabel && (
            <label>
              <span>{selected.organizationLabel}<abbr className="offer-required" title="Pflichtfeld">*</abbr></span>
              <input type="text" name="company" aria-required="true" autoComplete="organization" value={values.company} onChange={update('company')} />
            </label>
          )}

          <label className={selected?.organizationLabel ? 'offer-span' : undefined}>
            <span>Objektadresse<abbr className="offer-required" title="Pflichtfeld">*</abbr></span>
            <input type="text" name="address" aria-required="true" value={values.address} onChange={update('address')} />
          </label>

          <label className="offer-span">
            <span>Bemerkung<abbr className="offer-required" title="Pflichtfeld">*</abbr></span>
            <textarea name="note" aria-required="true" value={values.note} onChange={update('note')} />
          </label>
        </div>

        <p className="offer-privacy" id="offer-privacy">
          Beim Absenden übermittelt Web3Forms Ihre Angaben an die Ventpro GmbH. Dabei können Ihre Daten
          unter anderem in Indien und den USA bearbeitet werden. Mehr dazu in der{' '}
          <a href="/datenschutz" target="_blank" rel="noopener noreferrer">Datenschutzerklärung</a> (neuer Tab).
          Alternativ erreichen Sie uns direkt unter <a href="mailto:info@ventpro.ch">info@ventpro.ch</a>.
        </p>
        <button type="submit" className="hero-button offer-submit" aria-describedby="offer-privacy" disabled={!selected || status === 'sending'}>
          {status === 'sending' ? 'Wird gesendet …' : 'Offerte anfordern'}
        </button>
        {status === 'hint' && (
          <p className="offer-status" role="status">{requiredHint}</p>
        )}
        {status === 'sent' && (
          <p className="offer-status" role="status">Die Anfrage ist unterwegs. Die Ventpro GmbH meldet sich bei Ihnen.</p>
        )}
        {status === 'error' && (
          <p className="offer-status is-error" role="alert">Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@ventpro.ch.</p>
        )}
      </form>
    </section>
  );
}

export default Audiences;
