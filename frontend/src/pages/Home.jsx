import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Filters from "../components/Filters";
import VideoCard from "../components/VideoCard";

const sampleVideos = [
  {
    videoId: "video01",
    title: "Learn React in 30 Minutes",
    thumbnailUrl:
      "https://i.ytimg.com/vi/bMknfKXIFA8/maxresdefault.jpg",
    channelName: "Code with John",
    views: 15200,
    category: "React",
  },
  {
    videoId: "video02",
    title: "JavaScript Crash Course",
    thumbnailUrl:
      "https://i.ytimg.com/vi/hdI2bqOjy3c/maxresdefault.jpg",
    channelName: "JS Mastery",
    views: 98400,
    category: "JavaScript",
  },
  {
    videoId: "video03",
    title: "Top Gaming Moments 2024",
    thumbnailUrl:
      "https://i.ytimg.com/vi/1roy4o4tqQM/maxresdefault.jpg",
    channelName: "Gaming Hub",
    views: 230000,
    category: "Gaming",
  },
  {
    videoId: "video04",
    title: "Relaxing Music for Study",
    thumbnailUrl:
      "https://i.ytimg.com/vi/5qap5aO4i9A/maxresdefault.jpg",
    channelName: "LoFi Beats",
    views: 500000,
    category: "Music",
  },
  {
    videoId: "video05",
    title: "Technology Trends 2025",
    thumbnailUrl:
      "https://i.ytimg.com/vi/GhQdlIFylQ8/maxresdefault.jpg",
    channelName: "Tech World",
    views: 120000,
    category: "Technology",
  },
  {
    videoId: "video06",
    title: "Education Tips for Students",
    thumbnailUrl:
      "https://i.ytimg.com/vi/W6NZfCO5SIk/maxresdefault.jpg",
    channelName: "Study Smart",
    views: 65000,
    category: "Education",
  },
];

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVideos = sampleVideos.filter((video) => {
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
            <p className="text-gray-600 font-semibold">
              No videos found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
