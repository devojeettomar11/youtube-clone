import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import VideoCard from "../components/VideoCard";
import Layout from "../components/Layout";

const Watch = () => {
  const { id } = useParams();

  const [video, setVideo] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  // Comments
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingText, setEditingText] = useState("");

  // Subscribe (Frontend Only)
  const [subscribed, setSubscribed] = useState(false);
  const [subscribersCount, setSubscribersCount] = useState(120);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const fetchWatchData = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/videos/${id}`);
      setVideo(res.data);

      const allVideos = await api.get("/videos");
      setRecommended(allVideos.data.filter((v) => v._id !== id));

      const commentRes = await api.get(`/comments/${id}`);
      setComments(commentRes.data);

      setLoading(false);
    } catch (error) {
      console.log("Error fetching watch data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchData();
  }, [id]);

  // Add Comment
  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login to comment!");
      return;
    }

    if (!newComment.trim()) return;

    try {
      await api.post(
        `/comments/${id}`,
        { text: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setNewComment("");
      fetchWatchData();
    } catch (error) {
      console.log("Error adding comment:", error);
      alert("Comment failed!");
    }
  };

  // Delete Comment
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await api.delete(`/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchWatchData();
    } catch (error) {
      console.log("Error deleting comment:", error);
      alert("You can delete only your own comment!");
    }
  };

  // Update Comment
  const handleUpdateComment = async (commentId) => {
    if (!editingText.trim()) return;

    try {
      await api.put(
        `/comments/${commentId}`,
        { text: editingText },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditingCommentId(null);
      setEditingText("");
      fetchWatchData();
    } catch (error) {
      console.log("Error updating comment:", error);
      alert("You can edit only your own comment!");
    }
  };

  // Like Video
  const handleLike = async () => {
    if (!token) {
      alert("Please login to like!");
      return;
    }

    try {
      const res = await api.put(
        `/videos/${id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setVideo(res.data);
    } catch (error) {
      console.log("Like error:", error);
    }
  };

  // Dislike Video
  const handleDislike = async () => {
    if (!token) {
      alert("Please login to dislike!");
      return;
    }

    try {
      const res = await api.put(
        `/videos/${id}/dislike`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setVideo(res.data);
    } catch (error) {
      console.log("Dislike error:", error);
    }
  };

  // Subscribe toggle (Frontend only)
  const handleSubscribe = () => {
    if (!token) {
      alert("Please login to subscribe!");
      return;
    }

    if (subscribed) {
      setSubscribed(false);
      setSubscribersCount((prev) => prev - 1);
    } else {
      setSubscribed(true);
      setSubscribersCount((prev) => prev + 1);
    }
  };

  // Share
  const handleShare = async () => {
    try {
      const shareLink = `${window.location.origin}/watch/${id}`;
      await navigator.clipboard.writeText(shareLink);
      alert("Link copied to clipboard!");
    } catch (error) {
      alert("Failed to copy link!");
    }
  };

  // Download
  const handleDownload = () => {
    if (!video?.videoUrl) return;

    const link = document.createElement("a");
    link.href = video.videoUrl;
    link.download = `${video.title}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      {loading ? (
        <p className="text-center font-semibold text-gray-600 mt-10">
          Loading...
        </p>
      ) : !video ? (
        <p className="text-center font-semibold text-red-600 mt-10">
          Video Not Found
        </p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* LEFT SIDE */}
          <div className="w-full lg:w-[70%]">
            {/* Video */}
            <div className="bg-black rounded-xl overflow-hidden shadow">
              <video
                src={video.videoUrl}
                controls
                autoPlay
                className="w-full h-[240px] sm:h-[380px] lg:h-[500px]"
              ></video>
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-2xl font-bold mt-4 text-gray-900">
              {video.title}
            </h1>

            {/* Views */}
            <p className="text-sm text-gray-600 mt-1">
              {video.views || 0} views •{" "}
              {video.createdAt
                ? new Date(video.createdAt).toDateString()
                : "Today"}
            </p>

            {/* Channel Info */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mt-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700 text-lg">
                  {(video.channelName || "C").charAt(0).toUpperCase()}
                </div>

                <div>
                  <p className="font-semibold text-gray-900">
                    {video.channelName || "Unknown Channel"}
                  </p>
                  <p className="text-sm text-gray-500">{video.category}</p>
                </div>
              </div>

              {/* Buttons - Mobile One Line Scroll */}
              <div className="flex gap-2 items-center overflow-x-auto whitespace-nowrap pb-2 mt-2 sm:mt-0 hide-scrollbar">
                {/* Subscribe */}
                <button
                  onClick={handleSubscribe}
                  className={`flex-shrink-0 px-4 sm:px-6 py-2 rounded-full font-semibold text-sm sm:text-base transition
                    ${
                      subscribed
                        ? "bg-gray-200 text-black hover:bg-gray-300"
                        : "bg-black text-white hover:bg-gray-800"
                    }`}
                >
                  {subscribed ? "Subscribed" : "Subscribe"}
                </button>

                {/* Subscribers */}
                <p className="flex-shrink-0 text-xs sm:text-sm text-gray-600 font-medium">
                  {subscribersCount} subscribers
                </p>

                {/* Like */}
                <button
                  onClick={handleLike}
                  className="flex-shrink-0 bg-gray-200 px-4 py-2 rounded-full font-semibold hover:bg-gray-300 text-sm"
                >
                  👍 {video.likes?.length || 0}
                </button>

                {/* Dislike */}
                <button
                  onClick={handleDislike}
                  className="flex-shrink-0 bg-gray-200 px-4 py-2 rounded-full font-semibold hover:bg-gray-300 text-sm"
                >
                  👎 {video.dislikes?.length || 0}
                </button>

                {/* Share */}
                <button
                  onClick={handleShare}
                  className="flex-shrink-0 bg-gray-200 px-4 py-2 rounded-full font-semibold hover:bg-gray-300 text-sm"
                >
                  🔗 Share
                </button>

                {/* Download */}
                <button
                  onClick={handleDownload}
                  className="flex-shrink-0 bg-gray-200 px-4 py-2 rounded-full font-semibold hover:bg-gray-300 text-sm"
                >
                  ⬇ Download
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="mt-4 bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-800 text-sm">
                {video.description || "No description available."}
              </p>
            </div>

            {/* COMMENTS */}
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
                    const commentOwnerEmail = c.userEmail || c.username;
                    const isOwner =
                      user &&
                      commentOwnerEmail &&
                      user.email === commentOwnerEmail;

                    return (
                      <div
                        key={c._id}
                        className="border-b pb-4 flex justify-between gap-4"
                      >
                        <div className="flex gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
                            {(commentOwnerEmail || "U")
                              .charAt(0)
                              .toUpperCase()}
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
                                    type="button"
                                    onClick={() => handleUpdateComment(c._id)}
                                    className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                                  >
                                    Save
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingCommentId(null);
                                      setEditingText("");
                                    }}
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

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[30%]">
            <h2 className="font-bold text-gray-900 text-lg mb-4">
              Recommended
            </h2>

            <div className="flex flex-col gap-4">
              {recommended.map((v) => (
                <VideoCard key={v._id} video={v} isRecommended={true} />
              ))}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Watch;
