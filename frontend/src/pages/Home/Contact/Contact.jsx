import { useState } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from "react-icons/fi";
import "./Contact.css";

function Contact({
  address = "Coastal Karnataka, India",
  phone = "+91 98765 43210",
  email = "hello@yourresort.com",
  hours = "Open daily, 7:00 AM – 11:00 PM",
  onSubmit = () => {},
}) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    onSubmit(form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <span className="contact-eyebrow">Get in Touch</span>
          <h2 className="contact-title">We'd Love to Hear From You</h2>
          <p className="contact-subtitle">
            Questions about a stay, a special request, or just want to say
            hello — reach out and we'll get back to you shortly.
          </p>

          <div className="contact-details">
            <div className="contact-detail-item">
              <FiMapPin />
              <span>{address}</span>
            </div>
            <div className="contact-detail-item">
              <FiPhone />
              <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
            </div>
            <div className="contact-detail-item">
              <FiMail />
              <a href={`mailto:${email}`}>{email}</a>
            </div>
            <div className="contact-detail-item">
              <FiClock />
              <span>{hours}</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="How can we help?"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="contact-submit">
            {submitted ? "Message Sent" : (
              <>
                Send Message <FiSend />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;