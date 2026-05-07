const mongoose = require('mongoose')
const mongoURI = process.env.MONGODB_URI
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to MongoDB");
  }
  catch (err) {
    console.error("Error Connecting to MongoDB:", err);
    process.exit(1)
  }
}
module.exports = connectDB
