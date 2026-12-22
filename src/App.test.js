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

test('links to privacy information from the footer and preserves the form in its tab', () => {
  window.history.replaceState({}, '', '/');
  const { container } = render(<App />);
  expect(container.querySelector('footer a[href="/datenschutz"]')).toHaveTextContent('Datenschutzerklärung');
  expect(container.querySelector('form a[href="/datenschutz"]')).toHaveAttribute('target', '_blank');
  expect(container.querySelector('form button[type="submit"]')).toHaveAccessibleDescription(/Web3Forms/);
});

test('renders the privacy notice with all website providers', () => {
  window.history.replaceState({}, '', '/datenschutz');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Datenschutzerklärung');
  expect(screen.getByRole('main')).toHaveTextContent(/Netlify.*Google Fonts.*Web3Forms/);
});

test('all subpages are included in the sitemap and Netlify rewrites', () => {
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  const rules = readFileSync('public/_redirects', 'utf8').trim().split(/\r?\n/).map(line => line.split(/\s+/));
  for (const { path } of pages) {
    expect(sitemap).toContain(`<loc>https://ventpro.ch${path}</loc>`);
    if (path !== '/') expect(rules).toContainEqual([path, path + '.html', '200']);
  }
});
