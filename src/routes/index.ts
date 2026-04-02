import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import userRoutes from "../modules/user/user.routes";
import cartRoutes from "../modules/cart/cart.routes";


const router = Router();

router.use("/auth", authRoutes);
router.use("/auth",userRoutes);
router.use("/cart", cartRoutes);

export default router;