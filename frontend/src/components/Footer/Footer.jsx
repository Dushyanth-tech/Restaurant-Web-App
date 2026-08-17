import {
  FiInstagram,
  FiFacebook,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from "react-icons/fi";
import "./Footer.css";

function Footer({
  brand = "Aurelia",
  tagline = "Fine Dining & Stay",
  phone = "+91 98765 43210",
  email = "reserve@aurelia.com",
  address = "Belagavi, Karnataka",
  hours = "12 PM — 11 PM, Daily",
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-inner">
          <div className="footer-brand-col">
            <p className="footer-brand-name">{brand}</p>
            <p className="footer-brand-tagline">{tagline}</p>
            <p className="footer-brand-note">
              A quiet address for slow evenings, considered plates, and
              rooms built for rest.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" aria-label="Facebook"><FiFacebook /></a>
            </div>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Explore</p>
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#rooms">Rooms</a>
            <a href="#signature">Chef's Signature</a>
            <a href="#offers">Packages</a>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Visit</p>
            <a href="#reserve">Reserve a Table</a>
            <a href="#testimonials">Guest Stories</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col footer-contact-col">
            <p className="footer-col-title">Contact</p>
            <p className="footer-contact-line">
              <FiMapPin /> {address}
            </p>
            <p className="footer-contact-line">
              <FiClock /> {hours}
            </p>
            <a
              className="footer-contact-line footer-contact-link"
              href={`tel:${phone.replace(/\s/g, "")}`}
            >
              <FiPhone /> {phone}
            </a>
            <a
              className="footer-contact-line footer-contact-link"
              href={`mailto:${email}`}
            >
              <FiMail /> {email}
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copyright">
            © {year} {brand}. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <span className="footer-divider">·</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;