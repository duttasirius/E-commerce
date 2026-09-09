import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const BestSeller = () => {
  const { products } = useContext(ShopContext);

  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller);
    setBestSeller(bestProduct.slice(0, 5));
  }, [products]);

  return (
    <div className="my-10">
      <div className="text-center text-4xl py-8">
        <Title text1={"best"} text2={"seller"} />
        <p className="mt-4 w-3/4 m-auto text-center text-sm sm:text-base text-neutral-500 ">
          Bestseller alert! This customer-favorite product combines premium
          quality, sleek design, and unbeatable value. Loved for its reliability
          and performance, it’s a must-have upgrade for your daily needs. Grab
          yours now and experience why everyone is choosing this top-rated
          essential today.
        </p>
      </div>

      {/* BEST SELLER PART */}

      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8">
        {bestSeller.map((item, index) => (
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
  );
};

export default BestSeller;
