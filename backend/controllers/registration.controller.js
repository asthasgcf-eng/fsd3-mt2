import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export async function getRegistrations(_req, res, next) {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    next(error);
  }
}

export async function createRegistration(req, res, next) {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;
    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ message: "Select a valid event." });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "The selected event does not exist." });
    }

    const duplicate = await Registration.exists({ rollNumber, eventId });
    if (duplicate) {
      return res.status(409).json({
        message: "This roll number is already registered for the selected event.",
      });
    }

    const participantCount = await Registration.countDocuments({ eventId });
    if (participantCount >= event.maxParticipants) {
      return res.status(409).json({ message: "This event has reached its participant limit." });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });
    await registration.populate("eventId", "title category venue eventDate");
    res.status(201).json(registration);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      error.status = 400;
    }
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This roll number is already registered for the selected event.",
      });
    }
    next(error);
  }
}
