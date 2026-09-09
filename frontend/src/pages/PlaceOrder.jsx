import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");

  const navigate = useNavigate();

  const {
    products,
    delivery_fee,
    cartItems,
    setCartItems,
    getCartAmount,
    backendUrl,
    token,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  // INPUT CHANGE HANDLER
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setFormData((data) => ({
      ...data,
      [name]: value,
    }));
  };

  //******************* */ Function to open Razorpay payment popup
  const initPay = (order) => {
    // param order coming from backend razorpay order send via res.json to frontend
    // Razorpay payment options
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,

      // Payment amount received from Razorpay order
      // Amount is already in paise
      amount: order.amount,

      currency: order.currency,

      // Payment popup title
      name: "Order Payment",

      // Payment popup description
      description: "Order Payment",

      // Razorpay payment order id
      // This order comes from backend Razorpay response
      // ⚠️ Use razorpay order.id
      order_id: order.id,

      // Receipt contains MongoDB order id
      // Helps link Razorpay payment with our database order
      receipt: order.receipt,

      // Runs automatically after successful payment
      handler: async (response) => {
        // Razorpay sends payment details here
        console.log(response);
        try {
          const { data } = await axios.post(
            backendUrl + "/api/order/verifyRazorpay",
            response,
            { headers: { token } },
          );
          if (data.success) {
            navigate("/");
            setCartItems({});
          }
        } catch (error) {
          console.log(error);
        }
      },
    };

    // Creating Razorpay instance using options
    const rzp = new window.Razorpay(options);

    // Opening Razorpay payment popup
    rzp.open();
  };

  // ***************************PLACE ORDER
  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!token) {
      return toast.error("Please login first");
    }

    try {
      let orderItems = [];

      // PREPARE ORDER ITEMS
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items),
            );

            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];

              orderItems.push(itemInfo);
            }
          }
        }
      }

      // CHECK EMPTY CART
      if (orderItems.length === 0) {
        return toast.error("Your cart is empty");
      }

      // ORDER DATA
      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method) {
        // CASH ON DELIVERY
        case "cod": {
          const response = await axios.post(
            backendUrl + "/api/order/place",
            orderData,
            {
              headers: { token },
            },
          );

          if (response.data.success) {
            toast.success(response.data.message);

            setCartItems({});

            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }

          break;
        }

        // STRIPE PAYMENT
        case "stripe": {
          const responseStripe = await axios.post(
            backendUrl + "/api/order/stripe",
            orderData,
            {
              headers: { token },
            },
          );

          if (responseStripe.data.success) {
            const { session_url } = responseStripe.data;

            window.location.replace(session_url);
          } else {
            toast.error(responseStripe.data.message);
          }

          break;
        }

        // RAZORPAY PAYMENT
        case "razorpay": {
          const responseRazorpay = await axios.post(
            backendUrl + "/api/order/razorpay",
            orderData,
            {
              headers: { token },
            },
          );

          if (responseRazorpay.data.success) {
            initPay(responseRazorpay.data.order);
            console.log(responseRazorpay.data);

            toast.success("Razorpay Order Created");
          } else {
            toast.error(responseRazorpay.data.message);
          }

          break;
        }

        default:
          toast.error("Select payment method");
          break;
      }
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="border-t pt-10 px-4 sm:px-8 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* LEFT SIDE */}
        <div className="flex-1">
          <div className="mb-6">
            <Title text1={"delivery"} text2={"information"} />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                required
                onChange={onChangeHandler}
                name="firstName"
                value={formData.firstName}
                className="border rounded-lg px-4 py-3 w-full outline-none focus:border-black"
                type="text"
                placeholder="First Name"
              />

              <input
                required
                onChange={onChangeHandler}
                name="lastName"
                value={formData.lastName}
                className="border rounded-lg px-4 py-3 w-full outline-none focus:border-black"
                type="text"
                placeholder="Last Name"
              />
            </div>

            <input
              required
              onChange={onChangeHandler}
              name="email"
              value={formData.email}
              className="border rounded-lg px-4 py-3 outline-none focus:border-black"
              type="email"
              placeholder="Enter Your Email"
            />

            <input
              required
              onChange={onChangeHandler}
              name="street"
              value={formData.street}
              className="border rounded-lg px-4 py-3 outline-none focus:border-black"
              type="text"
              placeholder="Street Name"
            />

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                required
                onChange={onChangeHandler}
                name="city"
                value={formData.city}
                className="border rounded-lg px-4 py-3 w-full outline-none focus:border-black"
                type="text"
                placeholder="City Name"
              />

              <input
                required
                onChange={onChangeHandler}
                name="state"
                value={formData.state}
                className="border rounded-lg px-4 py-3 w-full outline-none focus:border-black"
                type="text"
                placeholder="State Name"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                required
                onChange={onChangeHandler}
                name="zipcode"
                value={formData.zipcode}
                className="border rounded-lg px-4 py-3 w-full outline-none focus:border-black"
                type="number"
                placeholder="Zipcode"
              />

              <input
                required
                onChange={onChangeHandler}
                name="country"
                value={formData.country}
                className="border rounded-lg px-4 py-3 w-full outline-none focus:border-black"
                type="text"
                placeholder="Country"
              />
            </div>

            <input
              required
              onChange={onChangeHandler}
              name="phone"
              value={formData.phone}
              className="border rounded-lg px-4 py-3 outline-none focus:border-black"
              type="number"
              placeholder="Phone Number"
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[450px]">
          <CartTotal />

          <div className="mt-8">
            <div className="mb-5">
              <Title text1={"payment"} text2={"method"} />
            </div>

            <div className="flex flex-col gap-4">
              {/* STRIPE */}
              <div
                onClick={() => setMethod("stripe")}
                className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  method === "stripe"
                    ? "border-black bg-gray-100"
                    : "border-gray-300"
                }`}
              >
                <p
                  className={`min-w-4 h-4 border rounded-full ${
                    method === "stripe" ? "bg-green-500" : ""
                  }`}
                ></p>

                <img className="h-5" src={assets.stripe_logo} alt="Stripe" />
              </div>

              {/* RAZORPAY */}
              <div
                onClick={() => setMethod("razorpay")}
                className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  method === "razorpay"
                    ? "border-black bg-gray-100"
                    : "border-gray-300"
                }`}
              >
                <p
                  className={`min-w-4 h-4 border rounded-full ${
                    method === "razorpay" ? "bg-green-500" : ""
                  }`}
                ></p>

                <img
                  className="h-5"
                  src={assets.razorpay_logo}
                  alt="Razorpay"
                />
              </div>

              {/* COD */}
              <div
                onClick={() => setMethod("cod")}
                className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  method === "cod"
                    ? "border-black bg-gray-100"
                    : "border-gray-300"
                }`}
              >
                <p
                  className={`min-w-4 h-4 border rounded-full ${
                    method === "cod" ? "bg-green-500" : ""
                  }`}
                ></p>

                <p className="font-medium text-gray-700">CASH ON DELIVERY</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-end">
            <button
              type="submit"
              className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition duration-300"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
