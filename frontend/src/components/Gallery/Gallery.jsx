import { useState, useEffect } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./Gallery.css";

const DEFAULT_IMAGES = [
  { id: 1, src: "https://media.istockphoto.com/id/2271955895/photo/oceanfront-outdoor-dining-area-with-wicker-chairs-and-table-overlooking-sunset-sea-at-resort.jpg?s=612x612&w=0&k=20&c=e_g6xWneXbGCaT1Gs4aOI2-Qe8YLFBZ5Fqq1mzpbCLg=", alt: "Poolside dining at dusk", size: "tall" },
  { id: 2, src: "https://images.unsplash.com/photo-1729707691140-d0a5a1d2bb7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2hhcmNvYWwlMjBncmlsbGVkJTIwbG9ic3RlciUyMHBsYXRpbmd8ZW58MHx8MHx8fDA%3D", alt: "Charcoal grilled lobster plating", size: "wide" },
  { id: 3, src: "https://images.unsplash.com/photo-1594064424123-5ef1eb9070ee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R2FyZGVuLXZpZXclMjBzdWl0ZXxlbnwwfHwwfHx8MA%3D%3D", alt: "Garden-view suite", size: "normal" },
  { id: 4, src: "https://images.unsplash.com/photo-1668964413055-0e088e75432f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U3Vuc2V0JTIwYmFyfGVufDB8fDB8fHww", alt: "Sunset bar", size: "normal" },
  { id: 5, src: "https://images.unsplash.com/photo-1603298573248-3e98441a0d6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFByaXZhdGUlMjBkaW5pbmclMjBzZXR1cHxlbnwwfHwwfHx8MA%3D%3D", alt: "Private dining setup", size: "wide" },
  { id: 6, src: "https://plus.unsplash.com/premium_photo-1663093806285-d905ca96c661?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8UmVzb3J0JTIwZ3JvdW5kc3xlbnwwfHwwfHx8MA%3D%3D", alt: "Resort grounds", size: "tall" },
  { id: 7, src: "https://plus.unsplash.com/premium_photo-1667546202654-e7574a20872c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGVzc2VydCUyMGNvdXJzZXxlbnwwfHwwfHx8MA%3D%3D", alt: "Dessert course", size: "normal" },
  { id: 8, src: "https://images.unsplash.com/photo-1561501878-aabd62634533?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RXZlbmluZyUyMHRlcnJhY2UlMjBpbiUyMHJlc29ydHxlbnwwfHwwfHx8MA%3D%3D", alt: "Evening terrace", size: "normal" },
];

function Gallery({ images = DEFAULT_IMAGES }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const openLightbox = (index) => setActiveIndex(index);
  const closeLightbox = () => setActiveIndex(null);

  const goTo = (dir) => {
    setActiveIndex((prev) => (prev + dir + images.length) % images.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goTo(1);
      if (e.key === "ArrowLeft") goTo(-1);
    };

    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-header">
        <span className="gallery-eyebrow">Ambience</span>
        <h2 className="gallery-title">A Feel for the Place</h2>
        <p className="gallery-subtitle">
          A glimpse of the grounds, the plates, and the evenings in
          between.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <button
            key={img.id}
            className={`gallery-item gallery-item-${img.size}`}
            onClick={() => openLightbox(index)}
            aria-label={`View ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
            <span className="gallery-item-overlay" />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="gallery-lightbox" onClick={closeLightbox}>
          <button
            className="gallery-lightbox-close"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <FiX />
          </button>

          <button
            className="gallery-lightbox-nav gallery-lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              goTo(-1);
            }}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>

          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            className="gallery-lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="gallery-lightbox-nav gallery-lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              goTo(1);
            }}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>

          <p className="gallery-lightbox-caption">
            {images[activeIndex].alt}
          </p>
        </div>
      )}
    </section>
  );
}

export default Gallery;