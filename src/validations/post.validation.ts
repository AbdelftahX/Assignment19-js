import { z } from "zod";
import { EmojiType } from "../models/post.model";

export const createPostSchema = z.object({
  body: z.object({
    content: z.string().min(1, "Post content is required"),
    mediaUrl: z.string().url("Must be a valid URL").optional(),
  }),
});

export const reactToPostSchema = z.object({
  body: z.object({
    emojiType: z.enum([
      EmojiType.LIKE,
      EmojiType.LOVE,
      EmojiType.HAHA,
      EmojiType.WOW,
      EmojiType.SAD,
      EmojiType.ANGRY,
    ]),
  }),
  params: z.object({
    postId: z.string().length(24, "Invalid Post ID format"),
  }),
});
