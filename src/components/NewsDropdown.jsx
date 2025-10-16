import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const categories = [
  "humanitarian",
  "health",
  "business",
  "sports",
  "politics",
  "technology",
  "general",
];

const NewsDropdown = () => {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Handle category selection
  const handleSelect = (category) => {
    setOpen(false);
    setFocusedIndex(-1);
    if (category === "general") {
      navigate("/news");
    } else {
      navigate(`/news/${category}`);
    }
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
        setFocusedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev + 1) % categories.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev - 1 + categories.length) % categories.length);
    } else if (e.key === "Escape") {
      setOpen(false);
      setFocusedIndex(-1);
    } else if (e.key === "Enter" && focusedIndex >= 0) {
      handleSelect(categories[focusedIndex]);
    }
  };

  // Highlight News link if active
  const isActive = location.pathname.startsWith("/news");

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Dropdown Button */}
      <button
        onClick={() => setOpen(!open)}
        onKeyDown={handleKeyDown}
        className={`relative px-3 py-1 transition-colors duration-200 hover:text-yellow-500
          after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
          after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full
          ${isActive ? "after:w-full text-yellow-500" : ""}`}
      >
        News ▾
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute mt-3 w-44 bg-white text-black rounded-md shadow-lg z-50">
          {/* Arrow above */}
          <div className="absolute -top-2 left-6 w-3 h-3 bg-green-300 rotate-45 shadow-md"></div>

          {categories.map((cat, index) => (
            <button
              key={cat}
              onClick={() => handleSelect(cat)}
              className={`relative block w-full text-left px-4 py-2 capitalize
                  transition-colors duration-200
                after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0
                after:bg-yellow-500 after:transition-all after:duration-300
                hover:text-yellow-500 hover:after:w-full
                ${focusedIndex === index ? "text-yellow-500 after:w-full bg-gray-100 dark:bg-gray-700" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsDropdown;
