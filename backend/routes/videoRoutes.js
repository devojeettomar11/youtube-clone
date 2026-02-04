import express from "express";
import { createVideo, getAllVideos, getVideoById } from "../controllers/videoController.js";
import { updateViews, likeVideo, dislikeVideo } from "../controllers/videoController.js";

const router = express.Router();

router.get("/", getAllVideos);
router.get("/:videoId", getVideoById);
router.post("/", createVideo);
router.put("/:videoId/view", updateViews);
router.put("/:videoId/like", likeVideo);
router.put("/:videoId/dislike", dislikeVideo);

export default router;
