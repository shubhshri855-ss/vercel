const mongoose = require("mongoose");

let connectDb = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("mongodb connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

module.exports = connectDb;