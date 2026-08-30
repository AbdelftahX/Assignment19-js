import { z } from "zod";

export const sendMessageSchema = z.object({
  receiverId: z.string().length(24, "Invalid Receiver ID format"),
  content: z.string().min(1, "Message content cannot be empty"),
});

export const typingSchema = z.object({
  receiverId: z.string().length(24),
});
