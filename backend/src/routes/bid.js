import {Router} from "express";
import {
  createBid,
  getBidsForGig,getMyBids
} from "../controllers/bid.js";
import protect from "../middlewares/protect.js";

const router = Router();

router.post("/create", protect, createBid);

router.get("/my", protect, getMyBids);

router.get("/:gigId", protect, getBidsForGig);

export default router;
