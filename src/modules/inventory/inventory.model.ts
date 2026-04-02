import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
  },
  stock: Number,
  warehouse: String,
});

export default mongoose.model("Inventory", inventorySchema);