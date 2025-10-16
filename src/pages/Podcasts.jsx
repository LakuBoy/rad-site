import PodcastCard from "../components/PodcastCard.jsx";

const Podcasts = () => {
  const dummyPodcasts = [
    { id: 1, title: "Music Trends 2025", audioUrl: "/dummy1.mp3", description: "A look at music trends shaping the industry." },
    { id: 2, title: "Behind the Mic", audioUrl: "/dummy2.mp3", description: "Interviews with your favorite hosts." },
  ];

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4 text-cyan-500">Podcasts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyPodcasts.map(p => <PodcastCard key={p.id} podcast={p} />)}
      </div>
    </div>
  );
};

export default Podcasts;
