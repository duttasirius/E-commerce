import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products, search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);

  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  const toggleCategory = (e) => {
    // e.target.value means:
    // the value of the clicked checkbox
    // example: "Men" or "Women"

    // category.includes(...)
    // checks whether that category already exists in state

    if (category.includes(e.target.value)) {
      // IF category already exists:
      // remove it from the array

      setCategory((prev) =>
        // filter creates a new array
        // keeping everything EXCEPT the clicked value

        prev.filter((item) => item !== e.target.value),
      );
    } else {
      // IF category does NOT exist:
      // add it into the array

      setCategory((prev) => [
        // copy previous categories
        ...prev,

        // add newly selected category
        e.target.value,
      ]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      // remove selected item
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      // add selected item
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    // products.slice()
    // creates a COPY of the original products array
    // so original products state does not get modified

    let productCopy = products.slice();

    // category.length > 0
    // checks whether user selected any category
    // example:
    // ["Men", "Women"]

    // ******************************* SEARCH FEATURE HERE -*******************
    if (search && showSearch) {
      // Filter the product array
      productCopy = productCopy.filter(
        // Check each product one by one
        (item) =>
          // Convert product name to lowercase
          item.name
            .toLowerCase()

            // Check if product name includes search text
            .includes(
              // Convert search text to lowercase
              search.toLowerCase(),
            ),
      );
    }

    if (category.length > 0) {
      // filter() loops through every product

      productCopy = productCopy.filter((item) =>
        // category.includes(item.category)
        // checks if product category exists
        // inside selected category array

        // example:
        // item.category = "Men"

        // category = ["Men", "Women"]

        // result => true

        category.includes(item.category),
      );
    }

    // checks whether user selected any subcategory
    // example:
    // ["Topwear", "Winterwear"]

    if (subCategory.length > 0) {
      // again filter products

      productCopy = productCopy.filter((item) =>
        // checks whether product subCategory
        // matches selected subcategories

        // example:
        // item.subCategory = "Topwear"

        // subCategory = ["Topwear"]

        // result => true

        subCategory.includes(item.subCategory),
      );
    }

    // finally update filtered products state
    // so UI re-renders with filtered items

    setFilterProducts(productCopy);
  };

  const sortProduct = () => {
    // create copy of filtered products array
    let fCopy = filterProducts.slice();

    switch (sortType) {
      case "low-high":
        // sort price ascending
        setFilterProducts(fCopy.sort((a, b) => a.price - b.price));

        break;

      case "high-low":
        // sort price descending
        setFilterProducts(fCopy.sort((a, b) => b.price - a.price));

        break;

      default:
        // reset normal filtered products
        applyFilter();

        break;
    }
  };

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  useEffect(() => {
    applyFilter();
  }, [products, category, subCategory, search, showSearch]);

  return (
    <div className="flex flex-col sm:flex-row gap-10 pt-10 border-t">
      {/* FILTER OPTION */}
      <div className="min-w-64">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2 font-semibold"
        >
          FILTERS
          <img
            src={assets.dropdown_icon}
            className={`h-3 transition-transform duration-300 sm:hidden ${
              showFilter ? "rotate-90" : ""
            }`}
            alt=""
          />
        </p>

        {/* CATEGORY FILTER */}
        <div
          className={`border border-gray-200 rounded-lg pl-5 py-5 mt-6 bg-white shadow-sm ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-4 text-sm font-semibold text-gray-800">CATEGORIES</p>

          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                onChange={toggleCategory}
                type="checkbox"
                value={"Men"}
                className="w-4 h-4"
              />
              Men
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                onChange={toggleCategory}
                type="checkbox"
                value={"Women"}
                className="w-4 h-4"
              />
              Women
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                onChange={toggleCategory}
                type="checkbox"
                value={"Kids"}
                className="w-4 h-4"
              />
              Kids
            </label>
          </div>
        </div>

        {/* SUB CATEGORY FILTER */}
        <div
          className={`border border-gray-200 rounded-lg pl-5 py-5 mt-5 bg-white shadow-sm ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-4 text-sm font-semibold text-gray-800">TYPE</p>

          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                onChange={toggleSubCategory}
                type="checkbox"
                value={"Topwear"}
                className="w-4 h-4"
              />
              Topwear
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                onChange={toggleSubCategory}
                t
                type="checkbox"
                value={"Winterwear"}
                className="w-4 h-4"
              />
              Winterwear
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                onChange={toggleSubCategory}
                type="checkbox"
                value={"Bottomwear"}
                className="w-4 h-4"
              />
              Bottomwear
            </label>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1">
        {/* TOP BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <Title text1={"all"} text2={"collection"} />

          <select
            onChange={(e) => setSortType(e.target.value)}
            className="border border-gray-300 text-sm px-4 py-2 rounded-md outline-none bg-white"
          >
            <option value="relavent">Sort By: Relevant</option>
            <option value="low-high">Sort By: Low to High</option>
            <option value="high-low">Sort By: High to Low</option>
          </select>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-8">
          {filterProducts.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
