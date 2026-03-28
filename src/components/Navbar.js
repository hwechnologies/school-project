import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 🔥 Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

      {/* 🔥 Logo */}
      <div className="logo-container">
        <img src="/images/logo.png" alt="Logo" className="logo" />
      </div>

      {/* 🔥 Hamburger Icon */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* 🔥 Menu */}
      <div className={`navbar-right ${menuOpen ? "active" : ""}`}>
        
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/academics" onClick={() => setMenuOpen(false)}>
          Academics
        </Link>

        <Link to="/coursespage" onClick={() => setMenuOpen(false)}>
          Courses
        </Link>

        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>

        <Link to="/enquiry" onClick={() => setMenuOpen(false)}>
          Enquiry
        </Link>

        <Link to="/faqs" onClick={() => setMenuOpen(false)}>
          FAQs
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;