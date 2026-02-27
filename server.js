require('dotenv').config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");

const connectDB = require("./config/db");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

// Connect Database
connectDB();

app.use(cors());
app.use(express.json());

// Make socket available inside routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/tasks", require("./routes/taskRoutes"));

// authenticate socket connections using token
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth && socket.handshake.auth.token;
    if (!token) {
      socket.user = null;
      return next();
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET || "secret");
    socket.user = payload;
    next();
  } catch (err) {
    socket.user = null;
    next();
  }
});

// Socket connection
io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id, socket.user ? socket.user.username : "(unknown)");

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});