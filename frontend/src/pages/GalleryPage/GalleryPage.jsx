import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Gallery from "../../components/Gallery/Gallery";
import "./GalleryPage.css";

function GalleryPage() {
  return (
    <>
      <Navbar />

      <section className="gallery-page-hero">
        <div className="gallery-page-hero-overlay" />
        <div className="gallery-page-hero-content">
          <span className="gallery-page-eyebrow">Ambience</span>
          <h1 className="gallery-page-title">A Feel for the Place</h1>
          <p className="gallery-page-subtitle">
            The grounds, the plates, and the evenings in between.
          </p>
        </div>
      </section>

      <Gallery />

      <Footer />
    </>
  );
}

export default GalleryPage;