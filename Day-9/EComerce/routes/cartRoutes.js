import express from "express";
import { addToCart, getUserCart, updateQty, removeFromCart, clearCart } from "../controllers/cartController.js";
import { isAuthenticate } from "../middlewares/Auth.js";

const router = express.Router();

router.post("/add", isAuthenticate, addToCart);
router.get("/user", isAuthenticate, getUserCart);
router.put("/qty", isAuthenticate, updateQty);
router.delete("/remove", isAuthenticate, removeFromCart);
router.delete("/clear", isAuthenticate, clearCart);

export const cartRoutes = router;