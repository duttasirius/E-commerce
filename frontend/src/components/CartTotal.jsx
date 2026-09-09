import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { getCartAmount, delivery_fee } = useContext(ShopContext);

  return (
    <div className="w-full max-w-md">
      {/* Heading */}
      <div className="text-2xl">
        <Title text1={"CART"} text2={"TOTAL"} />
      </div>

      {/* Total Box */}
      <div className="mt-6 border rounded-lg p-5 bg-white shadow-sm">
        {/* Subtotal */}
        <div className="flex justify-between text-gray-700">
          <p>SUBTOTAL</p>
          <p>${getCartAmount()}</p>
        </div>

        <hr className="my-4" />

        {/* Shipping Fee */}
        <div className="flex justify-between text-gray-700">
          <p>SHIPPING FEE</p>
          <p>${delivery_fee}</p>
        </div>

        <hr className="my-4" />

        {/* Total */}
        <div className="flex justify-between text-lg font-bold">
          <b>TOTAL</b>

          <b>${getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}</b>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
