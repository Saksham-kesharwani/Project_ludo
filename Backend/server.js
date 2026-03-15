const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const socketHandler = require("./socket/socketHandler");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

// Attach socket handler
socketHandler(io);

server.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on:");
  console.log("  Local:   http://localhost:5000");
  console.log("  Network: http://10.145.232.250/:5000");
});
