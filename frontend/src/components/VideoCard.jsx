import { useNavigate } from "react-router-dom";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/watch/${video.videoId}`)}
      className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg cursor-pointer transition"
    >
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        className="w-full h-44 object-cover"
      />

      <div className="p-3">
        <h3 className="font-bold text-sm line-clamp-2">{video.title}</h3>
        <p className="text-gray-600 text-xs mt-1">{video.channelName}</p>
        <p className="text-gray-500 text-xs">{video.views} views</p>
      </div>
    </div>
  );
};

export default VideoCard;
