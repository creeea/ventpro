import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './components/Landing';
import Footer from './components/Footer';
import PrivacyPage from './components/PrivacyPage';
import ServicePage from './components/ServicePage';
import CompanyPage from './components/CompanyPage';
import { pages } from './pages';
import usePageMeta from './usePageMeta';

function Page({ page }) {
  usePageMeta(page);
  if (page.path === '/') return <Landing />;
  if (page.path === '/datenschutz') return <PrivacyPage />;
  if (page.service) return <ServicePage service={page.service} />;
  return <CompanyPage path={page.path} />;
}

export function Site() {
  return (
    <div className="app">
      <Routes>
        {pages.map(page => (
          <Route key={page.path} path={page.path} element={<Page page={page} />} />
        ))}
        <Route path="*" element={<main><h1>Seite nicht gefunden</h1><a href="/">Zur Startseite</a></main>} />
      </Routes>
      <div id="footer"><Footer /></div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter><Site /></BrowserRouter>
  );
}

export default App;
