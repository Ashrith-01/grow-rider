import { io } from "socket.io-client";

// create a socket instance but defer connecting until we can supply a token
const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  autoConnect: false,
});

export default socket;