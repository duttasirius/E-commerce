import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    if (!token) {
      return null;
    }

    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } },
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: event.target.value },
        { headers: { token } },
      );
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchOrders();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  return (
    <div className="p-4 md:p-8">
      <h3 className="text-2xl font-semibold mb-6 text-gray-800">Order List</h3>

      <div className="flex flex-col gap-5">
        {orders.map((order, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-5 items-start border border-gray-200 rounded-xl p-5 shadow-sm bg-white"
          >
            {/* Parcel Icon */}
            <div className="flex justify-center md:justify-start">
              <img className="w-14" src={assets.parcel_icon} alt="parcel" />
            </div>

            {/* Product Details */}
            <div>
              <div className="flex flex-col gap-1">
                {order.items.map((item, itemIndex) => (
                  <p key={itemIndex} className="text-sm text-gray-700">
                    <span className="font-medium">{item.name}</span> ×{" "}
                    {item.quantity}
                    {item.size && (
                      <span className="ml-1 text-gray-500">({item.size})</span>
                    )}
                  </p>
                ))}
              </div>

              {/* Address */}
              <div className="mt-4 text-sm text-gray-600">
                <p className="font-semibold text-gray-800">
                  {order.address.firstName} {order.address.lastName}
                </p>

                <p>{order.address.street}</p>

                <p>
                  {order.address.city}, {order.address.state},{" "}
                  {order.address.country}, {order.address.zipcode}
                </p>

                <p>{order.address.phone}</p>
              </div>
            </div>

            {/* Order Info */}
            <div className="text-sm text-gray-700 flex flex-col gap-2">
              <p>
                <span className="font-semibold">Items:</span>{" "}
                {order.items.length}
              </p>

              <p>
                <span className="font-semibold">Method:</span>{" "}
                {order.paymentMethod}
              </p>

              <p>
                <span className="font-semibold">Payment:</span>{" "}
                <span
                  className={`font-medium ${
                    order.payment ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {order.payment ? "Done" : "Pending"}
                </span>
              </p>

              <p>
                <span className="font-semibold">Date:</span>{" "}
                {new Date(order.date).toLocaleDateString()}
              </p>
            </div>

            {/* Amount */}
            <div className="flex items-center">
              <p className="text-lg font-bold text-gray-800">₹{order.amount}</p>
            </div>

            {/* Status */}
            <div>
              <select
                onChange={() => statusHandler(event, order._id)}
                value={order.status}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black"
              >
                <option value="Order Placed">Order Placed</option>

                <option value="Packing">Packing</option>

                <option value="Shipping">Shipping</option>

                <option value="Out for Delivery">Out for Delivery</option>

                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
