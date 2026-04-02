import  { Request, Response } from "express";
import { sendOTP, verifyOTP } from "./auth.service";

export const sendOtpController = async (req: Request, res: Response) => {
  try {
    const { phone } = req.body;

    const data = await sendOTP(phone);

    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const verifyOtpController = async (req: Request, res: Response) => {
  try {
    const { phone, otp } = req.body;

    const data = await verifyOTP(phone, otp);

    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};