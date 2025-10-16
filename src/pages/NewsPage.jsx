import { useParams } from "react-router-dom";

const NewsPage = () => {
  const { category } = useParams();
  const currentCategory = category || "general"; // fallback to general

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 capitalize">
        {currentCategory} News
      </h1>
      <p>
        Showing latest <strong>{currentCategory}</strong> news here...
      </p>
      {/* Later: fetch API with currentCategory */}
    </div>
  );
};

export default NewsPage;
