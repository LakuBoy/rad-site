import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import Search from "./Search.jsx";
import UserMenu from "./UserMenu.jsx";
import NewsDropdown from "./NewsDropdown.jsx"; // 👈 cleaner dropdown component

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  // Scroll listener for background effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClasses = ({ isActive }) =>
    `relative px-3 py-1 transition-colors duration-200 hover:text-yellow-500
     after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
     after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full
     ${isActive ? "after:w-full text-yellow-500" : ""}`;

  return (
    <nav
      className={`fixed top-0 w-full z-50 flex items-center justify-between p-4 transition-all duration-300
      ${scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-white"}`}
    >
      {/* Left: Title + Links */}
      <div className="flex items-center gap-6 text-cyan-500">
        <NavLink to="/" className="text-2xl font-bold">
          Eye<span className="text-amber-300">Radio</span>
        </NavLink>
        <NavLink to="/" className={linkClasses}>Home</NavLink>
        <NavLink to="/shows" className={linkClasses}>Shows</NavLink>
        <NavLink to="/podcasts" className={linkClasses}>Podcasts</NavLink>
        <NavLink to="/about" className={linkClasses}>About</NavLink>

        {/* News Dropdown Component */}
        <NewsDropdown />
      </div>

      {/* Center: Search */}
      <div className="flex-1 flex justify-center px-4">
        <Search />
      </div>

      {/* Right: User Menu */}
      <UserMenu />
    </nav>
  );
};

export default Navbar;
