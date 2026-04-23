const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: String,
  password: { type: String, required: true },
  status: { type: String, default: "OFFLINE" },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);