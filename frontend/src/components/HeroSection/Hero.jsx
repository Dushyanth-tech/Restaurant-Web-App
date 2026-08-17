import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero({
  eyebrow = "A Quiet Address",
  title = "Stay Where Time Slows Down",
  subtitle = "Rooms and suites shaped around light, space, and stillness — set apart from the noise of the everyday.",
  location = "Coastal Karnataka, India",
  image = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80",
}) {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-image-container">
        <img src={image} alt="" className="hero-image" />
      </div>

      <div className="hero-content">
        <span className="hero-eyebrow">{eyebrow}</span>
        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>

        <div className="hero-meta">
          <FiMapPin />
          <span>{location}</span>
        </div>

        <div className="hero-actions">
          <button
            className="hero-btn-primary"
            onClick={() => navigate("/rooms")}
          >
            Book Your Stay
            <FiArrowRight />
          </button>
          <button className="hero-btn-ghost" onClick={() => navigate("/menu")}>
            Explore Menus
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;