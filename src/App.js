import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './components/Landing';
import Footer from './components/Footer';
import { HygieneinspektionPage, LueftungsreinigungPage } from './components/ServicePage';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/lueftungsreinigung" element={<LueftungsreinigungPage />} />
          <Route path="/hygieneinspektion" element={<HygieneinspektionPage />} />
        </Routes>
        <div id="footer">
        <Footer />
        </div>
        
      </div>
    </Router>
  );
}

export default App;
