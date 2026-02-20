import express from "express";
import mongoose from "mongoose";
import { userRoutes } from "./routes/userRoutes.js";
import { productRoutes } from "./routes/productRoutes.js";
import { cartRoutes } from "./routes/cartRoutes.js";
import { config } from "dotenv";
config({ path: ".env" });

const app = express();
app.use(express.json());

const mongoUri = process.env.MONGO_URL || process.env.MONGO_URI;
const port = process.env.PORT || 5000;

if (!mongoUri) {
  console.log("Missing MONGO_URL (or MONGO_URI) in .env");
  process.exit(1);
}

mongoose.connect(mongoUri, { dbName: "EcommerceAPI" }).then(() => {
  console.log("Mongo is connected........");
}).catch((err) => {
  console.log(err);
});

app.use("/api/user", userRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
