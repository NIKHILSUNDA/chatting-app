require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes"); // ✅ NEW
const socketHandler = require("./sockets/socket");

const app = express();

// 🔌 DB connect
connectDB();

// 🔧 Middlewares
app.use(cors());
app.use(express.json());

// 📡 Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes); // ✅ NEW (important)

// 🌐 HTTP + Socket setup
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// 🔁 Socket handler
socketHandler(io);

// 🧪 Test route
app.get("/", (req, res) => {
  res.send("API running...");
});

// 🚀 Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});