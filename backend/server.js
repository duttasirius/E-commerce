import express from "express";
import cors from "cors";
import "dotenv/config";

import connectDB from "./congifg/db.js";
import connectCloudinary from "./congifg/cloudinary.js";

import { userRouter } from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import newsLetterRouter from "./routes/newsLteerRoutes.js";
import chatRouter from "./routes/chatRoute.js";

const app = express();

connectDB();
connectCloudinary();

app.use(express.json());
app.use(cors());

app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/newsletter", newsLetterRouter);
app.use("/api/chat", chatRouter);

app.get("/", (req, res) => {
  res.send("api is working");
});

export default app;
