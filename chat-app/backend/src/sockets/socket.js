const { saveMessage } = require("../controllers/messageController");

const users = {};

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // 🔹 join user
    socket.on("join", (userId) => {
      if (!userId) {
        console.log("❌ Invalid userId");
        return;
      }

      users[userId] = socket.id;

      console.log("✅ User joined:", userId);
      console.log("🧠 Current users map:", users);
    });

    // 🔹 send message
    socket.on("sendMessage", async (data) => {
      console.log("📨 Incoming message:", data);

      const message = await saveMessage(data);

      if (!message) {
        console.log("❌ Message not saved");
        return;
      }

      const receiverSocket = users[data.receiver];

      console.log("🎯 Sending to:", data.receiver);
      console.log("🔌 Receiver socket:", receiverSocket);

      if (receiverSocket) {
        io.to(receiverSocket).emit("receiveMessage", message);
      } else {
        console.log("⚠️ Receiver not connected");
      }

      // sender ko bhi bhej (important)
      socket.emit("receiveMessage", message);
    });

    // 🔹 disconnect
    socket.on("disconnect", () => {
      console.log("❌ Disconnected:", socket.id);

      for (let userId in users) {
        if (users[userId] === socket.id) {
          delete users[userId];
        }
      }

      console.log("🧠 Users after disconnect:", users);
    });
  });
};

module.exports = socketHandler;