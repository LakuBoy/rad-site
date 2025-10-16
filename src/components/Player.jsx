const Player = ({ streamUrl }) => (
  <div className="fixed bottom-0 w-full bg-gray-800 p-4 flex justify-center">
    <audio controls autoPlay src={streamUrl} className="w-full max-w-xl">
      Your browser does not support the audio element.
    </audio>
  </div>
);

export default Player;
