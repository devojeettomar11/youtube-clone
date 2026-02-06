import { useEffect, useState } from "react";
import api from "../services/api";
import Header from "../components/Header";

const Channel = () => {
  const token = localStorage.getItem("token");

  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);

  // Create Channel
  const [channelName, setChannelName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // Upload Video
  const [title, setTitle] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoDescription, setVideoDescription] = useState("");
  const [category, setCategory] = useState("Technology");
  const [uploadMessage, setUploadMessage] = useState("");

  // Edit Video Modal
  const [editingVideo, setEditingVideo] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editThumbnailUrl, setEditThumbnailUrl] = useState("");
  const [editVideoUrl, setEditVideoUrl] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategory, setEditCategory] = useState("Technology");

  // Fetch channel
  const fetchChannel = async () => {
    try {
      const res = await api.get("/channels/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setChannel(res.data);
    } catch (error) {
      setChannel(null);
    }
  };

  // Fetch videos
  const fetchVideos = async () => {
    try {
      const res = await api.get("/channels/me/videos", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setVideos(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!token) return;
    fetchChannel();
    fetchVideos();
  }, []);

  // Create channel
  const handleCreateChannel = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!channelName.trim()) {
      setMessage("Channel name is required");
      return;
    }

    try {
      await api.post(
        "/channels",
        { channelName, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setChannelName("");
      setDescription("");
      fetchChannel();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  // Upload video
  const handleUploadVideo = async (e) => {
    e.preventDefault();
    setUploadMessage("");

    if (!title || !thumbnailUrl || !videoUrl || !category) {
      setUploadMessage("Please fill all required fields.");
      return;
    }

    try {
      await api.post(
        "/videos/upload",
        {
          title,
          thumbnailUrl,
          videoUrl,
          description: videoDescription,
          category,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUploadMessage("✅ Video uploaded successfully!");
      setTitle("");
      setThumbnailUrl("");
      setVideoUrl("");
      setVideoDescription("");
      setCategory("Technology");

      fetchVideos();
    } catch (error) {
      setUploadMessage(error.response?.data?.message || "Upload failed");
    }
  };

  // Delete video
  const handleDeleteVideo = async (videoId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this video?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/videos/${videoId}`);
      fetchVideos();
    } catch (error) {
      console.log(error);
    }
  };

  // Open edit modal
  const handleEditVideo = (video) => {
    setEditingVideo(video);
    setEditTitle(video.title);
    setEditThumbnailUrl(video.thumbnailUrl);
    setEditVideoUrl(video.videoUrl);
    setEditDescription(video.description || "");
    setEditCategory(video.category || "Technology");
  };

  // Update video
  const handleUpdateVideo = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/videos/${editingVideo.videoId}`, {
        title: editTitle,
        thumbnailUrl: editThumbnailUrl,
        videoUrl: editVideoUrl,
        description: editDescription,
        category: editCategory,
      });

      setEditingVideo(null);
      fetchVideos();
    } catch (error) {
      alert("Update failed");
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-lg">
        Please login to access your channel.
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Channel Dashboard
        </h2>

        {/* If channel not created */}
        {!channel ? (
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Create Your Channel
            </h3>

            {message && (
              <p className="text-red-600 font-semibold mb-3">{message}</p>
            )}

            <form onSubmit={handleCreateChannel} className="space-y-4">
              <input
                type="text"
                placeholder="Channel Name"
                value={channelName}
                onChange={(e) => setChannelName(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
              />

              <textarea
                placeholder="Channel Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
                rows="3"
              />

              <button className="bg-red-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-700">
                Create Channel
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Channel Info */}
            <div className="bg-white shadow rounded-xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {channel.channelName}
                </h3>
                <p className="text-gray-600 mt-1">{channel.description}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Subscribers: {channel.subscribers}
                </p>
              </div>

              <div className="mt-4 sm:mt-0 bg-gray-100 px-4 py-2 rounded-lg font-semibold text-gray-700">
                Total Videos: {videos.length}
              </div>
            </div>

            {/* Upload Video */}
            <div className="bg-white shadow rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                Upload New Video
              </h3>

              {uploadMessage && (
                <p className="font-semibold mb-3 text-blue-600">
                  {uploadMessage}
                </p>
              )}

              <form onSubmit={handleUploadVideo} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Video Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
                />

                <input
                  type="text"
                  placeholder="Thumbnail URL"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
                />

                <input
                  type="text"
                  placeholder="Video URL"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="Technology">Technology</option>
                  <option value="React">React</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="Music">Music</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Education">Education</option>
                </select>

                <textarea
                  placeholder="Video Description"
                  value={videoDescription}
                  onChange={(e) => setVideoDescription(e.target.value)}
                  className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500 md:col-span-2"
                  rows="3"
                />

                <button className="bg-red-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-700 md:col-span-2">
                  Upload Video
                </button>
              </form>
            </div>

            {/* Videos List */}
            <div className="bg-white shadow rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                My Uploaded Videos
              </h3>

              {videos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {videos.map((video) => (
                    <div
                      key={video._id}
                      className="rounded-xl overflow-hidden border shadow hover:shadow-lg transition"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-40 object-cover"
                      />

                      <div className="p-4">
                        <h4 className="font-bold text-gray-900 line-clamp-2">
                          {video.title}
                        </h4>

                        <p className="text-sm text-gray-500 mt-1">
                          {video.views} views • {video.category}
                        </p>

                        <div className="flex gap-3 mt-4">
                          <button
                            onClick={() => handleEditVideo(video)}
                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDeleteVideo(video.videoId)}
                            className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 font-semibold">
                  No videos uploaded yet.
                </p>
              )}
            </div>
          </>
        )}
      </div>

      {/* Edit Video Modal */}
      {editingVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">Edit Video</h3>

            <form onSubmit={handleUpdateVideo} className="space-y-3">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
                placeholder="Title"
              />

              <input
                type="text"
                value={editThumbnailUrl}
                onChange={(e) => setEditThumbnailUrl(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
                placeholder="Thumbnail URL"
              />

              <input
                type="text"
                value={editVideoUrl}
                onChange={(e) => setEditVideoUrl(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
                placeholder="Video URL"
              />

              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
                rows="3"
                placeholder="Description"
              />

              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
              >
                <option value="Technology">Technology</option>
                <option value="React">React</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Music">Music</option>
                <option value="Gaming">Gaming</option>
                <option value="Education">Education</option>
              </select>

              <div className="flex gap-3 mt-4">
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">
                  Update
                </button>

                <button
                  type="button"
                  onClick={() => setEditingVideo(null)}
                  className="flex-1 bg-gray-300 py-2 rounded-lg font-semibold hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Channel;
