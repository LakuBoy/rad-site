import ShowCard from "../components/ShowCard.jsx";

const Shows = () => {
  const dummyShows = [
    { id: 1, title: "Morning Vibes", host: "DJ Sam", startTime: "08:00", endTime: "10:00", description: "Kickstart your day with upbeat tracks." },
    { id: 2, title: "Afternoon Beats", host: "DJ Max", startTime: "12:00", endTime: "14:00", description: "High-energy tracks for the afternoon." },
    { id: 3, title: "Evening Chill", host: "DJ Amy", startTime: "18:00", endTime: "20:00", description: "Relax with smooth evening beats." },
  ];

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4 text-cyan-500">All Shows</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyShows.map(show => <ShowCard key={show.id} show={show} />)}
      </div>
    </div>
  );
};

export default Shows;
