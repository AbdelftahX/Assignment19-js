import EventEmitter from "events";
import { sendNotification } from "../push.service";

class NotificationEmitter extends EventEmitter {}
export const notificationEvent = new NotificationEmitter();

notificationEvent.on("send", async (payload) => {
  await sendNotification(payload);
});
