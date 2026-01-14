import {Router} from "express";
import { createGig, getGigs } from "../controllers/gig.js";
import protect from "../middlewares/protect.js";
const router = Router();

// Public
router.get("/", getGigs);

// Protected
router.post("/create", protect, createGig);

export default router;
