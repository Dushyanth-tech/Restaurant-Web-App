import { useEffect } from "react";
import { FiCheck } from "react-icons/fi";
import "./Toast.css";

function Toast({ show, message = "Success", onClose, duration = 3500 }) {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-icon">
        <FiCheck />
      </span>
      <span className="toast-message">{message}</span>
    </div>
  );
}

export default Toast;