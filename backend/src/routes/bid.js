import {Router} from "express";
import {
  createBid,
  getBidsForGig,
} from "../controllers/bid.js";
import protect from "../middlewares/protect.js";

const router = Router();

router.post("/create", protect, createBid);
router.get("/:gigId", protect, getBidsForGig);

export default router;
