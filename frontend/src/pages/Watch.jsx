import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Header from "../components/Header";

const Watch = () => {
  const { videoId } = useParams();

  const [video, setVideo] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const [isSubscribed, setIsSubscribed] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const fetchVideoDetails = async () => {
    try {
      setLoading(true);

      const videoRes = await api.get(`/videos/${videoId}`);
      setVideo(videoRes.data);

      const commentsRes = await api.get(`/comments/${videoId}`);
      setComments(commentsRes.data);

      const allVideos = await api.get("/videos");
      const filtered = allVideos.data.filter((v) => v.videoId !== videoId);

      setRecommended(filtered.slice(0, 8));

      setLoading(false);
    } catch (error) {
      console.log("Error fetching watch details:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideoDetails();
  }, [videoId]);

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login to comment!");
      return;
    }

    if (!newComment.trim()) return;

    try {
      await api.post(
        `/comments/${videoId}`,
        { text: newComment },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setNewComment("");
      fetchVideoDetails();
    } catch (error) {
      console.log("Error adding comment:", error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await api.delete(`/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchVideoDetails();
    } catch (error) {
      console.log("Error deleting comment:", error);
      alert("You can delete only your own comment!");
    }
  };

  const handleUpdateComment = async (commentId) => {
    if (!editingText.trim()) return;

    try {
      await api.put(
        `/comments/${commentId}`,
        { text: editingText },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setEditingCommentId(null);
      setEditingText("");
      fetchVideoDetails();
    } catch (error) {
      console.log("Error updating comment:", error);
      alert("You can edit only your own comment!");
    }
  };

  const handleLike = async () => {
    try {
      await api.put(`/videos/${videoId}/like`);
      fetchVideoDetails();
    } catch (error) {
      console.log("Like error:", error);
    }
  };

  const handleDislike = async () => {
    try {
      await api.put(`/videos/${videoId}/dislike`);
      fetchVideoDetails();
    } catch (error) {
      console.log("Dislike error:", error);
    }
  };

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Header />
        <div className="text-center mt-24 text-xl font-bold text-gray-700">
          Loading...
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Header />
        <div className="text-center mt-24 text-xl font-bold text-red-600">
          Video Not Found
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* FIX HEADER OVERLAP */}
      <div className="pt-[80px] px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT MAIN VIDEO */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <video
                src={video.videoUrl}
                controls
                className="w-full h-[420px] bg-black"
              ></video>

              <div className="p-5">
                <h1 className="text-2xl font-bold">{video.title}</h1>

                <p className="text-sm text-gray-500 mt-1">
                  {video.views || 0} views •{" "}
                  {video.uploadDate
                    ? new Date(video.uploadDate).toDateString()
                    : "Recently"}
                </p>

                {/* Channel + Subscribe */}
                <div className="flex justify-between items-center mt-4 flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700 text-lg">
                      {video.channelName?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h2 className="font-semibold text-lg">{video.channelName}</h2>
                      <p className="text-sm text-gray-500">
                        Category: {video.category}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleSubscribe}
                    className={`px-6 py-2 rounded-full font-semibold transition ${
                      isSubscribed
                        ? "bg-gray-200 text-black"
                        : "bg-black text-white hover:bg-gray-800"
                    }`}
                  >
                    {isSubscribed ? "Subscribed" : "Subscribe"}
                  </button>
                </div>

                {/* Like Dislike + Extra Buttons */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <button
                    onClick={handleLike}
                    className="px-5 py-2 bg-gray-200 rounded-full hover:bg-gray-300 font-semibold"
                  >
                    👍 {video.likes || 0}
                  </button>

                  <button
                    onClick={handleDislike}
                    className="px-5 py-2 bg-gray-200 rounded-full hover:bg-gray-300 font-semibold"
                  >
                    👎 {video.dislikes || 0}
                  </button>

                  <button className="px-5 py-2 bg-gray-200 rounded-full hover:bg-gray-300 font-semibold">
                    🔗 Share
                  </button>

                  <button className="px-5 py-2 bg-gray-200 rounded-full hover:bg-gray-300 font-semibold">
                    💾 Save
                  </button>

                  <button className="px-5 py-2 bg-gray-200 rounded-full hover:bg-gray-300 font-semibold">
                    ⬇ Download
                  </button>
                </div>

                {/* Description */}
                <div className="mt-4 bg-gray-100 p-4 rounded-lg">
                  <p className="text-gray-800">
                    {video.description || "No description available."}
                  </p>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="bg-white rounded-xl shadow-md p-5 mt-6">
              <h2 className="text-xl font-bold mb-4">
                Comments ({comments.length})
              </h2>

              <form onSubmit={handleAddComment} className="mb-6">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={token ? "Add a comment..." : "Login to comment..."}
                  disabled={!token}
                  className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-red-400"
                  rows="3"
                ></textarea>

                <button
                  type="submit"
                  disabled={!token}
                  className="mt-2 bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 disabled:bg-gray-400"
                >
                  Comment
                </button>
              </form>

              {comments.length === 0 ? (
                <p className="text-gray-500">No comments yet.</p>
              ) : (
                <div className="space-y-4">
                  {comments.map((c) => {
                    const commentOwnerEmail = c.userEmail || c.user || c.email;

                    const isOwner =
                      user &&
                      (user.email === commentOwnerEmail ||
                        user.username === commentOwnerEmail);

                    return (
                      <div
                        key={c._id}
                        className="border-b pb-4 flex justify-between gap-4"
                      >
                        <div className="flex gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
                            {(commentOwnerEmail || "U").charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold text-gray-700">
                              {commentOwnerEmail || "Unknown User"}
                            </p>

                            {editingCommentId === c._id ? (
                              <>
                                <textarea
                                  value={editingText}
                                  onChange={(e) =>
                                    setEditingText(e.target.value)
                                  }
                                  className="w-full border p-2 rounded mt-2"
                                  rows="2"
                                ></textarea>

                                <div className="flex gap-2 mt-2">
                                  <button
                                    onClick={() => handleUpdateComment(c._id)}
                                    type="button"
                                    className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                                  >
                                    Save
                                  </button>

                                  <button
                                    onClick={() => {
                                      setEditingCommentId(null);
                                      setEditingText("");
                                    }}
                                    type="button"
                                    className="px-4 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </>
                            ) : (
                              <p className="mt-1 text-gray-800">{c.text}</p>
                            )}

                            <p className="text-xs text-gray-400 mt-1">
                              {new Date(c.createdAt).toLocaleString()}
                            </p>
                          </div>
                        </div>

                        {isOwner && (
                          <div className="flex gap-2 h-fit">
                            <button
                              onClick={() => {
                                setEditingCommentId(c._id);
                                setEditingText(c.text);
                              }}
                              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => handleDeleteComment(c._id)}
                              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT RECOMMENDED */}
          <div className="bg-white rounded-xl shadow-md p-4 h-fit">
            <h2 className="text-lg font-bold mb-4">Recommended</h2>

            <div className="space-y-4 max-h-[750px] overflow-y-auto pr-2">
              {recommended.length === 0 ? (
                <p className="text-gray-500 text-sm">No recommended videos.</p>
              ) : (
                recommended.map((v) => (
                  <div
                    key={v._id}
                    className="flex gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg"
                    onClick={() => (window.location.href = `/watch/${v.videoId}`)}
                  >
                    <img
                      src={v.thumbnailUrl}
                      alt={v.title}
                      className="w-40 h-24 rounded-lg object-cover"
                    />

                    <div>
                      <h3 className="font-semibold text-sm line-clamp-2">
                        {v.title}
                      </h3>
                      <p className="text-xs text-gray-500">{v.channelName}</p>
                      <p className="text-xs text-gray-400">
                        {v.views || 0} views
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Watch;
