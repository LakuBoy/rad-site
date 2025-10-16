import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Shows from "./pages/Shows.jsx";
import Podcasts from "./pages/Podcasts.jsx";
import News from "./pages/News.jsx";
import About from "./pages/About.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import BackToTop from "./components/BackToTop.jsx";

const App = () => {
  return (
    <Router>
      <Navbar />
      <ScrollToTop /> {/* Scroll to top on route change */}

      {/* Add top padding to avoid content being hidden under fixed navbar */}
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shows" element={<Shows />} />
          <Route path="/podcasts" element={<Podcasts />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:category" element={<News />} /> {/* dynamic category */}
          <Route path="/about" element={<About />} />
        </Routes>
      </div>

      <Footer />
      <BackToTop /> {/* Back to top button */}
    </Router>
  );
};

export default App;
