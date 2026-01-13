import {Router} from 'express';
import protect from '../middlewares/protect.js';
import { register,login,logout } from '../controllers/auth.js';
const router = Router();

router.post('/register',register)
router.post("/login", login);
router.post("/logout", protect, logout);

export default router;