import { Product } from "../model/Product.js";

// API - /api/product/add
export const addProduct = async (req, res) => {
  const { name, description, price, category, stock } = req.body;

  if (!name || !description || !price || !category) {
    return res.json({ message: "All fields required", status: false });
  }

  let checkData = await Product.findOne({ name });
  if (!checkData) {
    await Product.create({ name, description, price, category, stock, user: req.userdata._id });
    return res.json({ message: "Product added successfully", status: true });
  } else {
    return res.json({ message: "Product already exists", status: false });
  }
};

// API - /api/product/all
export const getAllProducts = async (req, res) => {
  let products = await Product.find();
  if (!products) {
    return res.json({ message: "No Products Available", status: false });
  }
  return res.json({ message: "All products fetched", products, status: true });
};

// API - /api/product/:id
export const getProductById = async (req, res) => {
  let id = req.params.id;
  let product = await Product.findById(id);
  if (!product) {
    return res.json({ message: "No Data found", status: false });
  }
  return res.json({ message: "Data fetched successfully", product, status: true });
};

// API - /api/product/:id
export const updateProduct = async (req, res) => {
  let id = req.params.id;
  let { name, description, price, category, stock } = req.body;

  let updatedProduct = await Product.findByIdAndUpdate(
    id,
    { name, description, price, category, stock },
    { new: true }
  );

  if (updatedProduct) {
    return res.json({ message: "Product updated successfully", status: true });
  } else {
    return res.json({ message: "Product not found", status: false });
  }
};

// API - /api/product/:id
export const deleteProduct = async (req, res) => {
  let id = req.params.id;
  let deletedProduct = await Product.findByIdAndDelete(id);

  if (deletedProduct) {
    return res.json({ message: "Product deleted successfully", status: true });
  } else {
    return res.json({ message: "Product not found", status: false });
  }
};