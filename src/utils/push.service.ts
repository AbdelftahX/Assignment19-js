import { messaging } from "../config/firebase.config";
import Notification, { NotificationType } from "../models/notification.model";
import User from "../models/user.model";

interface PushPayload {
  senderId: string;
  receiverId: string;
  type: NotificationType;
  title: string;
  link?: string;
}

export const sendNotification = async (payload: PushPayload) => {
  if (payload.senderId === payload.receiverId) return;

  const notification = await Notification.create({
    userId: payload.receiverId,
    senderId: payload.senderId,
    type: payload.type,
    title: payload.title,
    link: payload.link,
  });

  const receiver = await User.findById(payload.receiverId);
  if (
    !receiver ||
    !receiver.notificationEnabled ||
    !receiver.deviceTokens.length
  )
    return;

  const messagePayload = {
    data: {
      notificationId: notification._id.toString(),
      type: payload.type,
      link: payload.link || "",
    },
    notification: {
      title: payload.title,
      body: "You have a new notification",
    },
    tokens: receiver.deviceTokens,
  };

  try {
    await messaging.sendEachForMulticast(messagePayload);
  } catch (error) {
    console.error("Error sending multicast notification", error);
  }
};
