import {Router} from 'express';
import protect from '../middlewares/protect.js';
import { register } from '../controllers/auth.js';
const router = express.Router();

router.post('/register',register)
router.post("/login", login);
router.post("/logout", protect, logout);

export default router;