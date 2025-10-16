import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">

        {/* Brand & Description */}
        <div>
          <h1 className="text-2xl font-bold text-amber-300 mb-2">
            EyeRadio
          </h1>
          <p className="text-gray-200">
            Your go-to platform for live radio, podcasts, and the latest news in sports, technology, and entertainment.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Quick Links</h2>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-amber-300 transition-colors">Home</Link></li>
            <li><Link to="/shows" className="hover:text-amber-300 transition-colors">Shows</Link></li>
            <li><Link to="/podcasts" className="hover:text-amber-300 transition-colors">Podcasts</Link></li>
            <li><Link to="/news" className="hover:text-amber-300 transition-colors">News</Link></li>
            <li><Link to="/about" className="hover:text-amber-300 transition-colors">About</Link></li>
          </ul>
        </div>

        {/* Categories / Popular Shows */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Categories</h2>
          <ul className="space-y-2 capitalize">
            <li><Link to="/news/general" className="hover:text-amber-300 transition-colors">General</Link></li>
            <li><Link to="/news/sports" className="hover:text-amber-300 transition-colors">Sports</Link></li>
            <li><Link to="/news/technology" className="hover:text-amber-300 transition-colors">Technology</Link></li>
            <li><Link to="/news/business" className="hover:text-amber-300 transition-colors">Business</Link></li>
            <li><Link to="/news/politics" className="hover:text-amber-300 transition-colors">Politics</Link></li>
          </ul>
        </div>

        {/* Newsletter & Social */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Subscribe</h2>
          <p className="text-gray-200 mb-2">Get the latest updates directly to your inbox.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 rounded-md w-full text-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-amber-300 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-400 transition"
            >
              Subscribe
            </button>
          </form>

          <h2 className="text-xl font-semibold mt-4 mb-2">Follow Us</h2>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-amber-300 transition-colors"><FaFacebookF /></a>
            <a href="#" className="hover:text-amber-300 transition-colors"><FaTwitter /></a>
            <a href="#" className="hover:text-amber-300 transition-colors"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 text-center text-gray-300 text-sm flex flex-col md:flex-row justify-between items-center gap-2">
        <span>&copy; {new Date().getFullYear()} EyeRadio. All rights reserved.</span>
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-amber-300 transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-amber-300 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
