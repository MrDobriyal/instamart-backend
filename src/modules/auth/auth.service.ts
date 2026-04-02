import User from "./auth.model";
import jwt from "jsonwebtoken";

const STATIC_OTP = "123456";

export const sendOTP = async (phone: string) => {
  // later integrate SMS provider
  return {
    phone,
    otp: STATIC_OTP,
    message: "OTP sent successfully",
  };
};

export const verifyOTP = async (phone: string, otp: string) => {
  if (otp !== STATIC_OTP) {
    throw new Error("Invalid OTP");
  }

  let user = await User.findOne({ phone });

  if (!user) {
    user = await User.create({ phone });
  }

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  return {
    user,
    token,
  };
};