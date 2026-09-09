import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { products, cartItems, updateQuantity } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (products.length > 0) {
      // ✅ wait for products to load first
      const tempData = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            });
          }
        }
      }

      setCartData(tempData);
    }
  }, [cartItems, products]); // ✅ add products as dependency
  return (
    <div className="border-t pt-14 px-4 sm:px-8">
      {/* Heading */}
      <div className="text-2xl mb-8">
        <Title text1={"MY"} text2={"CART"} />
      </div>

      {/* Cart Items */}
      <div>
        {cartData.map((item, index) => {
          const productData = products.find(
            (product) => product._id === item._id,
          );

          return (
            <div
              key={index}
              className="py-5 border-b text-gray-700
              grid grid-cols-[4fr_1fr_0.5fr]
              items-center gap-4"
            >
              {/* LEFT SIDE */}
              <div className="flex items-start gap-4">
                {/* Product Image */}
                <img
                  className="w-20 sm:w-24 border rounded-md"
                  src={productData.image[0]}
                  alt=""
                />

                {/* Product Info */}
                <div>
                  {/* Name */}
                  <p className="text-sm sm:text-lg font-medium">
                    {productData.name}
                  </p>

                  {/* Price + Size */}
                  <div className="flex items-center gap-4 mt-3">
                    {/* Price */}
                    <p className="font-semibold">${productData.price}</p>

                    {/* Size */}
                    <p
                      className="px-3 py-1 border
                      bg-slate-100 rounded-md text-sm"
                    >
                      {item.size}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quantity Input */}
              <input
                onChange={(e) =>
                  e.target.value === "" || e.target.value === "0"
                    ? null
                    : updateQuantity(
                        item._id,
                        item.size,
                        Number(e.target.value),
                      )
                }
                className="border rounded-md
                px-2 py-1 w-16 sm:w-20 outline-none"
                type="number"
                min={1}
                defaultValue={item.quantity}
              />

              {/* Delete Button */}
              <img
                onClick={() => updateQuantity(item._id, item.size, 0)}
                className="w-4 sm:w-5 cursor-pointer
                hover:scale-110 duration-200"
                src={assets.bin_icon}
                alt=""
              />
            </div>
          );
        })}
      </div>

      {/* CART TOTAL */}
      <div className="flex justify-end my-16">
        <div className="w-full sm:max-w-md">
          <CartTotal />
          <div className="w-full text-end">
            <button
              onClick={() => navigate("/place-order")}
              className="bg-blue-500 text-white px-8 py-4 my-8 
  rounded-xl text-base font-medium

  hover:bg-blue-600
  hover:shadow-2xl
  hover:scale-105

  

  transition-all duration-300 cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
