import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import NewsCard from "../components/NewsCard.jsx";

const News = () => {
  const { category } = useParams();
  const currentCategory = category || "general";
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_CURRENTS_API_KEY; // ✅ read from .env

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://api.currentsapi.services/v1/latest-news?category=${currentCategory}&apiKey=${API_KEY}`
        );

        const data = await response.json();

        if (data.status === "ok" && data.news) {
          setArticles(data.news);
        } else {
          setError("No news available.");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch news. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [currentCategory, API_KEY]);

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 capitalize text-cyan-500">
        {currentCategory} News
      </h1>

      {loading && <p className="text-gray-500">Loading news...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!loading && !error && articles.length > 0 ? (
          articles.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))
        ) : (
          !loading && !error && <p>No news found for this category.</p>
        )}
      </div>
    </div>
  );
};

export default News;
