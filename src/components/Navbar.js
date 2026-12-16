import React, { useState } from 'react';

function Navbar({ hashBase = '' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo"></div>
        <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <a href={`${hashBase}#offerte`} onClick={closeMenu}>Offerte</a>
          <a href={`${hashBase}#services`} onClick={closeMenu}>Dienstleistungen</a>
          <a href={`${hashBase}#references`} onClick={closeMenu}>Referenzen</a>
          <a href={`${hashBase}#team`} onClick={closeMenu}>Team</a>
          <a href={`${hashBase}#footer`} onClick={closeMenu}>Kontakt</a>
        </div>
        <div className="mobile-menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
