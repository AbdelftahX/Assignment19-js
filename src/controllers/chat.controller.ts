import { Request, Response } from "express";
import * as chatService from "../services/chat.service";

export const getConversations = async (req: Request, res: Response) => {
  try {
    const userId = req.headers.userid as string;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const conversations = await chatService.getConversationsService(
      userId,
      page,
      limit,
    );
    res.status(200).json({ success: true, data: conversations, page, limit });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const userId = req.headers.userid as string;
    const partnerIdParam = req.params.partnerId;
    const partnerId = Array.isArray(partnerIdParam)
      ? partnerIdParam[0]
      : partnerIdParam;

    if (!partnerId) {
      return res.status(400).json({
        success: false,
        message: "partnerId is required",
      });
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const messages = await chatService.getMessagesService(
      userId,
      partnerId,
      page,
      limit,
    );
    res.status(200).json({ success: true, data: messages, page, limit });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUnreadCount = async (req: Request, res: Response) => {
  try {
    const userId = req.headers.userid as string;
    const count = await chatService.getTotalUnreadCountService(userId);
    res.status(200).json({ success: true, data: { unreadCount: count } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
