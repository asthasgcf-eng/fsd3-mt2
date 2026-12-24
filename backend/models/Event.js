import mongoose from "mongoose";

const categories = ["Workshop", "Seminar", "Hackathon", "Competition"];

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: categories },
    venue: { type: String, required: true, trim: true },
    eventDate: { type: Date, required: true },
    maxParticipants: { type: Number, required: true, min: 1, validate: Number.isInteger },
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
