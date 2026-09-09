import Razorpay from "razorpay";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";
import razorpay from "razorpay";

// global currency
const currency = "inr";
const deliveryCharge = 10;

// -----GATEWAY INITIALIZE
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);

    await newOrder.save();

    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({
      success: true,
      message: "ORDER PLACED",
    });
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "INVALID TOKEN",
    });
  }
};

// Controller function for placing Stripe order
export const placeOrderWithStripe = async (req, res) => {
  try {
    // Getting data sent from frontend request body
    const { userId, items, amount, address } = req.body;

    // Getting frontend URL origin from request headers
    // Example: http://localhost:5173
    const { origin } = req.headers;

    // Creating order object to store in MongoDB
    const orderData = {
      userId, // User who placed the order
      items, // Products ordered
      address, // Shipping address
      amount, // Total amount
      paymentMethod: "Stripe", // Payment type
      payment: false, // Payment not completed yet
      date: Date.now(), // Current timestamp
    };

    // Creating new order document using mongoose model
    const newOrder = new orderModel(orderData);

    // Saving order into database
    await newOrder.save();

    // Creating Stripe line items from cart items
    const line_items = items.map((item) => ({
      price_data: {
        currency: currency, // Currency like INR/USD

        // Product details shown in Stripe checkout
        product_data: {
          name: item.name,
        },

        // Stripe accepts amount in paise/cents
        // So multiplying by 100
        unit_amount: item.price * 100,
      },

      // Quantity of product
      quantity: item.quantity,
    }));

    // Adding delivery charge as separate item
    line_items.push({
      price_data: {
        currency: currency,

        product_data: {
          name: "Delivery Charges",
        },

        // Delivery fee converted to paise/cents
        unit_amount: deliveryCharge * 100,
      },

      quantity: 1,
    });

    // Creating Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      // Redirect if payment successful
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,

      // Redirect if payment cancelled/failed
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,

      // Products shown in Stripe checkout page
      line_items,

      // Payment mode
      mode: "payment",
    });

    // Sending success response with Stripe checkout URL
    res.json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    // Printing error in backend console
    console.log(error);

    // Sending error response
    return res.status(401).json({
      success: false,
      message: "INVALID TOKEN",
    });
  }
};

// Controller function to verify Stripe payment
export const verifyStripe = async (req, res) => {
  try {
    // Getting order details sent from frontend
    const { orderId, success, userId } = req.body;

    // Checking if payment was successful
    // Stripe sends success = "true"
    if (success === "true") {
      // Updating order payment status to true
      await orderModel.findByIdAndUpdate(orderId, {
        payment: true,
      });

      // Clearing user's cart after successful payment
      await userModel.findByIdAndUpdate(userId, {
        cartData: {},
      });

      // Sending success response to frontend
      res.json({
        success: true,
      });
    } else {
      // If payment failed/cancelled
      // Delete the created order from database
      await orderModel.findByIdAndDelete(orderId);

      // Sending failed response
      res.json({
        success: false,
      });
    }
  } catch (error) {
    // Printing error in backend console
    console.log(error);
  }
};

// Controller function for placing Razorpay order
export const placeOrderWithRazorpay = async (req, res) => {
  try {
    // Getting order data sent from frontend
    const { userId, items, amount, address } = req.body;

    // Creating MongoDB order object
    // This is OUR app order
    const orderData = {
      userId, // User placing order
      items, // Products ordered
      address, // Shipping address
      amount, // Total order amount
      paymentMethod: "Razorpay", // Payment type used
      payment: false, // Payment not completed yet
      date: Date.now(), // Current date/time
    };

    // Creating mongoose order document
    const newOrder = new orderModel(orderData);

    // Saving order in MongoDB
    await newOrder.save();

    // Razorpay order options
    const options = {
      // Razorpay accepts amount in paise
      // So multiply by 100
      amount: amount * 100,

      // Currency in uppercase like INR
      currency: currency.toUpperCase(),

      // Linking Razorpay order with MongoDB order
      // receipt stores our database order id
      receipt: newOrder._id.toString(),
    };

    // Creating Razorpay payment order
    // Razorpay automatically returns:
    // error -> if failed
    // order -> Razorpay generated payment order
    await razorpayInstance.orders.create(options, (error, order) => {
      // If Razorpay order creation fails
      if (error) {
        console.log(error);

        return res.json({
          success: false,
        });
      }

      // Sending Razorpay order to frontend
      // Frontend uses this order to open payment popup
      res.json({
        success: true,
        order,
      });
    });
  } catch (error) {
    // Printing backend error
    console.log(error);

    // Sending error response
    return res.status(401).json({
      success: false,
      message: "INVALID TOKEN",
    });
  }
};

// verify razorpay payments
export const verifyRazorpay = async (req, res) => {
  try {
    const { userId, razorpay_order_id } = req.body;

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (orderInfo.status === "paid") {
      await orderModel.findByIdAndUpdate(orderInfo.receipt, { payment: true });
      await userModel.findByIdAndUpdate(userId, { cartData: {} });
      res.json({
        success: true,
        message: "PAYMENT SUCCESSFUL",
      });
    } else {
      console.log(error);
    }
  } catch (error) {}
};

// for admin
export const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "INVALID TOKEN",
    });
  }
};

// for user

export const usersOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    // FIND ALL ORDERS OF USER
    const orders = await orderModel.find({ userId });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await orderModel.findByIdAndUpdate(orderId, { status });

    res.json({
      success: true,
      message: "STATUS UPDATED",
    });
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "INVALID TOKEN",
    });
  }
};
