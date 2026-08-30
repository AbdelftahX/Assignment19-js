import http from "http";
import app from "./app";
import { connectDB } from "./config/db.config";
import dotenv from "dotenv";
import { initSocket } from "./utils/socket/socket.service";

dotenv.config();
connectDB();

const server = http.createServer(app);

initSocket(server);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
