import express from "express";
import {
  addComment,
  getCommentsByVideo,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:videoId", getCommentsByVideo);

// ✅ FIXED
router.post("/:videoId", verifyToken, addComment);

router.put("/:id", verifyToken, updateComment);
router.delete("/:id", verifyToken, deleteComment);

export default router;
