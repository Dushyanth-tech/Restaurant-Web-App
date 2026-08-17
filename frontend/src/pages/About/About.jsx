import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-hero">
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <span className="about-eyebrow">Our Story</span>
          <h1 className="about-hero-title">Built Around Slow Evenings</h1>
          <p className="about-hero-subtitle">
            A resort and table shaped by one idea — that hospitality should
            feel unhurried, considered, and personal.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-inner">
          <div className="about-story-media">
            <img src="https://plus.unsplash.com/premium_photo-1682913629540-3857602b540c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHJlc29ydHxlbnwwfHwwfHx8MA%3D%3D" alt="Aurelia grounds" />
          </div>
          <div className="about-story-content">
            <span className="about-eyebrow">Since Day One</span>
            <h2 className="about-section-title">Where It Began</h2>
            <p className="about-body">
              Aurelia started as a single dining room and a simple belief:
              that a great evening isn't rushed. Over the years, that idea
              grew into a full resort — rooms, gardens, and a kitchen built
              around the same principle of unhurried, considered
              hospitality.
            </p>
            <p className="about-body">
              Every detail, from the plating to the linens, is chosen with
              the same question in mind — does this let a guest slow down?
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-inner">
          <div className="about-value-card">
            <span className="about-value-number">01</span>
            <h3 className="about-value-title">Our Mission</h3>
            <p className="about-value-text">
              To create a space where every guest feels genuinely cared
              for — through food, service, and design that never feels
              rushed or transactional. We measure success not in covers
              turned, but in evenings remembered.
            </p>
          </div>

          <div className="about-value-card">
            <span className="about-value-number">02</span>
            <h3 className="about-value-title">Our Vision</h3>
            <p className="about-value-text">
              To become the address people return to for life's markers —
              anniversaries, homecomings, quiet weekends — and to do so
              while staying true to a single, unchanging standard of care,
              regardless of how much we grow.
            </p>
          </div>

          <div className="about-value-card">
            <span className="about-value-number">03</span>
            <h3 className="about-value-title">Our Promise</h3>
            <p className="about-value-text">
              Every dish is made from what's fresh that week. Every room is
              turned down by hand. Every guest is remembered by name, not
              by a number in a system.
            </p>
          </div>
        </div>
      </section>

      <section className="about-quote">
        <p className="about-quote-text">
          "Luxury isn't in the price of a room. It's in whether a guest
          feels like the only person we're thinking about."
        </p>
        <p className="about-quote-author">— Founder, Aurelia</p>
      </section>

      <Footer />
    </>
  );
}

export default About;