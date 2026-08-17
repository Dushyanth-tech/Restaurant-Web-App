import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "../Modal/Login/AuthModal";
import {
  FiMenu,
  FiX,
  FiPhone,
  FiMapPin,
  FiClock,
  FiInstagram,
  FiFacebook,
  FiChevronDown,
} from "react-icons/fi";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label:"Rooms", to:"/rooms" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/", hash: "#contact" },
];

const MENU_CATEGORIES = [
  "All",
  "Starters",
  "Soups",
  "Salads",
  "Main Course",
  "Pasta",
  "Pizza",
  "Seafood",
  "Desserts",
  "Drinks",
];

function Navbar({
  brand = "Aurelia",
  tagline = "Fine Dining",
  phone = "+91 98765 43210",
  address = "Belagavi, Karnataka",
  hours = "12 PM — 11 PM",
  onReserve = () => {},
  onCategoryChange = () => {},
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuTabsOpen, setMenuTabsOpen] = useState(false);
  const closeTimer = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) setMenuTabsOpen(false);
  }, [menuOpen]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const openDropdown = () => {
    clearTimeout(closeTimer.current);
    setMenuTabsOpen(true);
  };

  const closeDropdown = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenuTabsOpen(false), 150);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    onCategoryChange(category);
    navigate(category === "All" ? "/menu" : `/menu?category=${encodeURIComponent(category)}`);
  };

  const renderCategoryTabs = (onTabClick) =>
    MENU_CATEGORIES.map((category) => (
      <button
        key={category}
        type="button"
        className={`menu-subnav-tab ${activeCategory === category ? "active" : ""}`}
        onClick={() => {
          handleCategoryClick(category);
          onTabClick?.();
        }}
      >
        {category}
      </button>
    ));

  // Renders a router Link. If the link has a hash (e.g. Contact -> "/#contact"),
  // it always routes through the pathname + hash so it works from any page,
  // not just the page where that section actually lives.
  const renderNavLink = (link, className, onClick) => (
    <Link
      to={{ pathname: link.to, hash: link.hash }}
      className={className}
      onClick={onClick}
    >
      {link.label}
    </Link>
  );

  return (
    <>
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="utility-bar">
        <div className="utility-inner">
          <div className="utility-group">
            <span className="utility-item">
              <FiClock /> {hours}
            </span>
            <span className="utility-item">
              <FiMapPin /> {address}
            </span>
          </div>

          <div className="utility-group">
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="utility-item utility-phone">
              <FiPhone /> {phone}
            </a>
            <span className="utility-socials">
              <a href="#" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" aria-label="Facebook"><FiFacebook /></a>
            </span>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand">
            <span className="navbar-brand-name">{brand}</span>
            <span className="navbar-brand-tagline">{tagline}</span>
          </Link>

          <nav className="navbar-links">
            {NAV_LINKS.map((link) =>
              link.label === "Menu" ? (
                <div
                  key={link.label}
                  className="navbar-menu-item"
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                >
                  <Link to={link.to} className="navbar-link">
                    {link.label}
                    <FiChevronDown className={`navbar-link-caret ${menuTabsOpen ? "open" : ""}`} />
                  </Link>

                  <div className={`menu-subnav-dropdown ${menuTabsOpen ? "open" : ""}`}>
                    <div className="menu-subnav-inner">
                      {renderCategoryTabs()}
                    </div>
                  </div>
                </div>
              ) : (
                <span key={link.label}>
                  {renderNavLink(link, "navbar-link")}
                </span>
              )
            )}
          </nav>

          <div className="navbar-actions">
            <button className="navbar-reserve-btn" onClick={() => setAuthOpen(true)}>
              Log In
            </button>
          </div>

          <button
            className="navbar-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {menuOpen && (
          <div className="navbar-mobile-menu">
            {NAV_LINKS.map((link) =>
              link.label === "Menu" ? (
                <div key={link.label} className="navbar-mobile-menu-item">
                  <button
                    type="button"
                    className="navbar-mobile-link navbar-mobile-menu-toggle"
                    onClick={() => setMenuTabsOpen((prev) => !prev)}
                  >
                    {link.label}
                    <FiChevronDown className={`navbar-link-caret ${menuTabsOpen ? "open" : ""}`} />
                  </button>

                  {menuTabsOpen && (
                    <div className="menu-subnav-mobile">
                      {renderCategoryTabs(() => setMenuTabsOpen(false))}
                    </div>
                  )}
                </div>
              ) : (
                renderNavLink(link, "navbar-mobile-link", () => setMenuOpen(false))
              )
            )}

            <div className="navbar-mobile-meta">
              <span><FiClock /> {hours}</span>
              <span><FiMapPin /> {address}</span>
              <a href={`tel:${phone.replace(/\s/g, "")}`}><FiPhone /> {phone}</a>
            </div>

            <button
              className="navbar-reserve-btn full-width"
              onClick={() => setAuthOpen(true)}
            >
              Log In
            </button>
          </div>
        )}
      </div>
    </header>
    <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode="login"
      />
    </>
  );
}

export default Navbar;