const PodcastCard = ({ podcast }) => (
  <div className="bg-white shadow-md p-4 rounded-md">
    <h3 className="font-bold">{podcast.title}</h3>
    <audio controls src={podcast.audioUrl} className="w-full mt-2" />
    <p>{podcast.description}</p>
  </div>
);

export default PodcastCard;
