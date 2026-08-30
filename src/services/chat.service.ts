import Conversation from "../models/conversation.model";
import Message from "../models/message.model";

export const getConversationsService = async (
  userId: string,
  page: number,
  limit: number,
) => {
  const skip = (page - 1) * limit;

  const conversations = await Conversation.find({ participants: userId })
    .sort({ lastMessageAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate("participants", "name profilePicture")
    .populate("lastMessage")
    .lean();

  const conversationsWithUnreadCount = await Promise.all(
    conversations.map(async (conv) => {
      const unreadCount = await Message.countDocuments({
        conversationId: conv._id,
        receiverId: userId,
        isRead: false,
      });
      return { ...conv, unreadCount };
    }),
  );

  return conversationsWithUnreadCount;
};

export const getMessagesService = async (
  userId: string,
  partnerId: string,
  page: number,
  limit: number,
) => {
  const skip = (page - 1) * limit;

  const conversation = await Conversation.findOne({
    participants: { $all: [userId, partnerId] },
  });

  if (!conversation) return [];

  return await Message.find({ conversationId: conversation._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};

export const getTotalUnreadCountService = async (userId: string) => {
  return await Message.countDocuments({ receiverId: userId, isRead: false });
};
