require('dotenv').config({ quiet: true });
const mongoose = require('mongoose')
const mongoURI = (process.env.MONGO_URI || "mongodb://127.0.0.1:27017/IMS").trim();

const connectToMongo = async () => {
  if (!mongoURI.startsWith("mongodb://") && !mongoURI.startsWith("mongodb+srv://")) {
    throw new Error('Invalid MONGO_URI. It must start with "mongodb://" or "mongodb+srv://".');
  }

  mongoose.set("strictQuery", false);
  await mongoose.connect(mongoURI);
  console.log("Connected to Mongo Successfully!");
};

module.exports = connectToMongo;
