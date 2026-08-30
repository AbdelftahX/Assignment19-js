import Post, { EmojiType } from "../models/post.model";
import { Types } from "mongoose";

export const createPostService = async (
  userId: string,
  content: string,
  mediaUrl?: string,
) => {
  const newPost = new Post({ userId, content, mediaUrl });
  return await newPost.save();
};

export const getNewsFeedService = async (page: number, limit: number) => {
  const skip = (page - 1) * limit;
  return await Post.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate("userId", "name profilePicture");
};

export const addReactionService = async (
  postId: string,
  userId: string,
  emojiType: EmojiType,
) => {
  const post = await Post.findById(postId);
  if (!post) throw new Error("Post not found");

  const existingReactionIndex = post.reactions.findIndex(
    (r) => r.userId.toString() === userId,
  );

  if (existingReactionIndex > -1) {
    post.reactions[existingReactionIndex].emojiType = emojiType;
  } else {
    post.reactions.push({ userId: new Types.ObjectId(userId), emojiType });
  }

  return await post.save();
};
