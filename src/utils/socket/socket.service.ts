import { Server, Socket } from "socket.io";
import { Server as HttpServer } from "http";
import User from "../../models/user.model";
import { registerChatEvents } from "./socket.events";

let io: Server;
const onlineUsers = new Map<string, Set<string>>();

export const initSocket = (server: HttpServer) => {
  io = new Server(server, {
    cors: { origin: "*" },
  });

  io.use((socket: Socket, next) => {
    const userId = socket.handshake.headers.userid as string;
    if (!userId)
      return next(new Error("Authentication Error: No token provided"));

    socket.data.userId = userId;
    next();
  });

  io.on("connection", (socket: Socket) => {
    const userId = socket.data.userId;

    socket.join(userId);

    if (!onlineUsers.has(userId)) {
      onlineUsers.set(userId, new Set());
      socket.broadcast.emit("user_online", { userId, status: "online" });
    }
    onlineUsers.get(userId)?.add(socket.id);

    registerChatEvents(socket);

    socket.on("disconnect", async () => {
      const userSockets = onlineUsers.get(userId);
      if (userSockets) {
        userSockets.delete(socket.id);

        if (userSockets.size === 0) {
          onlineUsers.delete(userId);
          const lastSeen = new Date();
          await User.findByIdAndUpdate(userId, { lastSeen });
          socket.broadcast.emit("user_offline", { userId, lastSeen });
        }
      }
    });
  });
};

export const getIO = () => {
  if (!io) throw new Error("Socket.io is not initialized");
  return io;
};
