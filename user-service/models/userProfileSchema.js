const mongoose = require("mongoose");
const userServiceSchema = new mongoose.Schema(
  {
    id: Number,
    email: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("UserService", userServiceSchema, "auth");
