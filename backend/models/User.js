const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
    phone: String,
    status: String,
  },
  { timestamps: true }
);

// 🔥 FORCE EXACT COLLECTION NAME
module.exports = mongoose.model("User", userSchema, "users");