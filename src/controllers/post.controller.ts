import { Request, Response } from "express";
import * as postService from "../services/post.service";

export const createPost = async (req: Request, res: Response) => {
  try {
    const { userId, content, mediaUrl } = req.body;
    const post = await postService.createPostService(userId, content, mediaUrl);
    res.status(201).json({ success: true, data: post });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getNewsFeed = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const posts = await postService.getNewsFeedService(page, limit);
    res.status(200).json({ success: true, data: posts, page, limit });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const reactToPost = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    const normalizedPostId = Array.isArray(postId) ? postId[0] : postId;
    const { userId, emojiType } = req.body;
    const updatedPost = await postService.addReactionService(
      normalizedPostId,
      userId,
      emojiType,
    );
    res.status(200).json({ success: true, data: updatedPost });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
