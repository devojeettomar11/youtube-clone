import { Link } from "react-router-dom";

const VideoCard = ({ video, isRecommended }) => {
  return (
    <Link
      to={`/watch/${video._id}`}
      className={`bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex ${
        isRecommended ? "flex-row gap-3" : "flex-col"
      }`}
    >
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        className={`object-cover ${
          isRecommended
            ? "w-40 h-24 sm:w-44 sm:h-28 rounded-xl"
            : "w-full h-52"
        }`}
      />

      <div className="p-3 flex gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
          {(video.channelName || "C").charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">
            {video.title}
          </h3>

          <p className="text-gray-600 text-xs mt-1">
            {video.channelName || "Unknown Channel"}
          </p>

          <p className="text-gray-500 text-xs mt-1">
            {video.views || 0} views •{" "}
            {video.createdAt
              ? new Date(video.createdAt).toDateString()
              : "Today"}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
