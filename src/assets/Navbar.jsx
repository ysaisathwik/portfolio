import React from 'react';
import { Link } from 'react-scroll';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">
      <div className="container">
        <a className="navbar-brand" href="#">Sathwik</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item"><Link className="nav-link" to="about" smooth={true} duration={500}>About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="skills" smooth={true} duration={500}>Skills</Link></li>
            <li className="nav-item"><Link className="nav-link" to="projects" smooth={true} duration={500}>Projects</Link></li>
            <li className="nav-item"><Link className="nav-link" to="contact" smooth={true} duration={500}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
