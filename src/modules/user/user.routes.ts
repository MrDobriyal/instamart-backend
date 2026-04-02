import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { getMe, updateProfile } from "./user.controller";

const router = Router();


router.get("/me", authMiddleware, getMe);
router.put('/profile',authMiddleware,updateProfile);

export default router;