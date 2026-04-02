import { Response } from "express";
import { RequestHandler } from "express";
import Cart from "./cart.model";
import { AuthRequest } from "../../types/request.types";

//  ADD TO CART
export const addToCart:RequestHandler = async (req: any, res: Response) => {
  const userId = req.user.userId;
  const { productId, quantity = 1 } = req.body;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = await Cart.create({
      userId,
      items: [{ productId, quantity }],
    });
     res.json(cart);
     return;
  }

  const itemIndex = cart.items.findIndex(
    (item: any) => item.productId.toString() === productId,
  );

  if (itemIndex > -1) {
    const item = cart.items[itemIndex];
    if (item) {
      item.quantity += quantity;
    }
  } else {
    cart.items.push({ productId, quantity });
  }

  await cart.save();

  res.json(cart);
};

export const getCart:RequestHandler = async (req: any, res: Response) => {
  const userId = req.user.userId;

  const cart = await Cart.findOne({ userId }).populate("items.productId");

  res.json(cart);
};

export const updateCartItem:RequestHandler = async (req: any, res: Response) => {
  const userId = req.user.userId;
  const { productId, quantity } = req.body;

  const cart = await Cart.findOne({ userId });

  if (!cart) {
     res.status(404).json({ message: "Cart not found" });
     return;
  }

  const item = cart.items.find(
    (i: any) => i.productId.toString() === productId,
  );

  if (!item) {
     res.status(404).json({ message: "Item not found" });
     return;
  }

  item.quantity = quantity;

  await cart.save();

  res.json(cart);
};

export const removeCartItem:RequestHandler = async (req: any, res: Response) => {
  const userId = req.user.userId;
  const { productId } = req.body;

  const cart = await Cart.findOne({ userId });

  if (!cart) {
     res.status(404).json({ message: "Cart not found" });
     return;
  }

  //   cart.items = cart.items.filter(
  //     (item: any) => item.productId.toString() !== productId
  //   );
  cart.items.pull({ productId });
  await cart.save();

  res.json(cart);
};

export const clearCart:RequestHandler = async (req: any, res: Response) => {
  const userId = req.user.userId;

  await Cart.findOneAndUpdate({ userId }, { items: [] });

  res.json({ message: "Cart cleared" });
};
