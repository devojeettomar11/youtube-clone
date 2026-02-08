import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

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
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this video?"
    );
    if (!confirmDelete) return;

    try {
      await api.delete(`/videos/${videoId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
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
      await api.put(
        `/videos/${editingVideo._id}`,
        {
          title: editTitle,
          thumbnailUrl: editThumbnailUrl,
          videoUrl: editVideoUrl,
          description: editDescription,
          category: editCategory,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditingVideo(null);
      fetchVideos();
    } catch (error) {
      alert("Update failed");
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-lg bg-gray-50">
        Please login to access your channel.
      </div>
    );
  }

  return (
    <Layout>
      {/* ✅ FIX: extra top margin so it never goes under header */}
      <div className="mt-6 md:mt-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 pb-10">
          {/* Title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Channel Dashboard
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Manage your channel, upload videos and update content.
              </p>
            </div>

            {channel && (
              <div className="bg-white border shadow-sm rounded-xl px-4 py-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-lg">
                  {channel.channelName?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{channel.channelName}</p>
                  <p className="text-xs text-gray-500">
                    Subscribers: {channel.subscribers}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* IF CHANNEL NOT CREATED */}
          {!channel ? (
            <div className="bg-white border shadow-sm rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-gray-900">
                Create Your Channel
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Create your channel to start uploading and managing videos.
              </p>

              {message && (
                <p className="text-red-600 font-semibold mb-4">{message}</p>
              )}

              <form onSubmit={handleCreateChannel} className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Channel Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter channel name"
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    className="w-full border px-4 py-3 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Channel Description
                  </label>
                  <textarea
                    placeholder="Enter description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border px-4 py-3 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-red-500"
                    rows="4"
                  />
                </div>

                <button className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 w-full sm:w-auto">
                  Create Channel
                </button>
              </form>
            </div>
          ) : (
            <>
              {/* TOP STATS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-white border shadow-sm rounded-2xl p-5">
                  <p className="text-gray-500 text-sm font-semibold">
                    Total Videos
                  </p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">
                    {videos.length}
                  </h3>
                </div>

                <div className="bg-white border shadow-sm rounded-2xl p-5">
                  <p className="text-gray-500 text-sm font-semibold">
                    Subscribers
                  </p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">
                    {channel.subscribers}
                  </h3>
                </div>

                <div className="bg-white border shadow-sm rounded-2xl p-5">
                  <p className="text-gray-500 text-sm font-semibold">
                    Channel Status
                  </p>
                  <h3 className="text-xl font-bold text-green-600 mt-2">
                    Active ✅
                  </h3>
                </div>
              </div>

              {/* UPLOAD VIDEO SECTION */}
              <div className="bg-white border shadow-sm rounded-2xl p-6 sm:p-8 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Upload New Video
                  </h3>
                  <p className="text-sm text-gray-500">
                    Fill video details and upload.
                  </p>
                </div>

                {uploadMessage && (
                  <p
                    className={`font-semibold mb-4 ${
                      uploadMessage.includes("success")
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {uploadMessage}
                  </p>
                )}

                <form
                  onSubmit={handleUploadVideo}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <div>
                    <label className="text-sm font-semibold text-gray-700">
                      Video Title
                    </label>
                    <input
                      type="text"
                      placeholder="Enter video title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full border px-4 py-3 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700">
                      Thumbnail URL
                    </label>
                    <input
                      type="text"
                      placeholder="Paste thumbnail url"
                      value={thumbnailUrl}
                      onChange={(e) => setThumbnailUrl(e.target.value)}
                      className="w-full border px-4 py-3 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700">
                      Video URL
                    </label>
                    <input
                      type="text"
                      placeholder="Paste video url"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="w-full border px-4 py-3 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full border px-4 py-3 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-red-500"
                    >
                      <option value="Technology">Technology</option>
                      <option value="React">React</option>
                      <option value="JavaScript">JavaScript</option>
                      <option value="Music">Music</option>
                      <option value="Gaming">Gaming</option>
                      <option value="Education">Education</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Description
                    </label>
                    <textarea
                      placeholder="Enter video description"
                      value={videoDescription}
                      onChange={(e) => setVideoDescription(e.target.value)}
                      className="w-full border px-4 py-3 rounded-xl mt-1 outline-none focus:ring-2 focus:ring-red-500"
                      rows="4"
                    />
                  </div>

                  <button className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 md:col-span-2">
                    Upload Video
                  </button>
                </form>
              </div>

              {/* VIDEO LIST */}
              <div className="bg-white border shadow-sm rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                    My Uploaded Videos
                  </h3>
                  <p className="text-sm text-gray-500">
                    Showing latest uploaded videos.
                  </p>
                </div>

                {videos.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {videos.map((video) => (
                      <div
                        key={video._id}
                        className="rounded-2xl overflow-hidden border shadow-sm hover:shadow-lg transition bg-white"
                      >
                        <div className="relative">
                          <img
                            src={video.thumbnailUrl}
                            alt={video.title}
                            className="w-full h-44 object-cover"
                          />
                          <span className="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                            {video.category}
                          </span>
                        </div>

                        <div className="p-4">
                          <h4 className="font-bold text-gray-900 line-clamp-2 text-lg">
                            {video.title}
                          </h4>

                          <p className="text-sm text-gray-500 mt-1">
                            {video.views || 0} views
                          </p>

                          <div className="flex gap-3 mt-4">
                            <button
                              onClick={() => handleEditVideo(video)}
                              className="flex-1 bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => handleDeleteVideo(video._id)}
                              className="flex-1 bg-red-600 text-white py-2 rounded-xl font-semibold hover:bg-red-700"
                            >
                              Delete
                            </button>
                          </div>

                          <a
                            href={video.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="block mt-3 text-center text-sm font-semibold text-gray-700 bg-gray-100 py-2 rounded-xl hover:bg-gray-200"
                          >
                            Watch Video
                          </a>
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

        {/* EDIT MODAL */}
        {editingVideo && (
          <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 px-4">
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Edit Video Details
              </h3>

              <form onSubmit={handleUpdateVideo} className="space-y-3">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border px-4 py-3 rounded-xl"
                  placeholder="Title"
                />

                <input
                  type="text"
                  value={editThumbnailUrl}
                  onChange={(e) => setEditThumbnailUrl(e.target.value)}
                  className="w-full border px-4 py-3 rounded-xl"
                  placeholder="Thumbnail URL"
                />

                <input
                  type="text"
                  value={editVideoUrl}
                  onChange={(e) => setEditVideoUrl(e.target.value)}
                  className="w-full border px-4 py-3 rounded-xl"
                  placeholder="Video URL"
                />

                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full border px-4 py-3 rounded-xl"
                  rows="3"
                  placeholder="Description"
                />

                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full border px-4 py-3 rounded-xl"
                >
                  <option value="Technology">Technology</option>
                  <option value="React">React</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="Music">Music</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Education">Education</option>
                </select>

                <div className="flex gap-3 mt-4">
                  <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700">
                    Update
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditingVideo(null)}
                    className="flex-1 bg-gray-200 py-3 rounded-xl font-semibold hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Channel;
