const ShowCard = ({ show }) => (
  <div className="bg-white shadow-md p-4 rounded-md">
    <h3 className="font-bold">{show.title}</h3>
    <p>Host: {show.host}</p>
    <p>Time: {show.startTime} - {show.endTime}</p>
    <p>{show.description}</p>
  </div>
);

export default ShowCard;
