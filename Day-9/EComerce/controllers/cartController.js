import { Cart } from "../model/Cart.js";

// API - /api/cart/add
export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId) {
    return res.json({ message: "Product ID required", status: false });
  }

  let cart = await Cart.findOne({ user: req.userdata._id });
  if (!cart) {
    await Cart.create({ user: req.userdata._id, items: [{ product: productId, quantity: quantity || 1 }] });
    return res.json({ message: "Product added to cart", status: true });
  } else {
    let itemIndex = cart.items.findIndex((item) => item.product.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity || 1;
    } else {
      cart.items.push({ product: productId, quantity: quantity || 1 });
    }
    await cart.save();
    return res.json({ message: "Cart updated successfully", status: true });
  }
};

// API - /api/cart/user
export const getUserCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.userdata._id }).populate("items.product");
  if (!cart) {
    return res.json({ message: "Cart is empty", status: false });
  }
  return res.json({ message: "Cart fetched successfully", cart, status: true });
};

// API - /api/cart/qty
export const updateQty = async (req, res) => {
  const { productId, quantity } = req.body;

  let cart = await Cart.findOne({ user: req.userdata._id });
  if (!cart) {
    return res.json({ message: "Cart not found", status: false });
  }

  let item = cart.items.find((item) => item.product.toString() === productId);
  if (!item) {
    return res.json({ message: "Product not in cart", status: false });
  }

  item.quantity = quantity;
  await cart.save();
  return res.json({ message: "Quantity updated successfully", status: true });
};

// API - /api/cart/remove
export const removeFromCart = async (req, res) => {
  const { productId } = req.body;

  let cart = await Cart.findOne({ user: req.userdata._id });
  if (!cart) {
    return res.json({ message: "Cart not found", status: false });
  }

  cart.items = cart.items.filter((item) => item.product.toString() !== productId);
  await cart.save();
  return res.json({ message: "Product removed from cart", status: true });
};

// API - /api/cart/clear
export const clearCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.userdata._id });
  if (!cart) {
    return res.json({ message: "Cart not found", status: false });
  }

  cart.items = [];
  await cart.save();
  return res.json({ message: "Cart cleared successfully", status: true });
};