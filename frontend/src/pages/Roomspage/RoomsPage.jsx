import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Roomcard from "../../components/RoomCard/Roomcard.jsx";
import roomsData from "../../data/roomData.js";
import SearchBar from "../../components/Input/SearchBar/SearchBar.jsx";
import BookingModal from "../../components/Modal/BookingModal/BookingModal.jsx";
import Toast from "../../components/Toast/Toast.jsx";
import "./RoomsPage.css";

const ROOM_TYPES = ["All", "Deluxe Room", "Suite", "Villa", "Ocean View Room"];

const GUEST_OPTIONS = [
  { label: "Any guests", value: "all" },
  { label: "1-2 Guests", value: "1-2" },
  { label: "3-4 Guests", value: "3-4" },
  { label: "5+ Guests", value: "5+" },
];

const PRICE_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "Price: High to Low", value: "high-low" },
  { label: "Price: Low to High", value: "low-high" },
];

function matchesGuestRange(guests, range) {
  if (range === "all") return true;
  if (range === "1-2") return guests <= 2;
  if (range === "3-4") return guests >= 3 && guests <= 4;
  if (range === "5+") return guests >= 5;
  return true;
}

function RoomsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeFromUrl = searchParams.get("type");

  const [activeType, setActiveType] = useState(
    ROOM_TYPES.includes(typeFromUrl) ? typeFromUrl : "All"
  );
  const [guestFilter, setGuestFilter] = useState("all");
  const [priceSort, setPriceSort] = useState("default");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (typeFromUrl && ROOM_TYPES.includes(typeFromUrl)) {
      setActiveType(typeFromUrl);
    }
  }, [typeFromUrl]);

  const handleTypeClick = (type) => {
    setActiveType(type);
    setSearchParams(type === "All" ? {} : { type });
    setVisibleCount(9);
  };

  const handleGuestChange = (value) => {
    setGuestFilter(value);
    setVisibleCount(9);
  };

  const handlePriceChange = (value) => {
    setPriceSort(value);
    setVisibleCount(9);
  };

  const handleAvailableToggle = () => {
    setAvailableOnly((prev) => !prev);
    setVisibleCount(9);
  };

  const handleFeaturedToggle = () => {
    setFeaturedOnly((prev) => !prev);
    setVisibleCount(9);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setVisibleCount(9);
  };

  const handleBookClick = (room) => {
    setSelectedRoom(room);
    setShowModal(true);
  };

  const handleBookingSubmit = (formData) => {
    console.log(selectedRoom, formData); // send to your backend/API here
    setShowModal(false);
    setShowToast(true);
  };

  const filteredRooms = useMemo(() => {
    const term = searchText.trim().toLowerCase();

    let rooms = roomsData.filter((room) => {
      const matchesType = activeType === "All" || room.type === activeType;

      const matchesGuests = matchesGuestRange(room.guests, guestFilter);

      const matchesSearch =
        term === "" ||
        room.name.toLowerCase().includes(term) ||
        room.description.toLowerCase().includes(term) ||
        room.type.toLowerCase().includes(term);

      const matchesAvailable = !availableOnly || room.isAvailable;
      const matchesFeatured = !featuredOnly || room.isFeatured;

      return (
        matchesType &&
        matchesGuests &&
        matchesSearch &&
        matchesAvailable &&
        matchesFeatured
      );
    });

    if (priceSort === "high-low") {
      rooms = [...rooms].sort((a, b) => b.price - a.price);
    } else if (priceSort === "low-high") {
      rooms = [...rooms].sort((a, b) => a.price - b.price);
    }

    return rooms;
  }, [activeType, guestFilter, priceSort, availableOnly, featuredOnly, searchText]);

  const visibleRooms = filteredRooms.slice(0, visibleCount);
  const hasMore = visibleCount < filteredRooms.length;

  return (
    <>
      <Navbar />

      <section className="rooms-page-hero">
        <div className="rooms-page-hero-overlay" />
        <div className="rooms-page-hero-content">
          <span className="rooms-page-eyebrow">Our Rooms</span>
          <h1 className="rooms-page-title">Spaces Shaped Around Stillness</h1>
          <p className="rooms-page-subtitle">
            Find the room that fits your stay, from garden-facing deluxe
            rooms to private pool villas.
          </p>
        </div>
      </section>

      <section className="rooms-page">
        <div className="rooms-page-categories">
          {ROOM_TYPES.map((type) => (
            <button
              key={type}
              className={`rooms-page-tab ${activeType === type ? "active" : ""}`}
              onClick={() => handleTypeClick(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="rooms-toolbar">
          <select
            className="rooms-toolbar-select"
            value={priceSort}
            onChange={(e) => handlePriceChange(e.target.value)}
            aria-label="Sort by price"
          >
            {PRICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="rooms-toolbar-select"
            value={guestFilter}
            onChange={(e) => handleGuestChange(e.target.value)}
            aria-label="Filter by guests"
          >
            {GUEST_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="rooms-toolbar-search">
            <SearchBar value={searchText} onChange={handleSearchChange} />
          </div>

          <button
            className={`rooms-toolbar-toggle ${availableOnly ? "active" : ""}`}
            onClick={handleAvailableToggle}
          >
            Available Only
          </button>

          <button
            className={`rooms-toolbar-toggle ${featuredOnly ? "active" : ""}`}
            onClick={handleFeaturedToggle}
          >
            Featured
          </button>
        </div>

        {filteredRooms.length > 0 ? (
          <>
            <div className="rooms-grid">
              {visibleRooms.map((room) => (
                <Roomcard key={room.id} room={room} onBookClick={handleBookClick} />
              ))}
            </div>

            {hasMore && (
              <div className="rooms-load-more-wrap">
                <button
                  className="rooms-load-more"
                  onClick={() => setVisibleCount((prev) => prev + 9)}
                >
                  Load More
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="rooms-page-empty">
            No rooms match your filters. Try adjusting your search.
          </p>
        )}
      </section>

      <Footer />

      <BookingModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleBookingSubmit}
        room={selectedRoom}
      />

      <Toast
        show={showToast}
        message="Your stay is booked!"
        onClose={() => setShowToast(false)}
      />

    </>
  );
}

export default RoomsPage;