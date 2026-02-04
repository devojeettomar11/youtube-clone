import { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Filters from "../components/Filters";
import VideoCard from "../components/VideoCard";
import api from "../services/api";

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [videos, setVideos] = useState([]);

 useEffect(() => {
  const fetchVideos = async () => {
    try {
      const res = await api.get("/videos");
      console.log("Videos from backend:", res.data);
      setVideos(res.data);
    } catch (error) {
      console.log("Error fetching videos:", error);
    }
  };

  fetchVideos();
}, []);


  const filteredVideos = videos.filter((video) => {
    const matchCategory =
      selectedCategory === "All" || video.category === selectedCategory;

    const matchSearch = video.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <Sidebar isOpen={isSidebarOpen} />

      <div className="pt-2">
        <Filters
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredVideos.length > 0 ? (
            filteredVideos.map((video) => (
              <VideoCard key={video.videoId} video={video} />
            ))
          ) : (
            <p className="text-gray-600 font-semibold">No videos found.</p>
          )}
        </div>
      </div>
    </div>
  );
};
export default Home;
