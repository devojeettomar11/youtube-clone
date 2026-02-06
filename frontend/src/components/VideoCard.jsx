import { useNavigate } from "react-router-dom";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  // fake duration (because we don't have real duration in DB)
  const duration = video.duration || "10:12";

  return (
    <div
      onClick={() => navigate(`/watch/${video.videoId}`)}
      className="cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="relative rounded-xl overflow-hidden bg-gray-200">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Duration Overlay */}
        <span className="absolute bottom-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
          {duration}
        </span>
      </div>

      {/* Info Section */}
      <div className="flex gap-3 mt-3">
        {/* Channel Avatar */}
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
          {video.channelName?.charAt(0).toUpperCase()}
        </div>

        {/* Video Text */}
        <div>
          <h3 className="font-semibold text-sm line-clamp-2">
            {video.title}
          </h3>

          <p className="text-gray-600 text-xs mt-1">
            {video.channelName}
          </p>

          <p className="text-gray-500 text-xs">
            {video.views || 0} views •{" "}
            {video.uploadDate
              ? new Date(video.uploadDate).toDateString()
              : "Recently"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
