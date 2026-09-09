import express from "express";
import adminAuth from "../middleware/adminAuth.js";
import {
  allOrders,
  placeOrder,
  placeOrderWithRazorpay,
  placeOrderWithStripe,
  updateStatus,
  usersOrders,
  verifyRazorpay,
  verifyStripe,
} from "../controllers/orderController.js";
import authUser from "../middleware/auth.js";

const orderRouter = express.Router();

// admin feature
orderRouter.post("/list", adminAuth, allOrders);
orderRouter.post("/status", adminAuth, updateStatus);

// payment feature

orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/stripe", authUser, placeOrderWithStripe);
orderRouter.post("/razorpay", authUser, placeOrderWithRazorpay);

// user feature
orderRouter.post("/userorders", authUser, usersOrders);

// verify stripe
orderRouter.post("/verifystripe", authUser, verifyStripe);
// verify razorpay
orderRouter.post("/verifyRazorpay", authUser, verifyRazorpay);

export default orderRouter;
