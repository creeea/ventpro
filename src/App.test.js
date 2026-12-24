import { readFileSync } from 'fs';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { services } from './components/serviceData';
import { pages } from './pages';

beforeAll(() => {
  const template = new DOMParser().parseFromString(readFileSync('public/index.html', 'utf8'), 'text/html');
  document.head.appendChild(template.querySelector('meta[name="description"]'));
});

test.each(['/', '/lueftungsreinigung'])('lists nine linked services at %s', path => {
  window.history.replaceState({}, '', path);
  const { container } = render(<App />);
  const cards = container.querySelectorAll('a.service-link');
  expect(cards).toHaveLength(9);
  expect(new Set(Array.from(cards, card => card.pathname))).toEqual(new Set(services.map(s => s.path)));
  expect(container.querySelector('.footer-area a')).toBeNull();
});

test.each(services)('renders service at $path on direct navigation', service => {
  window.history.replaceState({}, '', service.path);
  render(<App />);
  expect(screen.getByRole('main').querySelector('img')).toBeNull();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(service.heading || service.title);
  expect(document.title).toContain(service.seo);
  expect(document.querySelector('meta[name="description"]')?.content).toContain(service.text);
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://ventpro.ch' + service.path);
  expect(screen.getByRole('link', { name: /Unverbindliche Offerte/ })).toHaveAttribute('href', '/#offerte');
});

