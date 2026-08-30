import mongoose, { Schema, Document, Types } from "mongoose";

export enum NotificationType {
  FRIEND_REQUEST = "FRIEND_REQUEST",
  FRIEND_ACCEPTED = "FRIEND_ACCEPTED",
  POST_LIKE = "POST_LIKE",
  POST_COMMENT = "POST_COMMENT",
  COMMENT_REPLY = "COMMENT_REPLY",
}

export interface INotification extends Document {
  userId: Types.ObjectId;
  senderId: Types.ObjectId;
  type: NotificationType;
  title: string;
  link?: string;
  readAt?: Date;
  createdAt: Date;
}

const NotificationSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: Object.values(NotificationType),
      required: true,
    },
    title: { type: String, required: true },
    link: { type: String },
    readAt: { type: Date },
  },
  { timestamps: true },
);

NotificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 });

export default mongoose.model<INotification>(
  "Notification",
  NotificationSchema,
);
