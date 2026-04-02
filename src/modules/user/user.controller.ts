import User from "../auth/auth.model"; 
import { Request, Response } from "express";

export const getMe = async (req: Request, res: Response) => {
  const userId = (req as any).user.userId;

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

export const updateProfile = async (req: any, res: any) => {
  const userId = req.user.userId;

  const user = await User.findByIdAndUpdate(
    userId,
    req.body,
    { new: true }
  );

  res.json(user);
};