import "./Offers.css";

const DEFAULT_OFFERS = [
  {
    id: 1,
    title: "Sunset Dinner & Stay",
    description:
      "A private table at golden hour, followed by an overnight stay in a garden-view room.",
    price: "₹12,500",
    unit: "per couple",
    image: "https://images.unsplash.com/photo-1725588139934-19ee915f5250?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U3Vuc2V0JTIwRGlubmVyJTIwJTI2JTIwU3RheXxlbnwwfHwwfHx8MA%3D%3D",
    tag: "Most Booked",
  },
  {
    id: 2,
    title: "Weekend Brunch Special",
    description:
      "Unlimited brunch spread with live counters, every Saturday and Sunday, 10 AM – 1 PM.",
    price: "₹1,800",
    unit: "per person",
    image: "https://images.unsplash.com/photo-1643757343278-5d50309dfa44?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8V2Vla2VuZCUyMEJydW5jaCUyMFNwZWNpYWwlMjBpbiUyMGluZGlhfGVufDB8fDB8fHww",
    tag: null,
  },
  {
    id: 3,
    title: "Celebration Package",
    description:
      "Decorated private dining, custom cake, and a curated tasting menu for your occasion.",
    price: "₹18,000",
    unit: "starting price",
    image: "https://images.unsplash.com/photo-1665422265873-ee82b042f337?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Popular for Anniversaries",
  },
];

function Offers({ offers = DEFAULT_OFFERS, onSelect = () => {} }) {
  return (
    <section className="offers" id="offers">
      <div className="offers-header">
        <span className="offers-eyebrow">Packages</span>
        <h2 className="offers-title">Curated Experiences</h2>
        <p className="offers-subtitle">
          Bundled dining and stay packages built around the occasions that
          bring people here.
        </p>
      </div>

      <div className="offers-grid">
        {offers.map((offer) => (
          <div className="offer-card" key={offer.id}>
            {offer.tag && <span className="offer-tag">{offer.tag}</span>}
            <div className="offer-image">
              <img src={offer.image} alt={offer.title} />
            </div>
            <div className="offer-body">
              <h3 className="offer-title">{offer.title}</h3>
              <p className="offer-desc">{offer.description}</p>
              <div className="offer-footer">
                <div className="offer-price">
                  <span className="offer-price-amount">{offer.price}</span>
                  <span className="offer-price-unit">{offer.unit}</span>
                </div>
                <button
                  className="offer-cta"
                  onClick={() => onSelect(offer)}
                >
                  Book This
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Offers;