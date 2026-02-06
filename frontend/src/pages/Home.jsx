import { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import VideoCard from "../components/VideoCard";
import api from "../services/api";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchVideos = async () => {
    try {
      const res = await api.get("/videos");
      setVideos(res.data);
    } catch (error) {
      console.log("Error fetching videos:", error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const filteredVideos = videos.filter((video) => {
    return (
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.channelName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <Sidebar isOpen={sidebarOpen} />

      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? "ml-56" : "ml-0"
        }`}
      >
        {/* Categories bar */}
        <div className="sticky top-16 bg-gray-100 z-30 px-4 py-3">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {["All", "React", "JavaScript", "Music", "Gaming", "Education", "Technology"].map(
              (cat) => (
                <button
                  key={cat}
                  className="px-4 py-2 rounded-full bg-white shadow text-sm font-semibold hover:bg-gray-200 whitespace-nowrap"
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* Video grid */}
        <div className="p-4">
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredVideos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          ) : (
            <p className="text-gray-600 font-semibold text-center mt-10">
              No videos found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
