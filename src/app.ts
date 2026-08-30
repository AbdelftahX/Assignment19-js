import express, { Application } from "express";
import postRoutes from "./routes/post.routes";
import chatRoutes from "./routes/chat.routes";
import notificationRoutes from "./routes/notification.routes";

const app: Application = express();

app.use(express.json());

app.use("/api/posts", postRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Social Media API is running..." });
});

export default app;
