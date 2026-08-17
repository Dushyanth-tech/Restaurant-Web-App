import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import "./Input.css";

function Input({
  label,
  type = "text",
  placeholder,
  icon,
  suffix,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="input-container">
      <label className="input-label">{label}</label>

      <div className="input-box">
        <div className="input-icon">{icon}</div>

        <input
          type={isPassword ? (showPassword ? "text" : "password") : type}
          placeholder={placeholder}
        />

        {suffix && <span className="suffix">{suffix}</span>}

        {isPassword && (
          <button
            type="button"
            className="eye-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FiEye /> : <FiEyeOff />}
          </button>
        )}
      </div>
    </div>
  );
}

export default Input;