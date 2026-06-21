import { Server } from "socket.io";
import http from "http";

const server = http.createServer();
const port = 8080;

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (client) => {
  client.emit("message", "hi Welcome Sir !");
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
