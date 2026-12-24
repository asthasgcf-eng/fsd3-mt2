import { Router } from "express";
import { createEvent, deleteEvent, getEvents } from "../controllers/event.controller.js";

const router = Router();

router.route("/").get(getEvents).post(createEvent);
router.delete("/:id", deleteEvent);

export default router;
