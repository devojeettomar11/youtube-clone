import express from "express";
import { createVideo, getAllVideos, getVideoById } from "../controllers/videoController.js";

const router = express.Router();

router.get("/", getAllVideos);
router.get("/:videoId", getVideoById);
router.post("/", createVideo);

export default router;
