const Message = require("../models/Message");

exports.saveMessage = async (data) => {
  try {
    const newMessage = new Message({
      sender: data.sender,
      receiver: data.receiver,
      content: data.content,
    });

    const savedMessage = await newMessage.save();

    console.log("✅ Message saved:", savedMessage);

    return savedMessage; // 🔥 important
  } catch (error) {
    console.error("❌ Error saving message:", error);
    return null; // controlled failure
  }
};