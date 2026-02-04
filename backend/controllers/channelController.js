import Channel from "../models/Channel.js";
import Video from "../models/Video.js";

// CREATE CHANNEL
export const createChannel = async (req, res) => {
  try {
    const { channelName, description } = req.body;

    if (!channelName || !channelName.trim()) {
      return res.status(400).json({ message: "Channel name is required" });
    }

    const existingChannel = await Channel.findOne({ channelName });
    if (existingChannel) {
      return res.status(409).json({ message: "Channel name already exists" });
    }

    const newChannel = await Channel.create({
      channelName,
      description,
      ownerId: req.user.id,
      ownerName: req.user.email,
    });

    res.status(201).json({ message: "Channel created successfully", channel: newChannel });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET MY CHANNEL
export const getMyChannel = async (req, res) => {
  try {
    const channel = await Channel.findOne({ ownerId: req.user.id });

    if (!channel) {
      return res.status(404).json({ message: "Channel not found" });
    }

    res.status(200).json(channel);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET VIDEOS OF MY CHANNEL
export const getMyChannelVideos = async (req, res) => {
  try {
    const channel = await Channel.findOne({ ownerId: req.user.id });

    if (!channel) {
      return res.status(404).json({ message: "Channel not found" });
    }

    const videos = await Video.find({ channelName: channel.channelName }).sort({
      createdAt: -1,
    });

    res.status(200).json(videos);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
