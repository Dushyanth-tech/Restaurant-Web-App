import { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";
import "./BookingModal.css";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  checkIn: "",
  checkOut: "",
  guests: "",
  roomType: "",
  notes: "",
};

const ROOM_TYPES = ["Deluxe Room", "Suite", "Villa", "Ocean View Room"];

function BookingModal({ isOpen, onClose = () => {}, onSubmit = () => {}, room = null }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setForm({
        ...initialForm,
        roomType: room?.type || "",
        guests: room?.guests ? String(room.guests) : "",
      });
      setErrors({});
    }
  }, [isOpen, room]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.phone.trim()) next.phone = "Phone number is required";
    if (!form.checkIn) next.checkIn = "Pick a check-in date";
    if (!form.checkOut) next.checkOut = "Pick a check-out date";
    if (
      form.checkIn &&
      form.checkOut &&
      new Date(form.checkOut) <= new Date(form.checkIn)
    ) {
      next.checkOut = "Check-out must be after check-in";
    }
    if (!form.guests || Number(form.guests) < 1)
      next.guests = "Enter number of guests";
    if (!form.roomType) next.roomType = "Select a room type";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="booking-overlay" onMouseDown={handleOverlayClick}>
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <button
          type="button"
          className="booking-close"
          onClick={onClose}
          aria-label="Close booking form"
        >
          <FiX />
        </button>

        <span className="booking-eyebrow">Book your stay</span>
        <h2 id="booking-title" className="booking-title">
          {room ? room.name : "Reserve Your Room"}
        </h2>
        <p className="booking-subtitle">
          {room
            ? `${room.type} · ₹${room.price.toLocaleString("en-IN")} / night`
            : "Tell us your dates and we'll hold your room."}
        </p>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <div className="booking-field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? "invalid" : ""}
            />
            {errors.name && <span className="booking-error">{errors.name}</span>}
          </div>

          <div className="booking-row">
            <div className="booking-field">
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={handleChange}
                className={errors.phone ? "invalid" : ""}
              />
              {errors.phone && (
                <span className="booking-error">{errors.phone}</span>
              )}
            </div>

            <div className="booking-field">
              <label htmlFor="email">Email (optional)</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="booking-row">
            <div className="booking-field">
              <label htmlFor="checkIn">Check-in</label>
              <input
                id="checkIn"
                name="checkIn"
                type="date"
                value={form.checkIn}
                onChange={handleChange}
                className={errors.checkIn ? "invalid" : ""}
              />
              {errors.checkIn && (
                <span className="booking-error">{errors.checkIn}</span>
              )}
            </div>

            <div className="booking-field">
              <label htmlFor="checkOut">Check-out</label>
              <input
                id="checkOut"
                name="checkOut"
                type="date"
                value={form.checkOut}
                onChange={handleChange}
                className={errors.checkOut ? "invalid" : ""}
              />
              {errors.checkOut && (
                <span className="booking-error">{errors.checkOut}</span>
              )}
            </div>
          </div>

          <div className="booking-row">
            <div className="booking-field">
              <label htmlFor="guests">Guests</label>
              <input
                id="guests"
                name="guests"
                type="number"
                min="1"
                placeholder="2"
                value={form.guests}
                onChange={handleChange}
                className={errors.guests ? "invalid" : ""}
              />
              {errors.guests && (
                <span className="booking-error">{errors.guests}</span>
              )}
            </div>

            <div className="booking-field">
              <label htmlFor="roomType">Room type</label>
              <select
                id="roomType"
                name="roomType"
                value={form.roomType}
                onChange={handleChange}
                className={errors.roomType ? "invalid" : ""}
              >
                <option value="" disabled>
                  Select a room
                </option>
                {ROOM_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.roomType && (
                <span className="booking-error">{errors.roomType}</span>
              )}
            </div>
          </div>

          <div className="booking-field">
            <label htmlFor="notes">Special requests (optional)</label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Early check-in, sea-facing room, celebrations..."
              value={form.notes}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="booking-submit">
            Book My Stay
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;