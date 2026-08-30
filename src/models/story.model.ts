import mongoose, { Schema, Document, Types } from "mongoose";

export interface IStory extends Document {
  userId: Types.ObjectId;
  mediaUrl: string;
  createdAt: Date;
}

const StorySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    mediaUrl: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

StorySchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });

export default mongoose.model<IStory>("Story", StorySchema);
