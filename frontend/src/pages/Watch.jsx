import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Header from "../components/Header";

const Watch = () => {
  const { videoId } = useParams();

  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [message, setMessage] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // Fetch Video
  const fetchVideo = async () => {
    try {
      const res = await api.get(`/videos/${videoId}`);
      setVideo(res.data);
    } catch (error) {
      console.log("Error fetching video:", error);
    }
  };

  // Fetch Comments
  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/${videoId}`);
      setComments(res.data);
    } catch (error) {
      console.log("Error fetching comments:", error);
    }
  };

  // Increase Views when page opens
  const increaseViews = async () => {
    try {
      await api.put(`/videos/${videoId}/view`);
    } catch (error) {
      console.log("Error updating views:", error);
    }
  };

  useEffect(() => {
    fetchVideo();
    fetchComments();
    increaseViews();
  }, [videoId]);

  // Add or Update Comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setMessage("Please login to comment.");
      return;
    }

    if (!commentText.trim()) {
      setMessage("Comment cannot be empty.");
      return;
    }

    try {
      if (editingCommentId) {
        await api.put(
          `/comments/${editingCommentId}`,
          { text: commentText },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setEditingCommentId(null);
      } else {
        await api.post(
          "/comments",
          { videoId, text: commentText },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      setCommentText("");
      fetchComments();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  // Delete Comment
  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchComments();
    } catch (error) {
      console.log("Error deleting comment:", error);
    }
  };

  // Edit Comment
  const handleEditComment = (comment) => {
    setCommentText(comment.text);
    setEditingCommentId(comment._id);
  };

  // Like Video
  const handleLike = async () => {
    try {
      await api.put(`/videos/${videoId}/like`);
      fetchVideo();
    } catch (error) {
      console.log("Error liking video:", error);
    }
  };

  // Dislike Video
  const handleDislike = async () => {
    try {
      await api.put(`/videos/${videoId}/dislike`);
      fetchVideo();
    } catch (error) {
      console.log("Error disliking video:", error);
    }
  };

  if (!video) {
    return <p className="text-center mt-10 font-bold">Loading...</p>;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="p-4 max-w-5xl mx-auto">
        {/* Video Player */}
        <div className="w-full bg-black rounded-lg overflow-hidden">
          <video controls className="w-full h-[450px]" src={video.videoUrl}></video>
        </div>

        {/* Video Details */}
        <h2 className="text-xl font-bold mt-4">{video.title}</h2>

        <p className="text-gray-600 mt-1">
          {video.views} views • {new Date(video.uploadDate).toDateString()}
        </p>

        <div className="flex justify-between items-center mt-3">
          <p className="font-semibold text-gray-800">{video.channelName}</p>

          <div className="flex gap-3">
            <button
              onClick={handleLike}
              className="bg-gray-200 px-4 py-1 rounded-full font-semibold hover:bg-gray-300"
            >
              👍 {video.likes}
            </button>

            <button
              onClick={handleDislike}
              className="bg-gray-200 px-4 py-1 rounded-full font-semibold hover:bg-gray-300"
            >
              👎 {video.dislikes}
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white p-4 rounded-lg mt-4 shadow">
          <p className="text-gray-800">{video.description}</p>
        </div>

        {/* Comments Section */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold text-lg mb-3">
            Comments ({comments.length})
          </h3>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mb-4">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={user ? "Add a comment..." : "Login to write a comment..."}
              className="w-full border rounded p-2 outline-none"
              rows="3"
            ></textarea>

            {message && (
              <p className="text-red-600 text-sm font-semibold mt-2">{message}</p>
            )}

            <button
              type="submit"
              className="mt-2 bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700"
            >
              {editingCommentId ? "Update" : "Comment"}
            </button>

            {editingCommentId && (
              <button
                type="button"
                onClick={() => {
                  setEditingCommentId(null);
                  setCommentText("");
                }}
                className="mt-2 ml-3 bg-gray-400 text-white px-4 py-2 rounded font-semibold hover:bg-gray-500"
              >
                Cancel
              </button>
            )}
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {comments.length > 0 ? (
              comments.map((c) => (
                <div key={c._id} className="border-b pb-2">
                  <p className="font-semibold text-gray-800">{c.username}</p>
                  <p className="text-gray-700">{c.text}</p>

                  <p className="text-xs text-gray-500">
                    {new Date(c.createdAt).toLocaleString()}
                  </p>

                  {token && user && c.userId?.toString() === user._id?.toString() && (
                    <div className="flex gap-4 mt-2">
                      <button
                        onClick={() => handleEditComment(c)}
                        className="text-blue-600 font-semibold text-sm"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDeleteComment(c._id)}
                        className="text-red-600 font-semibold text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No comments yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watch;
