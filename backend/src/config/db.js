import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "contact-manager", // dbName should be a string
    });
    console.log(` MongoDB Connected: ${conn.connection.host}`);
    console.log(` Database: ${conn.connection.name}`);

  } catch (error) {
    console.error("Error connecting to database:", error.message);
    // Exit process with failure
    process.exit(1);
  }
};
