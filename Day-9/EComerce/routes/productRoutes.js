import express from "express";
import { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct } from "../controllers/productController.js";
import { isAuthenticate } from "../middlewares/Auth.js";

const router = express.Router();

router.post("/add", isAuthenticate, addProduct);
router.get("/all", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id", isAuthenticate, updateProduct);
router.delete("/:id", isAuthenticate, deleteProduct);

export const productRoutes = router;