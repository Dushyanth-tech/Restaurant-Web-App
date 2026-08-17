import FoodCard from "../../components/FoodCard/FoodCard.jsx";
import foodData from "../../data/foodData.js";
import Navbar from "../../components/Navbar/Navbar";
import Roomcard from "../../components/RoomCard/Roomcard";
import roomData from "../../data/roomData";
import Hero from "../../components/HeroSection/Hero.jsx";
import ChefSpecial from "./ChefSpecial/ChefSpecial.jsx";
import Testimonials from "./Testimonials/Testimonials.jsx";
import Offers from "./Offers/Offers.jsx";
import Contact from "./Contact/Contact.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import reviewsData from "../../data/reviewsData.js";
import BookingModal from "../../components/Modal/BookingModal/BookingModal.jsx";
import Toast from "../../components/Toast/Toast.jsx";
import "./Home.css";
import { useState } from "react";

const Home = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleBookClick = (room) => {
    setSelectedRoom(room);
    setShowModal(true);
  };

  const handleBookingSubmit = (formData) => {
    console.log(selectedRoom, formData); // send to your backend/API here
    setShowModal(false);
    setShowToast(true);
  };

  return (
    <>
      <Navbar />
      <Hero />

      <section className="section-block" id="menu">
        <div className="section-header">
          <span className="section-eyebrow">Our Menu</span>
          <h2 className="section-title">
            Crafted Dishes, Seasonal Ingredients
          </h2>
          <p className="section-subtitle">
            Every plate is built around what's fresh that week — from starters
            to dessert, each dish reflects our kitchen's approach to modern fine
            dining.
          </p>
        </div>

        <div className="food-grid">
          {foodData.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </section>

      <section className="section-block" id="rooms">
        <div className="section-header">
          <span className="section-eyebrow">Stay With Us</span>
          <h2 className="section-title">Rooms Designed for Rest</h2>
          <p className="section-subtitle">
            From intimate suites to garden-facing rooms, each space is designed
            to feel like an extension of the calm you came here for.
          </p>
        </div>

        <div className="room-grid">
          {roomData.map((rooms) => (
            <Roomcard
              key={rooms.id}
              room={rooms}
              onBookClick={handleBookClick}
            />
          ))}
        </div>
      </section>

      <BookingModal
        isOpen={showModal}
        room={selectedRoom}
        onClose={() => setShowModal(false)}
        onSubmit={handleBookingSubmit}
      />

      <Toast
        show={showToast}
        message="Your stay is booked!"
        onClose={() => setShowToast(false)}
      />

      <ChefSpecial />
      <Offers />
      <Testimonials reviews={reviewsData} />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;