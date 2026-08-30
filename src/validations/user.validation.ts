import { z } from "zod";

export const updateUserProfileSchema = z.object({
  body: z.object({
    name: z.string().min(3).optional(),
    profilePicture: z.string().url().optional(),
    notificationEnabled: z.boolean().optional(),
  }),
});
