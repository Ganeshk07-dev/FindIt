import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__bar">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">
            <MapPin size={20} />
          </span>
          <span className="navbar__logo-text">FindIt</span>
        </Link>
        <span className="footer__copy">
          © {new Date().getFullYear()} FindIt. Reuniting people with the things they lose.
        </span>
      </div>
    </footer>
  );
}

export default Footer;