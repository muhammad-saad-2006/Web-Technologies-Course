const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI || !mongoURI.trim()) {
    throw new Error("MONGO_URI is missing. Add it to assignment-4/server/.env.");
  }

  // Try to reach the local MongoDB server. A short timeout makes connection
  // problems easier to identify during local development.
  await mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 5000
  });

  console.log(
    `MongoDB connected successfully: ${mongoose.connection.host}/${mongoose.connection.name}`
  );
};

module.exports = connectDB;
