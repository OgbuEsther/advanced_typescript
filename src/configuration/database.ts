import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/Esther_And_Chichi");
    console.log("Database connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}
