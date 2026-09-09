import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  return (
    <section className="my-16 px-4 sm:px-8 lg:px-16">
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Title text1={"Latest"} text2={"Collection"} />

        <p className="mt-4 text-sm sm:text-base text-neutral-500 leading-relaxed">
          Discover our latest collection—modern essentials, timeless styles and
          standout pieces crafted for everyday wear. Elevate your wardrobe with
          effortless style.
        </p>
      </div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8">
        {latestProducts.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
};

export default LatestCollection;
