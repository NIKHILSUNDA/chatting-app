const Message = require("../models/Message");

exports.saveMessage = async (data) => {
  const message = await Message.create({
    sender: data.sender,
    receiver: data.receiver,
    content: data.content,
  });

  return message;
};