test.each(['Privatpersonen', 'Verwaltungen', 'Unternehmen'])('shows the required fields notice for %s', group => {
  window.history.replaceState({}, '', '/');
  render(<App />);
  fireEvent.click(screen.getByRole('radio', { name: group }));
  const hint = 'Bitte füllen Sie alle Pflichtfelder aus, damit wir Ihre Anfrage bearbeiten können. Vielen Dank!';
  expect(screen.queryByText(hint)).not.toBeInTheDocument();
  expect(screen.queryByText(/Zielgruppe|Objektart/)).not.toBeInTheDocument();
  const address = screen.getByLabelText(/Objektadresse/);
  const note = screen.getByLabelText(/Bemerkung/);
  expect(screen.queryByLabelText(/Gebäudeart|Anlagen und Arbeiten/)).not.toBeInTheDocument();
  if (group === 'Privatpersonen') {
    expect(document.querySelector('input[name="company"]')).toBeNull();
  } else {
    const company = screen.getByRole('textbox', { name: group === 'Verwaltungen' ? /Verwaltung/ : /Unternehmen/ });
    expect(company).toBeRequired();
    fireEvent.change(company, { target: { value: 'Test AG' } });
  }
  expect(address).toBeRequired();
  expect(note).toBeRequired();
  fireEvent.click(screen.getByRole('button', { name: 'Offerte anfordern' }));
  expect(screen.getByRole('status')).toHaveTextContent(hint);
  fireEvent.change(screen.getByLabelText(/E-Mail/), { target: { value: 'test@example.org' } });
  fireEvent.change(screen.getByLabelText(/Name|Ansprechpartner/), { target: { value: 'Test' } });
  fireEvent.change(address, { target: { value: 'Teststrasse 1' } });
  expect(screen.queryByText(hint)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Offerte anfordern' }));
  expect(screen.getByRole('status')).toHaveTextContent(hint);
  fireEvent.change(address, { target: { value: '   ' } });
  fireEvent.change(note, { target: { value: 'Lüftungsreinigung' } });
  fireEvent.click(screen.getByRole('button', { name: 'Offerte anfordern' }));
  expect(screen.getByRole('status')).toHaveTextContent(hint);
  if (group !== 'Privatpersonen') {
    fireEvent.change(address, { target: { value: 'Teststrasse 1' } });
    fireEvent.change(document.querySelector('input[name="company"]'), { target: { value: ' ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Offerte anfordern' }));
    expect(screen.getByRole('status')).toHaveTextContent(hint);
  }
});

test('keeps privacy information in the footer and removes the form notice', () => {
  window.history.replaceState({}, '', '/');
  const { container } = render(<App />);
  expect(container.querySelector('footer a[href="/datenschutz"]')).toHaveTextContent('Datenschutzerklärung');
  expect(container.querySelector('form')).not.toHaveTextContent(/Web3Forms/);
  expect(container.querySelector('form button[type="submit"]')).not.toHaveAttribute('aria-describedby', 'offer-privacy');
});

test('renders the privacy notice with all website providers', () => {
  window.history.replaceState({}, '', '/datenschutz');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Datenschutzerklärung');
  expect(screen.getByRole('main')).toHaveTextContent(/Netlify.*Google Fonts.*Web3Forms/);
});

test.each(['/', '/referenzen'])('loads all customer logos before scrolling on %s', path => {
  window.history.replaceState({}, '', path);
  const { container } = render(<App />);
  const track = container.querySelector('.logo-track');
  const images = Array.from(track.querySelectorAll('img'));
  expect(track.style.getPropertyValue('--logo-count')).toBe('10');
  expect(images).toHaveLength(20);
  expect(track.querySelector('img[alt="Gemeinde Horw"]')).toHaveAttribute('src', '/gemeinde-horw.webp');
  expect(track.querySelectorAll('img[src="/kundenlogo-tuerkis.png"]')).toHaveLength(2);
  expect(images[1]).toHaveAttribute('alt', 'AS Komfort');
  expect(images[1]).toHaveAttribute('src', '/as-komfort.webp');
  const firstPass = images.slice(0, images.length / 2);
  expect(images.slice(firstPass.length).map(img => img.src)).toEqual(firstPass.map(img => img.src));
  for (const img of firstPass) {
    expect(img).toHaveAttribute('loading', 'eager');
    expect(readFileSync('public' + img.getAttribute('src')).length).toBeGreaterThan(0);
  }
});

test('shows the homepage sections in order and keeps both comparisons independent', () => {
  window.history.replaceState({}, '', '/');
  const { container } = render(<App />);
  expect(container.querySelector('#services + #projekte + #references + #ergebnisse + #team')).toBeInTheDocument();
  const sliders = container.querySelectorAll('#ergebnisse input[type="range"]');
  expect(sliders).toHaveLength(2);
  fireEvent.change(sliders[0], { target: { value: '25' } });
  fireEvent.change(sliders[1], { target: { value: '75' } });
  expect(sliders[0].closest('.comparison').style.getPropertyValue('--split')).toBe('25%');
  expect(sliders[1].closest('.comparison').style.getPropertyValue('--split')).toBe('75%');
});

test('lists individual projects and cycles through full photos', () => {
  window.history.replaceState({}, '', '/');
  const { container } = render(<App />);
  const section = container.querySelector('#projekte');
  const cards = section.querySelectorAll('.project-card');
  expect(cards).toHaveLength(21);
  expect(new Set(Array.from(cards, card => card.textContent)).size).toBe(21);
  for (const card of cards) {
    expect(readFileSync('public' + card.querySelector('img').getAttribute('src')).length).toBeGreaterThan(0);
  }
  const dialog = section.querySelector('dialog');
  dialog.showModal = jest.fn();
  fireEvent.click(cards[20]);
  expect(dialog.showModal).toHaveBeenCalled();
  expect(dialog.querySelector('h3')).toHaveTextContent('Alterswohnheim Sonne Inwil');
  fireEvent.click(dialog.querySelector('[aria-label="Nächstes Projekt"]'));
  expect(dialog.querySelector('h3')).toHaveTextContent('WÜB Kleinwilhöhe Horw');
  expect(cards[1]).toHaveTextContent('Pilatusmarkt Kriens');
  expect(cards[2]).toHaveTextContent('Migros Papieri Cham');
  fireEvent.keyDown(dialog, { key: 'ArrowLeft' });
  expect(dialog.querySelector('img')).toHaveAttribute('src', '/projekte/alterswohnheim-sonne-inwil.jpg');
});

test('all subpages are included in the sitemap and Netlify rewrites', () => {
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  const rules = readFileSync('public/_redirects', 'utf8').trim().split(/\r?\n/).map(line => line.split(/\s+/));
  for (const { path } of pages) {
    expect(sitemap).toContain(`<loc>https://ventpro.ch${path}</loc>`);
    if (path !== '/') expect(rules).toContainEqual([path, path + '.html', '200']);
  }
});
