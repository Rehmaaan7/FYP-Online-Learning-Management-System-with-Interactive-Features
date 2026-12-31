import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Database connected successfully");

  } catch (error) {
    console.error("DATABASE CONNECTION FAILED:", {
      name: error.name,
      message: error.message,
      code: error.code,
    });

    throw error;
  }
};

export default connectDb;
