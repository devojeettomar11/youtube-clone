import { useNavigate } from "react-router-dom";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/watch/${video.videoId}`)}
      className="cursor-pointer bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
    >
      {/* Thumbnail */}
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        className="w-full h-44 object-cover"
      />

      <div className="p-3 flex gap-3">
        {/* Channel Avatar Circle */}
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
          {video.channelName?.charAt(0).toUpperCase()}
        </div>

        {/* Video Info */}
        <div>
          <h2 className="font-bold text-gray-900 line-clamp-2">
            {video.title}
          </h2>

          <p className="text-sm text-gray-600">{video.channelName}</p>

          <p className="text-xs text-gray-500">
            {video.views || 0} views •{" "}
            {new Date(video.uploadDate).toDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
