import { Router } from "express";
import * as chatController from "../controllers/chat.controller";

const router = Router();

router.get("/conversations", chatController.getConversations);
router.get("/messages/:partnerId", chatController.getMessages);
router.get("/unread-count", chatController.getUnreadCount);

export default router;
