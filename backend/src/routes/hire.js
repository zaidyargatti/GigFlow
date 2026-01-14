import {Router} from "express";
import { hireBid } from "../controllers/hire.js";
import  protect  from "../middlewares/protect.js";

const router = Router();

router.patch("/:bidId/hire", protect, hireBid);

export default router;
