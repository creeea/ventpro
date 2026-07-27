import React, { useState } from 'react';
import './Contact.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzdnyobk';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    _gotcha: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _gotcha: form._gotcha,
          _subject: `Nachricht von ${form.name}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Formspree request failed');
      }

      setForm({ name: '', email: '', message: '', _gotcha: '' });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Kontakt</p>
          <h2 className="section-title" id="contact-title">
            Schreiben Sie uns eine Nachricht
          </h2>
          <p className="section-lead">
            Schildern Sie uns kurz Ihr Anliegen — wir melden uns schnellstmöglich bei Ihnen.
          </p>
        </header>

        <div className="contact__layout">
          <aside className="card contact__info">
            <h3>Direkt erreichen</h3>
            <ul>
              <li>
                <span>E-Mail</span>
                <a href="mailto:info@ventpro.ch">info@ventpro.ch</a>
              </li>
              <li>
                <span>Telefon</span>
                <a href="tel:+41783316101">+41 78 331 61 01</a>
              </li>
              <li>
                <span>Adresse</span>
                <p>
                  Kleinwilhöhe 2
                  <br />
                  6048 Horw
                </p>
              </li>
            </ul>
          </aside>

          <form className="card contact__form" onSubmit={handleSubmit} noValidate={false}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ihr Name"
                required
                autoComplete="name"
                disabled={status === 'submitting'}
              />
            </label>
            <label>
              E-Mail
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="ihre@email.ch"
                required
                autoComplete="email"
                disabled={status === 'submitting'}
              />
            </label>
            <label>
              Nachricht
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Schreiben Sie uns eine Nachricht..."
                required
                rows={6}
                disabled={status === 'submitting'}
              />
            </label>

            {/* Honeypot for bots — leave empty */}
            <input
              type="text"
              name="_gotcha"
              value={form._gotcha}
              onChange={handleChange}
              className="contact__honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Wird gesendet…' : 'Nachricht senden'}
            </button>

            {status === 'success' && (
              <p className="contact__status contact__status--success" role="status">
                Danke! Ihre Nachricht wurde gesendet. Wir melden uns bald.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__status contact__status--error" role="alert">
                Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie an{' '}
                <a href="mailto:info@ventpro.ch">info@ventpro.ch</a>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
