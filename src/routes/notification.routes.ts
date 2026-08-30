import { Router } from "express";
import * as notificationController from "../controllers/notification.controller";

const router = Router();

router.get("/", notificationController.getNotifications);
router.patch("/mark-all-as-read", notificationController.markAllAsRead);
router.patch("/:id/mark-as-read", notificationController.markAsRead);
router.post("/device-token", notificationController.addDeviceToken);
router.delete("/device-token", notificationController.removeDeviceToken);
router.post("/", notificationController.sendCustomNotification);

export default router;
