import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const url = process.env.MONGO_URL || "mongodb://localhost:27017/prep-be";
    await mongoose.connect(url);

    console.log("connected to the database");
  } catch (error) {
    console.error("could not connect to the database", error);
    process.exit(1);
  }
};

export default connectDB;
