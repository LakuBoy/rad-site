import Player from "../components/Player.jsx";
import ShowCard from "../components/ShowCard.jsx";
import NewsCard from "../components/NewsCard.jsx";

const Home = () => {
  const streamUrl = "https://example.com/live.mp3";
  const liveStreamVideo = "https://www.youtube.com/embed/5qap5aO4i9A"; // Example: YouTube livestream

  const dummyShows = [
    {
      id: 1,
      title: "Morning Vibes",
      host: "DJ Sam",
      startTime: "08:00",
      endTime: "10:00",
      description: "Kickstart your day with upbeat tracks.",
    },
    {
      id: 2,
      title: "Evening Chill",
      host: "DJ Amy",
      startTime: "18:00",
      endTime: "20:00",
      description: "Relax with smooth evening beats.",
    },
  ];

  const dummyNews = [
    {
      id: 1,
      title: "Local Festival Announced",
      description: "Big music festival coming to town this summer!",
      image: "https://via.placeholder.com/400x200",
    },
    {
      id: 2,
      title: "Global Chart Hits",
      description: "Top tracks making waves around the world.",
      image: "https://via.placeholder.com/400x200",
    },
  ];

  const dummyPodcasts = [
    {
      id: 1,
      title: "Behind The Mic",
      description: "Exclusive interviews with top DJs and artists.",
    },
    {
      id: 2,
      title: "Music & Culture",
      description: "Exploring the roots and influence of global beats.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <main className="flex-1 pb-20 p-4">
        {/* 🎵 Live Radio Section */}
        <section>
          <h1 className="text-3xl font-bold mb-4">🎵 Live Radio</h1>
          <Player streamUrl={streamUrl} />
        </section>

        {/* 📺 Live Stream Video */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold mb-4">📺 Live Stream</h2>
          <div className="aspect-video w-full max-w-3xl mx-auto rounded-lg overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src={liveStreamVideo}
              title="Live Stream"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* 📅 Upcoming Shows */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold mb-4">📅 Upcoming Shows</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dummyShows.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        </section>

        {/* 📰 Latest News */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold mb-4">📰 Latest News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dummyNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* 🎙️ Featured Podcasts */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold mb-4">🎙️ Featured Podcasts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dummyPodcasts.map((pod) => (
              <div
                key={pod.id}
                className="p-4 border rounded-lg shadow hover:shadow-md transition bg-white dark:bg-gray-800"
              >
                <h3 className="text-xl font-semibold">{pod.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {pod.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
