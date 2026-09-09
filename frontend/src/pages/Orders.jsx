import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);

  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(false);

  // ─── LOAD USER ORDERS ──────────────────────────────────────────────────────
  const loadOrderData = async () => {
    if (!token) return;

    try {
      setLoading(true);

      const response = await axios.post(
        backendUrl + "/api/order/userorders",
        {},
        { headers: { token } },
      );

      if (response.data.success) {
        const allOrdersItem = [];

        response.data.orders.forEach((order) => {
          if (!order.items || !Array.isArray(order.items)) return;

          order.items.forEach((item) => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
            });
          });
        });

        setOrderData(allOrdersItem.reverse());
      }
    } catch (error) {
      console.log("LOAD ORDERS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  // ─── RELOAD WHEN TOKEN CHANGES ─────────────────────────────────────────────
  useEffect(() => {
    loadOrderData();
  }, [token]);

  // ─── RENDER ────────────────────────────────────────────────────────────────
  return (
    <div className="border-t pt-16">
      {/* TITLE */}
      <div className="text-2xl">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      {/* LOADING STATE */}
      {loading ? (
        <div className="mt-10">
          <p className="text-gray-500">Loading orders...</p>
        </div>
      ) : (
        <div>
          {/* EMPTY STATE */}
          {orderData.length === 0 ? (
            <div className="mt-10">
              <p className="text-gray-500 text-lg">No Orders Found</p>
            </div>
          ) : (
            orderData.map((item, index) => (
              <div
                key={index}
                className="py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                {/* LEFT: ITEM INFO */}
                <div className="flex items-start gap-6 text-sm">
                  {/* FIX: safe image access — won't crash if image is missing */}
                  <img
                    className="w-16 sm:w-20 rounded"
                    src={item.image?.[0] || ""}
                    alt={item.name || "Product"}
                  />

                  <div>
                    <p className="sm:text-base font-medium">{item.name}</p>

                    <div className="flex flex-wrap items-center gap-3 mt-2 text-base text-gray-700">
                      {/* FIX: currency comes from ShopContext — was undefined before */}
                      <p>
                        {currency}
                        {item.price}
                      </p>
                      <p>Qty: {item.quantity}</p>
                      <p>Size: {item.size}</p>
                    </div>

                    <p className="mt-2">
                      Date:{" "}
                      <span className="text-gray-400">
                        {new Date(item.date).toDateString()}
                      </span>
                    </p>

                    <p className="mt-2">
                      Payment:{" "}
                      <span className="text-gray-400">
                        {item.paymentMethod}
                      </span>
                    </p>
                  </div>
                </div>

                {/* RIGHT: STATUS + TRACK */}
                <div className="flex justify-between md:w-1/2">
                  <div className="flex items-center gap-2">
                    <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                    <p className="text-sm md:text-base">{item.status}</p>
                  </div>

                  <button
                    onClick={loadOrderData}
                    className="border px-4 py-2 text-sm font-medium rounded hover:bg-black hover:text-white transition-all duration-300"
                  >
                    Track Order
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Orders;
