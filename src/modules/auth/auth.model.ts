import mongoose from "mongoose";
import { IUser } from "../../types/user.types";

const addressSchema = new mongoose.Schema({
  street: String,
  city: String,
  pincode: String,
  isDefault: Boolean,
});


const userSchema = new mongoose.Schema<IUser>(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    name:String,
    email:String,
    addresses: [addressSchema],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);