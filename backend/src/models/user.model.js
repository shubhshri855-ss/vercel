const { default: mongoose } = require("mongoose");

let userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
    },
    provider: {
      type: String,
      enum: ["google", "facebook", "github"],
    },
    githubAccessToken: {
      type: String,
    },
    provider_id: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

let UserModel = mongoose.model("users", userSchema);

module.exports = UserModel;