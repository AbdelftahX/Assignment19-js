import mongoose, { Schema, Document, Types } from "mongoose";

export enum EmojiType {
  LIKE = "LIKE",
  LOVE = "LOVE",
  HAHA = "HAHA",
  WOW = "WOW",
  SAD = "SAD",
  ANGRY = "ANGRY",
}

export interface IReaction {
  userId: Types.ObjectId;
  emojiType: EmojiType;
}

export interface IPost extends Document {
  userId: Types.ObjectId;
  content: string;
  mediaUrl?: string;
  reactions: IReaction[];
}

const PostSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    mediaUrl: { type: String },
    reactions: [
      {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        emojiType: {
          type: String,
          enum: Object.values(EmojiType),
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IPost>("Post", PostSchema);
