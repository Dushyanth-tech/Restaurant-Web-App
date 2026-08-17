import { FaStar, FaCircle } from "react-icons/fa";
import { useState } from "react";
import Button from "../Button/Button";
import OrderModal from "../Modal/OrderModal/OrderModal";
import "./FoodCard.css";

const FoodCard = ({ food }) => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <div className="foodcard">
        <div className="info">
          <div className="food-image">
            <img src={food.image} alt={food.name} />

            {food.isNew && <span className="badge">New</span>}

            {food.isBestSeller && (
              <span className="best-seller">Chef's Choice</span>
            )}
          </div>

          <div className="content">
            <div className="title-row">
              <h2>{food.name}</h2>

              <span className={food.isVeg ? "veg" : "nonveg"}>
                {food.isVeg ? "Vegetarian" : "Non-Vegetarian"}
              </span>
            </div>

            <p>{food.description}</p>

            <div className="rating">
              <FaStar />
              <span>{food.rating}</span>

              <small>({food.reviews} Reviews)</small>
            </div>

            <div className="bottom">
              <div className="price">
                <strong>₹{food.price}</strong>
                <del>₹{food.originalPrice}</del>
              </div>

              <Button
                size="md"
                variant="dark"
                onClick={() => setOpenModal(true)}
              >
                Order
              </Button>
            </div>
          </div>
        </div>
      </div>
      {openModal && (
        <OrderModal food={food} onClose={() => setOpenModal(false)} />
      )}
    </>
  );
};

export default FoodCard;
