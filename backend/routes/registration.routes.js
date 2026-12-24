import { Router } from "express";
import {
  createRegistration,
  getRegistrations,
} from "../controllers/registration.controller.js";

const router = Router();

router.route("/").get(getRegistrations).post(createRegistration);

export default router;
