import express from "express";
import { addComment, getCommentsByVideo } from "../controllers/commentController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:videoId", getCommentsByVideo);
router.post("/", verifyToken, addComment);

export default router;
