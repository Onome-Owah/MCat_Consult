import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./NavBar.css"; // <-- CSS file we'll create next

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo as image */}
        <Link to="/" className="logo-link">
          <img src="/images/logo.png" alt="MCAT Consult" className="logo" />
        </Link>

        {/* Hamburger button */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <div className={isOpen ? "line rotate1" : "line"}></div>
          <div className={isOpen ? "line fade" : "line"}></div>
          <div className={isOpen ? "line rotate2" : "line"}></div>
        </div>

        {/* Links */}
        <div className={isOpen ? "nav-links open" : "nav-links"}>
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={location.pathname === "/about" ? "active" : ""}
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            to="/services"
            className={location.pathname === "/services" ? "active" : ""}
            onClick={() => setIsOpen(false)}
          >
            Services
          </Link>
          <Link
            to="/contact"
            className={location.pathname === "/contact" ? "active" : ""}
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
