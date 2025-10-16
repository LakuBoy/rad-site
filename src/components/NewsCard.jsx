const NewsCard = ({ article }) => {
  // Currents API returns: title, description, image, url, author, published, source
  const {
    image,
    title,
    description,
    url,
    author,
    published,
    source,
  } = article;

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      {image ? (
        <img
          src={image}
          alt={title || "News image"}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
          No image
        </div>
      )}

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-amber-400 mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-700 flex-grow line-clamp-3">
          {description || "No description available."}
        </p>

        <div className="text-xs text-gray-500 mt-3 space-y-1">
          {author && <p>By {author}</p>}
          {source && <p>Source: {source.name || source}</p>}
          {published && <p>{new Date(published).toLocaleString()}</p>}
        </div>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-blue-600 font-medium hover:underline"
          >
            Read more →
          </a>
        )}
      </div>
    </div>
  );
};

export default NewsCard;
