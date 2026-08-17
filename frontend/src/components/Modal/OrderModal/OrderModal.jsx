import { useState } from "react";
import { FiX, FiMinus, FiPlus } from "react-icons/fi";
import "./OrderModal.css";

function OrderModal({ food, onClose }) {
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [members, setMembers] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");

  const totalPrice = quantity * food.price;

  const handlePayment = () => {
    if (!customerName.trim()) {
      alert("Enter your name");
      return;
    }

    if (!mobile.trim()) {
      alert("Enter mobile number");
      return;
    }

    alert("Proceeding to payment...");
  };

  return (
    <div className="order-overlay">
      <div className="order-modal">
        <button className="close-btn" onClick={onClose} aria-label="Close">
          <FiX />
        </button>

        <div className="order-image-wrap">
          <img src={food.image} alt={food.name} className="order-image" />
          <div className="order-image-fade" />
        </div>

        <div className="order-header">
          <span className="order-eyebrow">Your Order</span>
          <h2 className="order-name">{food.name}</h2>
          <p className="price">₹{food.price}</p>
        </div>

        <div className="order-divider" />

        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div className="input-group">
          <label>Mobile Number</label>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="9876543210"
          />
        </div>

        <div className="two-column">
          <div className="input-group">
            <label>Members</label>
            <input
              type="number"
              min="1"
              value={members}
              onChange={(e) => setMembers(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Quantity</label>
            <div className="quantity-box">
              <button
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                aria-label="Decrease quantity"
              >
                <FiMinus />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <FiPlus />
              </button>
            </div>
          </div>
        </div>

        <div className="input-group">
          <label>Special Request</label>
          <textarea
            rows="3"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Less spicy..."
          />
        </div>

        <div className="order-divider" />

        <div className="total">
          <span>Total</span>
          <h3>₹{totalPrice}</h3>
        </div>

        <button className="pay-btn" onClick={handlePayment}>
          Proceed To Payment
        </button>
      </div>
    </div>
  );
}

export default OrderModal;