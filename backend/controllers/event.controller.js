import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export async function getEvents(req, res, next) {
  try {
    const filter = {};
    if (req.query.search) {
      const escaped = String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: escaped, $options: "i" };
    }
    const events = await Event.find(filter).sort({ eventDate: 1 });
    res.json(events);
  } catch (error) {
    next(error);
  }
}

export async function createEvent(req, res, next) {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      error.status = 400;
    }
    next(error);
  }
}

export async function deleteEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid event ID." });
    }

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found." });
    }
    if (await Registration.exists({ eventId: event._id })) {
      return res.status(409).json({
        message: "This event has registrations and cannot be deleted.",
      });
    }

    await event.deleteOne();
    res.json({ message: "Event deleted." });
  } catch (error) {
    next(error);
  }
}
