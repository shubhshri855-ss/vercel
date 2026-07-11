require("dotenv").config();
const mongoose = require("mongoose");

async function testConnection() {
  try {
    console.log("Connecting to:", process.env.DATABASE_URL);
    await mongoose.connect(process.env.DATABASE_URL, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB connected successfully!");
    process.exit(0);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

testConnection();
