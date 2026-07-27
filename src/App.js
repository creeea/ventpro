import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './components/Landing';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Landing />} />
          </Routes>
        </main>
        <div id="footer">
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
