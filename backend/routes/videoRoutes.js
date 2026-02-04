import express from "express";
import { createVideo, getAllVideos, getVideoById } from "../controllers/videoController.js";
import { updateViews, likeVideo, dislikeVideo } from "../controllers/videoController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { uploadVideo } from "../controllers/videoController.js";
import { updateVideo, deleteVideo } from "../controllers/videoController.js";

const router = express.Router();

router.get("/", getAllVideos);
router.get("/:videoId", getVideoById);
router.post("/", createVideo);
router.put("/:videoId/view", updateViews);
router.put("/:videoId/like", likeVideo);
router.put("/:videoId/dislike", dislikeVideo);
router.post("/upload", verifyToken, uploadVideo);
router.put("/:videoId", updateVideo);
router.delete("/:videoId", deleteVideo);



export default router;
