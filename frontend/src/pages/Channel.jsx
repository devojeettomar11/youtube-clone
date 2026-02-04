import { useEffect, useState } from "react";
import api from "../services/api";
import Header from "../components/Header";

const Channel = () => {
  const token = localStorage.getItem("token");

  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);

  const [channelName, setChannelName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // Upload Video Form State
  const [title, setTitle] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoDescription, setVideoDescription] = useState("");
  const [category, setCategory] = useState("All");
  const [uploadMessage, setUploadMessage] = useState("");

  // Edit Video State
  const [editingVideo, setEditingVideo] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editThumbnailUrl, setEditThumbnailUrl] = useState("");
  const [editVideoUrl, setEditVideoUrl] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategory, setEditCategory] = useState("All");
  const [editMessage, setEditMessage] = useState("");

  // Fetch channel details
  const fetchChannel = async () => {
    try {
      const res = await api.get("/channels/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setChannel(res.data);
    } catch (error) {
      setChannel(null);
    }
  };

  // Fetch channel videos
  const fetchChannelVideos = async () => {
    try {
      const res = await api.get("/channels/me/videos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setVideos(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!token) return;
    fetchChannel();
    fetchChannelVideos();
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
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setChannelName("");
      setDescription("");
      fetchChannel();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  // Upload Video
  const handleUploadVideo = async (e) => {
    e.preventDefault();
    setUploadMessage("");

    if (!title.trim() || !thumbnailUrl.trim() || !videoUrl.trim() || !category.trim()) {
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
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUploadMessage("✅ Video uploaded successfully!");

      // Reset form
      setTitle("");
      setThumbnailUrl("");
      setVideoUrl("");
      setVideoDescription("");
      setCategory("All");

      fetchChannelVideos();
    } catch (error) {
      setUploadMessage(error.response?.data?.message || "Upload failed");
    }
  };

  // Delete Video
  const handleDeleteVideo = async (videoId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this video?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/videos/${videoId}`);
      fetchChannelVideos();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  // Open Edit Form
  const handleEditVideo = (video) => {
    setEditingVideo(video);

    setEditTitle(video.title);
    setEditThumbnailUrl(video.thumbnailUrl);
    setEditVideoUrl(video.videoUrl);
    setEditDescription(video.description);
    setEditCategory(video.category);
  };

  // Update Video
  const handleUpdateVideo = async (e) => {
    e.preventDefault();
    setEditMessage("");

    try {
      await api.put(`/videos/${editingVideo.videoId}`, {
        title: editTitle,
        thumbnailUrl: editThumbnailUrl,
        videoUrl: editVideoUrl,
        description: editDescription,
        category: editCategory,
      });

      setEditMessage("✅ Video updated successfully!");

      setEditingVideo(null);
      fetchChannelVideos();
    } catch (error) {
      setEditMessage(error.response?.data?.message || "Update failed");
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

      <div className="max-w-5xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">My Channel</h2>

        {/* If channel not created */}
        {!channel ? (
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-3">Create Your Channel</h3>

            {message && (
              <p className="text-red-600 font-semibold mb-3">{message}</p>
            )}

            <form onSubmit={handleCreateChannel}>
              <input
                type="text"
                placeholder="Channel Name"
                value={channelName}
                onChange={(e) => setChannelName(e.target.value)}
                className="w-full border p-2 rounded mb-3"
              />

              <textarea
                placeholder="Channel Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border p-2 rounded mb-3"
                rows="3"
              ></textarea>

              <button className="bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700">
                Create Channel
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Channel Info */}
            <div className="bg-white p-6 rounded shadow mb-6">
              <h3 className="text-xl font-bold">{channel.channelName}</h3>
              <p className="text-gray-600 mt-1">{channel.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                Subscribers: {channel.subscribers}
              </p>
            </div>

            {/* Upload Video Form */}
            <div className="bg-white p-6 rounded shadow mb-6">
              <h3 className="text-xl font-bold mb-4">Upload Video</h3>

              {uploadMessage && (
                <p className="font-semibold mb-3 text-blue-600">{uploadMessage}</p>
              )}

              <form onSubmit={handleUploadVideo} className="space-y-3">
                <input
                  type="text"
                  placeholder="Video Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border p-2 rounded"
                />

                <input
                  type="text"
                  placeholder="Thumbnail URL"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  className="w-full border p-2 rounded"
                />

                <input
                  type="text"
                  placeholder="Video URL"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full border p-2 rounded"
                />

                <textarea
                  placeholder="Video Description"
                  value={videoDescription}
                  onChange={(e) => setVideoDescription(e.target.value)}
                  className="w-full border p-2 rounded"
                  rows="3"
                ></textarea>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border p-2 rounded"
                >
                  <option value="All">All</option>
                  <option value="React">React</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="Music">Music</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Education">Education</option>
                  <option value="Technology">Technology</option>
                </select>

                <button className="bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700">
                  Upload Video
                </button>
              </form>
            </div>

            {/* Edit Video Modal */}
            {editingVideo && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white p-6 rounded shadow w-[90%] max-w-lg">
                  <h3 className="text-xl font-bold mb-4">Edit Video</h3>

                  {editMessage && (
                    <p className="text-green-600 font-semibold mb-3">
                      {editMessage}
                    </p>
                  )}

                  <form onSubmit={handleUpdateVideo} className="space-y-3">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full border p-2 rounded"
                      placeholder="Title"
                    />

                    <input
                      type="text"
                      value={editThumbnailUrl}
                      onChange={(e) => setEditThumbnailUrl(e.target.value)}
                      className="w-full border p-2 rounded"
                      placeholder="Thumbnail URL"
                    />

                    <input
                      type="text"
                      value={editVideoUrl}
                      onChange={(e) => setEditVideoUrl(e.target.value)}
                      className="w-full border p-2 rounded"
                      placeholder="Video URL"
                    />

                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="w-full border p-2 rounded"
                      rows="3"
                      placeholder="Description"
                    ></textarea>

                    <select
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value)}
                      className="w-full border p-2 rounded"
                    >
                      <option value="All">All</option>
                      <option value="React">React</option>
                      <option value="JavaScript">JavaScript</option>
                      <option value="Music">Music</option>
                      <option value="Gaming">Gaming</option>
                      <option value="Education">Education</option>
                      <option value="Technology">Technology</option>
                    </select>

                    <div className="flex gap-3">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded font-semibold hover:bg-blue-700">
                        Update
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingVideo(null)}
                        className="bg-gray-400 text-white px-4 py-2 rounded font-semibold hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Channel Videos */}
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-4">My Videos</h3>

              {videos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {videos.map((video) => (
                    <div
                      key={video._id}
                      className="border rounded overflow-hidden shadow hover:shadow-lg"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-40 object-cover"
                      />

                      <div className="p-3">
                        <h4 className="font-bold text-sm">{video.title}</h4>
                        <p className="text-xs text-gray-500">
                          {video.views} views
                        </p>
                        <p className="text-xs text-gray-400">
                          Category: {video.category}
                        </p>

                        <div className="flex gap-3 mt-3">
                          <button
                            onClick={() => handleEditVideo(video)}
                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-blue-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDeleteVideo(video.videoId)}
                            className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No videos uploaded yet.</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Channel;
