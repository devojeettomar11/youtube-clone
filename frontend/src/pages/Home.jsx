import { useEffect, useState } from "react";
import api from "../services/api";
import VideoCard from "../components/VideoCard";
import Layout from "../components/Layout";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Technology",
    "React",
    "JavaScript",
    "Music",
    "Gaming",
    "Education",
  ];

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const res = await api.get("/videos");
      setVideos(res.data);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching videos:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const filteredVideos =
    category === "All"
      ? videos
      : videos.filter((v) => v.category === category);

  return (
    <Layout>
      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap
              ${
                category === cat
                  ? "bg-black text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Videos */}
      {loading ? (
        <p className="text-center mt-10 text-gray-600 font-semibold">
          Loading Videos...
        </p>
      ) : filteredVideos.length === 0 ? (
        <p className="text-center mt-10 text-gray-600 font-semibold">
          No videos found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {filteredVideos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}
    </Layout>
  );
};

export default Home;
