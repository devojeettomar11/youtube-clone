import express from "express";
import {
  createChannel,
  getMyChannel,
  getMyChannelVideos,
} from "../controllers/channelController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createChannel);
router.get("/me", verifyToken, getMyChannel);
router.get("/me/videos", verifyToken, getMyChannelVideos);

export default router;
