import React, { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import { Loader2 } from "lucide-react";

const Add = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Prevent multiple clicks/submissions
    if (isLoading) return;

    try {
      // Start loading
      setIsLoading(true);

      const formdata = new FormData();

      formdata.append("name", name);
      formdata.append("description", description);
      formdata.append("price", price);
      formdata.append("category", category);
      formdata.append("subCategory", subCategory);
      formdata.append("bestseller", bestseller);
      formdata.append("sizes", JSON.stringify(sizes));

      image1 && formdata.append("image1", image1);
      image2 && formdata.append("image2", image2);
      image3 && formdata.append("image3", image3);
      image4 && formdata.append("image4", image4);

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formdata,
        {
          headers: {
            token,
          },
        },
      );

      if (response.data.success) {
        toast.success(response.data.message);

        // Reset form
        setName("");
        setDescription("");
        setPrice("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setCategory("Men");
        setSubCategory("Topwear");
        setBestseller(false);
        setSizes([]);
      } else {
        toast.error(response.data.message);
      }

      console.log(response.data);
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Something went wrong while adding the product.",
      );
    } finally {
      // Stop loading whether success or error
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col w-full items-start gap-6 p-6 bg-white rounded-2xl shadow-md"
    >
      {/* Upload Images */}
      <div className="w-full">
        <p className="mb-3 text-lg font-semibold text-gray-700">
          UPLOAD IMAGES
        </p>

        <div className="flex gap-4 flex-wrap">
          {/* Image 1 */}
          <label
            htmlFor="image1"
            className={`border-2 border-dashed border-gray-300 rounded-xl p-2 transition ${
              isLoading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:border-blue-500"
            }`}
          >
            <img
              src={!image1 ? assets.upload_area : URL.createObjectURL(image1)}
              alt=""
              className="w-24 h-24 object-cover"
            />

            <input
              onChange={(e) => setImage1(e.target.files[0])}
              type="file"
              id="image1"
              hidden
              disabled={isLoading}
            />
          </label>

          {/* Image 2 */}
          <label
            htmlFor="image2"
            className={`border-2 border-dashed border-gray-300 rounded-xl p-2 transition ${
              isLoading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:border-blue-500"
            }`}
          >
            <img
              src={!image2 ? assets.upload_area : URL.createObjectURL(image2)}
              alt=""
              className="w-24 h-24 object-cover"
            />

            <input
              onChange={(e) => setImage2(e.target.files[0])}
              type="file"
              id="image2"
              hidden
              disabled={isLoading}
            />
          </label>

          {/* Image 3 */}
          <label
            htmlFor="image3"
            className={`border-2 border-dashed border-gray-300 rounded-xl p-2 transition ${
              isLoading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:border-blue-500"
            }`}
          >
            <img
              src={!image3 ? assets.upload_area : URL.createObjectURL(image3)}
              alt=""
              className="w-24 h-24 object-cover"
            />

            <input
              onChange={(e) => setImage3(e.target.files[0])}
              type="file"
              id="image3"
              hidden
              disabled={isLoading}
            />
          </label>

          {/* Image 4 */}
          <label
            htmlFor="image4"
            className={`border-2 border-dashed border-gray-300 rounded-xl p-2 transition ${
              isLoading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:border-blue-500"
            }`}
          >
            <img
              src={!image4 ? assets.upload_area : URL.createObjectURL(image4)}
              alt=""
              className="w-24 h-24 object-cover"
            />

            <input
              onChange={(e) => setImage4(e.target.files[0])}
              type="file"
              id="image4"
              hidden
              disabled={isLoading}
            />
          </label>
        </div>
      </div>

      {/* Product Name */}
      <div className="w-full">
        <p className="mb-2 font-medium text-gray-700">PRODUCT NAME</p>

        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          required
          disabled={isLoading}
          placeholder="PRODUCT NAME"
          className="w-full max-w-lg px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
      </div>

      {/* Product Description */}
      <div className="w-full">
        <p className="mb-2 font-medium text-gray-700">PRODUCT DESCRIPTION</p>

        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          required
          disabled={isLoading}
          placeholder="WRITE PRODUCT DESCRIPTION"
          className="w-full max-w-lg px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 resize-none h-32 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
      </div>

      {/* Category & Subcategory */}
      <div className="flex flex-col sm:flex-row gap-6 w-full">
        <div>
          <p className="mb-2 font-medium text-gray-700">PRODUCT CATEGORY</p>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={isLoading}
            className="px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className="mb-2 font-medium text-gray-700">SUB CATEGORY</p>

          <select
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            disabled={isLoading}
            className="px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>
      </div>

      {/* Product Price */}
      <div>
        <p className="mb-2 font-medium text-gray-700">PRODUCT PRICE</p>

        <input
          onChange={(e) => setPrice(e.target.value)}
          value={price}
          type="number"
          placeholder="Enter price"
          required
          disabled={isLoading}
          className="px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
      </div>

      {/* Product Sizes */}
      <div>
        <p className="mb-3 font-medium text-gray-700">PRODUCT SIZE</p>

        <div className="flex gap-3 flex-wrap">
          {/* S */}
          <div
            onClick={() => {
              if (isLoading) return;

              setSizes((prev) =>
                prev.includes("S")
                  ? prev.filter((item) => item !== "S")
                  : [...prev, "S"],
              );
            }}
            className={`px-5 py-2 border rounded-lg transition ${
              isLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            } ${
              sizes.includes("S")
                ? "bg-blue-500 text-black"
                : "bg-slate-200 text-gray-800 hover:bg-blue-500 hover:text-black"
            }`}
          >
            <p>S</p>
          </div>

          {/* M */}
          <div
            onClick={() => {
              if (isLoading) return;

              setSizes((prev) =>
                prev.includes("M")
                  ? prev.filter((item) => item !== "M")
                  : [...prev, "M"],
              );
            }}
            className={`px-5 py-2 border rounded-lg transition ${
              isLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            } ${
              sizes.includes("M")
                ? "bg-blue-500 text-black"
                : "bg-slate-200 text-gray-800 hover:bg-blue-500 hover:text-black"
            }`}
          >
            <p>M</p>
          </div>

          {/* L */}
          <div
            onClick={() => {
              if (isLoading) return;

              setSizes((prev) =>
                prev.includes("L")
                  ? prev.filter((item) => item !== "L")
                  : [...prev, "L"],
              );
            }}
            className={`px-5 py-2 border rounded-lg transition ${
              isLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            } ${
              sizes.includes("L")
                ? "bg-blue-500 text-black"
                : "bg-slate-200 text-gray-800 hover:bg-blue-500 hover:text-black"
            }`}
          >
            <p>L</p>
          </div>

          {/* XL */}
          <div
            onClick={() => {
              if (isLoading) return;

              setSizes((prev) =>
                prev.includes("XL")
                  ? prev.filter((item) => item !== "XL")
                  : [...prev, "XL"],
              );
            }}
            className={`px-5 py-2 border rounded-lg transition ${
              isLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            } ${
              sizes.includes("XL")
                ? "bg-blue-500 text-black"
                : "bg-slate-200 text-gray-800 hover:bg-blue-500 hover:text-black"
            }`}
          >
            <p>XL</p>
          </div>

          {/* XXL */}
          <div
            onClick={() => {
              if (isLoading) return;

              setSizes((prev) =>
                prev.includes("XXL")
                  ? prev.filter((item) => item !== "XXL")
                  : [...prev, "XXL"],
              );
            }}
            className={`px-5 py-2 border rounded-lg transition ${
              isLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            } ${
              sizes.includes("XXL")
                ? "bg-blue-500 text-black"
                : "bg-slate-200 text-gray-800 hover:bg-blue-500 hover:text-black"
            }`}
          >
            <p>XXL</p>
          </div>
        </div>
      </div>

      {/* Bestseller */}
      <div className="flex items-center gap-3">
        <input
          onChange={() => setBestseller((prev) => !prev)}
          checked={bestseller}
          type="checkbox"
          id="bestseller"
          disabled={isLoading}
          className="w-5 h-5 accent-blue-500"
        />

        <label
          htmlFor="bestseller"
          className={`text-gray-700 font-medium ${
            isLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
          }`}
        >
          Add to Best-Seller
        </label>
      </div>

      {/* Add Product Button */}
      <button
        type="submit"
        disabled={isLoading}
        className={`px-8 py-3 rounded-xl font-semibold shadow-md flex items-center justify-center gap-2 min-w-[180px] transition duration-300 ${
          isLoading
            ? "bg-blue-400 text-white cursor-not-allowed opacity-80"
            : "bg-blue-500 hover:bg-blue-600 text-white hover:shadow-lg"
        }`}
      >
        {isLoading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Adding Product...
          </>
        ) : (
          "Add Product"
        )}
      </button>
    </form>
  );
};

export default Add;
