import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required. Set it in backend/.env.");
  }

  await mongoose.connect(uri, { dbName: "cluster1" });
  console.log("Connected to MongoDB");
}
