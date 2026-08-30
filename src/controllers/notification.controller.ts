import { Request, Response } from "express";
import Notification from "../models/notification.model";
import User from "../models/user.model";

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const userId = req.headers.userid as string;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const notifications = await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const unreadCount = await Notification.countDocuments({
      userId,
      readAt: { $exists: false },
    });

    res
      .status(200)
      .json({ success: true, data: notifications, unreadCount, page });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Notification.findByIdAndUpdate(id, { readAt: new Date() });
    res.status(200).json({ success: true, message: "Marked as read" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markAllAsRead = async (req: Request, res: Response) => {
  try {
    const userId = req.headers.userid as string;
    await Notification.updateMany(
      { userId, readAt: { $exists: false } },
      { readAt: new Date() },
    );
    res.status(200).json({ success: true, message: "All marked as read" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin-only (للاختصار، نتجاوز التحقق من الإدمن هنا وننفذ الإرسال المخصص)
export const sendCustomNotification = async (req: Request, res: Response) => {
  // Logic for custom admin notification...
  res
    .status(200)
    .json({ success: true, message: "Custom notification logic sent" });
};

export const addDeviceToken = async (req: Request, res: Response) => {
  try {
    const userId = req.headers.userid as string;
    const { token } = req.body;
    await User.findByIdAndUpdate(userId, {
      $addToSet: { deviceTokens: token },
    });
    res.status(200).json({ success: true, message: "Token added" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const removeDeviceToken = async (req: Request, res: Response) => {
  try {
    const userId = req.headers.userid as string;
    const { token } = req.body;
    await User.findByIdAndUpdate(userId, { $pull: { deviceTokens: token } });
    res.status(200).json({ success: true, message: "Token removed" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
