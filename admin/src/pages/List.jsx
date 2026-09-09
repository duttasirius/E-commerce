import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const List = ({ token }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");

      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // remove product

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { token } },
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="w-full px-4 sm:px-8 py-6">
      {/* Heading */}
      <p className="text-2xl font-bold text-gray-800 mb-6">ALL PRODUCT LIST</p>

      {/* Table Header */}
      <div className="hidden md:grid grid-cols-[1fr_2fr_1fr_1fr_0.5fr] items-center bg-gray-100 px-6 py-4 rounded-xl font-semibold text-gray-700 border">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b className="text-center">Action</b>
      </div>

      {/* Product List */}
      <div className="flex flex-col gap-4 mt-4">
        {list.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-[1fr_2fr] md:grid-cols-[1fr_2fr_1fr_1fr_0.5fr]
            items-center gap-4 border rounded-2xl px-4 py-4 shadow-sm
            hover:shadow-md transition bg-white"
          >
            {/* Image */}
            <img
              src={item.image[0]}
              alt=""
              className="w-20 h-20 object-cover rounded-xl border"
            />

            {/* Name */}
            <p className="font-medium text-gray-800">{item.name}</p>

            {/* Category */}
            <p className="text-gray-600">{item.category}</p>

            {/* Price */}
            <p className="font-semibold text-blue-600">₹{item.price}</p>

            {/* Delete Button */}
            <button
              onClick={() => removeProduct(item._id)}
              className="w-10 h-10 rounded-full bg-red-100 text-red-600
              hover:bg-red-500 hover:text-white transition font-bold"
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
