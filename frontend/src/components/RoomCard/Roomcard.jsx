import { FaStar } from "react-icons/fa";
import {
  FiUsers,
  FiMaximize,
  FiWifi,
  FiCoffee,
  FiSun,
  FiDroplet,
} from "react-icons/fi";
import "./Roomcard.css";

const amenityIcons = {
  wifi: <FiWifi title="Free Wi-Fi" />,
  breakfast: <FiCoffee title="Breakfast Included" />,
  view: <FiSun title="Scenic View" />,
  pool: <FiDroplet title="Private Pool" />,
};

const Roomcard = ({ room, onBookClick }) => {
  const {
    name,
    type,
    image,
    description,
    size,
    guests,
    beds,
    amenities = [],
    rating,
    reviews,
    price,
    originalPrice,
    isAvailable,
    isFeatured,
  } = room;

  return (
    <>
    <div className={`roomcard ${!isAvailable ? "roomcard--soldout" : ""}`}>
      <div className="room-info">
        <div className="room-image">
          <img src={image} alt={name} />

          <span className="room-type-badge">{type}</span>

          {isFeatured && <span className="room-featured-badge">Featured</span>}

          {!isAvailable && (
            <div className="room-soldout-overlay">
              <span>Currently Unavailable</span>
            </div>
          )}

          <div className="room-meta-strip">
            <span>
              <FiMaximize /> {size} sq.ft
            </span>
            <span>
              <FiUsers /> {guests} Guests
            </span>
          </div>
        </div>

        <div className="room-content">
          <div className="room-title-row">
            <h2>{name}</h2>
            <span className="room-beds">{beds}</span>
          </div>

          <p>{description}</p>

          {amenities.length > 0 && (
            <div className="room-amenities">
              {amenities.map((a) => (
                <span key={a} className="amenity-chip">
                  {amenityIcons[a]}
                </span>
              ))}
            </div>
          )}

          <div className="room-rating">
            <FaStar />
            <span>{rating}</span>
            <small>({reviews} Reviews)</small>
          </div>

          <div className="room-bottom">
            <div className="room-price">
              <strong>₹{price.toLocaleString("en-IN")}</strong>
              <span className="per-night">/ night</span>
              {originalPrice && (
                <del>₹{originalPrice.toLocaleString("en-IN")}</del>
              )}
            </div>

            <button
              className="room-book-btn"
              disabled={!isAvailable}
              onClick={() => onBookClick(room)}
            >
              {isAvailable ? "Book Now" : "Notify Me"}
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Roomcard;
