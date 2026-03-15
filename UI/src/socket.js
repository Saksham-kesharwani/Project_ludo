// src/socket.js
import { io } from "socket.io-client";

const URL = "http://172.16.120.243:5000";

export const socket = io(URL, {
  autoConnect: true
});
