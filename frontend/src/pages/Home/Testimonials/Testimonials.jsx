import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import "./Testimonials.css";

function Testimonials({ reviews  }) {
  const [index, setIndex] = useState(0);
  const active = reviews[index];

  const goTo = (dir) => {
    setIndex((prev) => (prev + dir + reviews.length) % reviews.length);
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-inner">
        <span className="testimonials-eyebrow">In Their Words</span>
        <h2 className="testimonials-title">Guest Stories</h2>

        <div className="testimonials-card" key={active.id}>
          <div className="testimonials-stars">
            {Array.from({ length: active.rating }).map((_, i) => (
              <FiStar key={i} className="testimonials-star" />
            ))}
          </div>

          <p className="testimonials-quote">&ldquo;{active.quote}&rdquo;</p>

          <div className="testimonials-meta">
            <p className="testimonials-name">{active.name}</p>
            <p className="testimonials-context">{active.context}</p>
          </div>
        </div>

        <div className="testimonials-controls">
          <button
            className="testimonials-nav"
            onClick={() => goTo(-1)}
            aria-label="Previous review"
          >
            <FiChevronLeft />
          </button>

          <div className="testimonials-dots">
            {reviews.map((r, i) => (
              <button
                key={r.id}
                className={`testimonials-dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>

          <button
            className="testimonials-nav"
            onClick={() => goTo(1)}
            aria-label="Next review"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;