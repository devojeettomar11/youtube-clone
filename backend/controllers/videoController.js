import Video from "../models/Video.js";
import Channel from "../models/Channel.js";

// GET all videos
export const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.status(200).json(videos);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET single video by id
export const getVideoById = async (req, res) => {
  try {
    const video = await Video.findOne({ videoId: req.params.videoId });

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.status(200).json(video);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST create new video
export const createVideo = async (req, res) => {
  try {
    console.log("Incoming Video Data:", req.body);

    const {
      videoId,
      title,
      thumbnailUrl,
      videoUrl,
      description,
      channelName,
      category,
    } = req.body || {};

    if (
      !videoId?.trim() ||
      !title?.trim() ||
      !thumbnailUrl?.trim() ||
      !videoUrl?.trim() ||
      !channelName?.trim() ||
      !category?.trim()
    ) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }

    const existingVideo = await Video.findOne({ videoId });
    if (existingVideo) {
      return res.status(409).json({ message: "Video with this ID already exists" });
    }

    const newVideo = await Video.create({
      videoId,
      title,
      thumbnailUrl,
      videoUrl,
      description,
      channelName,
      category,
    });

    res.status(201).json({ message: "Video created successfully", video: newVideo });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// UPDATE views
export const updateViews = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findOne({ videoId });

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.views += 1;
    await video.save();

    res.status(200).json({ message: "Views updated", views: video.views });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// LIKE video
export const likeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findOne({ videoId });

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.likes += 1;
    await video.save();

    res.status(200).json({ message: "Video liked", likes: video.likes });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DISLIKE video
export const dislikeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findOne({ videoId });

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.dislikes += 1;
    await video.save();

    res.status(200).json({ message: "Video disliked", dislikes: video.dislikes });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const uploadVideo = async (req, res) => {
  try {
    const { title, thumbnailUrl, videoUrl, description, category } = req.body;

    if (!title || !thumbnailUrl || !videoUrl || !category) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const channel = await Channel.findOne({ ownerId: req.user.id });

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
    });

    res.status(201).json({ message: "Video uploaded successfully", video: newVideo });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// UPDATE VIDEO
export const updateVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findOne({ videoId });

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

// DELETE VIDEO
export const deleteVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findOne({ videoId });

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    await Video.deleteOne({ videoId });

    res.status(200).json({ message: "Video deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
