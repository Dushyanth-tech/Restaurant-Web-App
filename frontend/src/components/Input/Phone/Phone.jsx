import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "./Phone.css";

function Phone({ value, onChange }) {
  return (
    <div className="phone-container">
      <label className="phone-label">Phone Number</label>

      <PhoneInput
        defaultCountry="IN"
        international
        placeholder="Enter your phone number"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default Phone;
