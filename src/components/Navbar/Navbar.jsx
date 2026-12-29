import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Menu, X } from "lucide-react";
import NavLinks from "./NavLinks";
import AuthButtons from "./AuthButtons";
import "./Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  // Add shadow after the user scrolls down
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close the mobile menu when the screen becomes desktop-size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <nav className="navbar__inner" aria-label="Main navigation">
        <Link to="/" className="navbar__logo" onClick={closeMenu}>
          <span className="navbar__logo-icon">
            <MapPin size={20} />
          </span>
          <span className="navbar__logo-text">FindIt</span>
        </Link>

        <div className="navbar__desktop-links">
          <NavLinks variant="desktop" />
        </div>

        <div className="navbar__desktop-auth">
          <AuthButtons variant="desktop" />
        </div>

        <button
          type="button"
          className="navbar__toggle"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="navbar__mobile-panel">
          <NavLinks variant="mobile" onNavigate={closeMenu} />
          <AuthButtons variant="mobile" onNavigate={closeMenu} />
        </div>
      )}
    </header>
  );
}

export default Navbar;