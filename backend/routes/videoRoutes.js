import express from "express";
import {
  createVideo,
  getAllVideos,
  getVideoById,
  updateViews,
  likeVideo,
  dislikeVideo,
  uploadVideo,
  updateVideo,
  deleteVideo,
} from "../controllers/videoController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getAllVideos);
router.get("/:videoId", getVideoById);

// Create Sample Video (optional)
router.post("/", createVideo);

// Views / Like / Dislike
router.put("/:videoId/view", updateViews);
router.put("/:videoId/like", verifyToken, likeVideo);      // ✅ FIXED
router.put("/:videoId/dislike", verifyToken, dislikeVideo); // ✅ FIXED

// Upload (Protected)
router.post("/upload", verifyToken, uploadVideo);

// Update/Delete (Protected)
router.put("/:videoId", verifyToken, updateVideo);
router.delete("/:videoId", verifyToken, deleteVideo);

export default router;
