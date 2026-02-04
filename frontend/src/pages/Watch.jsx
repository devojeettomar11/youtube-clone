import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Header from "../components/Header";

const Watch = () => {
  const { videoId } = useParams();
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await api.get(`/videos/${videoId}`);
        setVideo(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchVideo();
  }, [videoId]);

  if (!video) {
    return <p className="text-center mt-10 font-bold">Loading...</p>;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="p-4 max-w-5xl mx-auto">
        {/* Video Player */}
        <div className="w-full bg-black rounded-lg overflow-hidden">
          <video
            controls
            className="w-full h-[450px]"
            src={video.videoUrl}
          ></video>
        </div>

        {/* Video Details */}
        <h2 className="text-xl font-bold mt-4">{video.title}</h2>

        <p className="text-gray-600 mt-1">
          {video.views} views • {new Date(video.uploadDate).toDateString()}
        </p>

        <div className="flex justify-between items-center mt-3">
          <p className="font-semibold text-gray-800">
            {video.channelName}
          </p>

          <div className="flex gap-3">
            <button className="bg-gray-200 px-4 py-1 rounded-full font-semibold hover:bg-gray-300">
              👍 {video.likes}
            </button>
            <button className="bg-gray-200 px-4 py-1 rounded-full font-semibold hover:bg-gray-300">
              👎 {video.dislikes}
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white p-4 rounded-lg mt-4 shadow">
          <p className="text-gray-800">{video.description}</p>
        </div>

        {/* Comments placeholder */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold text-lg mb-3">Comments</h3>
          <p className="text-gray-500">Comments feature coming next...</p>
        </div>
      </div>
    </div>
  );
};

export default Watch;
