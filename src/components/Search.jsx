import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/search?query=${encodeURIComponent(query)}`);
      setQuery("");
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center border rounded-full overflow-hidden shadow-md bg-white"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search shows, news, podcasts..."
        className="px-4 py-2 w-60 sm:w-80 text-black placeholder-gray-400 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-yellow-500 transition-colors px-4 py-2 text-white font-semibold"
      >
        🔍
      </button>
    </form>
  );
};

export default Search;
