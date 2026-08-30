import { Socket } from "socket.io";
import { getIO } from "./socket.service";
import Conversation from "../../models/conversation.model";
import Message from "../../models/message.model";
import {
  sendMessageSchema,
  typingSchema,
} from "../../validations/socket.validation";
import { z } from "zod";

// دالة مساعدة لتطبيق الـ Validation على أحداث السوكيت
const handleEvents = (
  socket: Socket,
  eventName: string,
  schema: z.ZodType,
  handler: Function,
) => {
  socket.on(eventName, async (payload) => {
    try {
      const validData = schema.parse(payload);
      await handler(socket, validData);
    } catch (error) {
      socket.emit("socket_error", {
        event: eventName,
        message: "Validation Error",
        error,
      });
    }
  });
};

export const registerChatEvents = (socket: Socket) => {
  const userId = socket.data.userId;

  // حدث إرسال الرسالة
  handleEvents(
    socket,
    "send_message",
    sendMessageSchema,
    async (socket: Socket, payload: any) => {
      const { receiverId, content } = payload;

      let conversation = await Conversation.findOne({
        participants: { $all: [userId, receiverId] },
      });

      if (!conversation) {
        conversation = await Conversation.create({
          participants: [userId, receiverId],
        });
      }

      const message = await Message.create({
        conversationId: conversation._id,
        senderId: userId,
        receiverId,
        content,
      });

      conversation.lastMessage = message._id as any;
      conversation.lastMessageAt = new Date();
      conversation.lastMessageBy = userId as any;
      await conversation.save();

      const io = getIO();
      io.to(receiverId).emit("new_message", message);
      io.to(userId).emit("new_message", message);
    },
  );

  handleEvents(
    socket,
    "typing",
    typingSchema,
    (socket: Socket, payload: any) => {
      getIO().to(payload.receiverId).emit("typing", { senderId: userId });
    },
  );

  handleEvents(
    socket,
    "stop_typing",
    typingSchema,
    (socket: Socket, payload: any) => {
      getIO().to(payload.receiverId).emit("stop_typing", { senderId: userId });
    },
  );

  socket.on("mark_as_read", async (payload) => {
    const { messageId, senderId } = payload;
    await Message.findByIdAndUpdate(messageId, { isRead: true });
    getIO().to(senderId).emit("message_read", { messageId, readerId: userId });
  });
};
