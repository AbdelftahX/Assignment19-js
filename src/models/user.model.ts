import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  profilePicture?: string;
  deviceTokens: string[]; // توكنز الأجهزة عشان إشعارات الفايربيس
  notificationEnabled: boolean;
  lastSeen: Date; // هيفيدنا جداً لما نبرمج الشات
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilePicture: { type: String, default: "" },
    deviceTokens: [{ type: String }],
    notificationEnabled: { type: Boolean, default: true },
    lastSeen: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IUser>("User", UserSchema);
