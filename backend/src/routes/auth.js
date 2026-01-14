import {Router} from 'express';
import protect from '../middlewares/protect.js';
import { register,login,logout,getMe } from '../controllers/auth.js';
const router = Router();

router.get("/me", protect,getMe);
router.post('/register',register)
router.post("/login", login);
router.post("/logout", protect, logout);



export default router;