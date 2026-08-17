import { FiSearch, FiX } from "react-icons/fi";
import "./SearchBar.css";

function SearchBar({ value, onChange }) {
  return (
    <div className="search-container">
      <FiSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search food..."
        value={value}
        onChange={onChange}
      />

      {value && (
        <button
          className="clear-btn"
          onClick={() =>
            onChange({
              target: {
                value: "",
              },
            })
          }
        >
          <FiX />
        </button>
      )}
    </div>
  );
}

export default SearchBar;