import Video from "../models/Video.js";
import Channel from "../models/Channel.js";

// ✅ GET all videos
export const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.status(200).json(videos);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ GET single video by MongoDB _id
export const getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.status(200).json(video);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ POST create new video (optional use)
export const createVideo = async (req, res) => {
  try {
    const {
      title,
      thumbnailUrl,
      videoUrl,
      description,
      channelName,
      category,
    } = req.body || {};

    if (!title || !thumbnailUrl || !videoUrl || !channelName || !category) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }

    const newVideo = await Video.create({
      videoId: `vid_${Date.now()}`,
      title,
      thumbnailUrl,
      videoUrl,
      description,
      channelName,
      category,
      views: 0,
      likes: [],
      dislikes: [],
    });

    res
      .status(201)
      .json({ message: "Video created successfully", video: newVideo });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ UPDATE views
export const updateViews = async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.views += 1;
    await video.save();

    res.status(200).json(video);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ LIKE video (toggle like)
export const likeVideo = async (req, res) => {
  try {
    const videoId = req.params.videoId;
    const userId = req.user.id || req.user._id;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    const alreadyLiked = video.likes.some(
      (id) => id.toString() === userId.toString()
    );

    if (alreadyLiked) {
      const updatedVideo = await Video.findByIdAndUpdate(
        videoId,
        { $pull: { likes: userId } },
        { new: true }
      );
      return res.status(200).json(updatedVideo);
    }

    const updatedVideo = await Video.findByIdAndUpdate(
      videoId,
      {
        $addToSet: { likes: userId },
        $pull: { dislikes: userId },
      },
      { new: true }
    );

    res.status(200).json(updatedVideo);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ DISLIKE video (toggle dislike)
export const dislikeVideo = async (req, res) => {
  try {
    const videoId = req.params.videoId;
    const userId = req.user.id || req.user._id;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    const alreadyDisliked = video.dislikes.some(
      (id) => id.toString() === userId.toString()
    );

    if (alreadyDisliked) {
      const updatedVideo = await Video.findByIdAndUpdate(
        videoId,
        { $pull: { dislikes: userId } },
        { new: true }
      );
      return res.status(200).json(updatedVideo);
    }

    const updatedVideo = await Video.findByIdAndUpdate(
      videoId,
      {
        $addToSet: { dislikes: userId },
        $pull: { likes: userId },
      },
      { new: true }
    );

    res.status(200).json(updatedVideo);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ UPLOAD VIDEO (Protected)
export const uploadVideo = async (req, res) => {
  try {
    const { title, thumbnailUrl, videoUrl, description, category } = req.body;

    if (!title || !thumbnailUrl || !videoUrl || !category) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }

    const userId = req.user.id || req.user._id;

    const channel = await Channel.findOne({ ownerId: userId });

    if (!channel) {
      return res.status(404).json({ message: "Create a channel first" });
    }

    const newVideo = await Video.create({
      videoId: `vid_${Date.now()}`,
      title,
      thumbnailUrl,
      videoUrl,
      description,
      channelName: channel.channelName,
      category,
      views: 0,
      likes: [],
      dislikes: [],
    });

    res.status(201).json({
      message: "Video uploaded successfully",
      video: newVideo,
    });
  } catch (error) {
    console.log("UPLOAD VIDEO ERROR:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ UPDATE VIDEO (by MongoDB _id)
export const updateVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    const { title, thumbnailUrl, videoUrl, description, category } = req.body;

    if (title) video.title = title;
    if (thumbnailUrl) video.thumbnailUrl = thumbnailUrl;
    if (videoUrl) video.videoUrl = videoUrl;
    if (description) video.description = description;
    if (category) video.category = category;

    await video.save();

    res.status(200).json({ message: "Video updated successfully", video });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ DELETE VIDEO (by MongoDB _id)
export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    await Video.findByIdAndDelete(req.params.videoId);

    res.status(200).json({ message: "Video deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
