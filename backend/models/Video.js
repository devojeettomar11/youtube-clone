import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    thumbnailUrl: {
      type: String,
      required: true,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    channelName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      default: "All",
    },
    views: {
      type: Number,
      default: 0,
    },

    // ✅ updated (real YouTube system)
    likes: {
      type: [String], // store userIds
      default: [],
    },
    dislikes: {
      type: [String], // store userIds
      default: [],
    },
  },
  { timestamps: true }
);

const Video = mongoose.model("Video", videoSchema);

export default Video;
