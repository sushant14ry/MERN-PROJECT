import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

// middleware
app.use(express.static("public"));

// using Socket.io
const io = new Server(server);

// Routes
app.get("/", (req, res) => {
  return res.sendFile("index.html");
});

// Check Socket.io Connection
io.on("connection", (socket) => {
  console.log("A user connected : " + socket.id);

  // Recieved Message in Server from client
  socket.on("message", (msg) => {
    console.log(msg);
    // Send Message from Server to client
    io.emit("message", msg);
  });

  // Client disconnect
  socket.on("disconnect", (msg) => {
    console.log("User Disconnected : " + socket.id);
  });
});

// Run Server
server.listen(3000, () => {
  console.log("Server is Runnin Port no : 3000");
});
