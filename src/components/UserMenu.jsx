import { useState, useRef, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const UserMenu = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative flex items-center" ref={menuRef}>
      <FaUserCircle
        className="text-3xl text-blue-600 hover:text-yellow-500 transition cursor-pointer"
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div
          className="absolute top-full right-0 mt-3 w-44 bg-white text-black rounded-md shadow-lg z-50"
        >
          {/* Arrow */}
          <div className="absolute -top-2 right-4 w-3 h-3 bg-green-300 rotate-45 shadow-md"></div>

          <Link
            to="/profile"
            className="block px-4 py-2 hover:bg-gray-200 transition"
            onClick={() => setOpen(false)}
          >
            Profile
          </Link>
          <Link
            to="/settings"
            className="block px-4 py-2 hover:bg-gray-200 transition"
            onClick={() => setOpen(false)}
          >
            Settings
          </Link>
          <button
            className="w-full text-left px-4 py-2 hover:bg-gray-200 transition"
            onClick={() => {
              setOpen(false);
              console.log("User logged out");
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
