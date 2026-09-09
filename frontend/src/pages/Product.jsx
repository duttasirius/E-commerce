import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  const { products, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const product = products.find((item) => item._id === productId);

    if (product) {
      setProductData(product);
      setImage(product.image?.[0] || "");
      setSize("");
      setImageLoaded(false);
    } else {
      setProductData(false);
    }
  }, [productId, products]);

  const handleAddToCart = async () => {
    if (!size && productData?.sizes?.length > 0) {
      return;
    }

    try {
      setIsAdding(true);

      await addToCart(productData._id, size);
    } finally {
      setTimeout(() => {
        setIsAdding(false);
      }, 700);
    }
  };

  return productData ? (
    <div className="min-h-screen border-t border-neutral-200 bg-white">
      {/* Main Product Area */}
      <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 xl:gap-20">
          {/* =========================
              PRODUCT GALLERY
          ========================== */}
          <div className="animate-[fadeUp_.7s_ease-out]">
            <div className="flex flex-col-reverse gap-4 md:flex-row">
              {/* Thumbnail Gallery */}
              <div className="flex gap-3 overflow-x-auto pb-2 md:w-[86px] md:flex-col md:overflow-visible md:pb-0">
                {productData.image?.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setImage(item);
                      setImageLoaded(false);
                    }}
                    className={`
                      group relative flex-shrink-0 overflow-hidden rounded-xl
                      border transition-all duration-300
                      ${
                        image === item
                          ? "border-black ring-1 ring-black"
                          : "border-neutral-200 hover:border-neutral-400"
                      }
                    `}
                  >
                    <img
                      src={item}
                      alt={`${productData.name} ${index + 1}`}
                      className="
                        h-20 w-20 object-cover
                        transition-transform duration-500
                        group-hover:scale-105
                        md:h-[84px] md:w-[84px]
                      "
                    />

                    {image === item && (
                      <span
                        className="
                          absolute bottom-0 left-0 right-0
                          h-0.5 bg-black
                          animate-[expandWidth_.35s_ease-out]
                        "
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div
                className="
                  group relative
                  flex min-h-[520px] flex-1
                  items-center justify-center
                  overflow-hidden rounded-[28px]
                  bg-[#f6f6f4]
                "
              >
                {/* Background glow */}
                <div
                  className="
                    pointer-events-none absolute
                    -right-20 -top-20
                    h-64 w-64 rounded-full
                    bg-white/80 blur-3xl
                    transition-transform duration-1000
                    group-hover:scale-125
                  "
                />

                <img
                  src={image}
                  alt={productData.name}
                  onLoad={() => setImageLoaded(true)}
                  className={`
                    relative z-10
                    max-h-[650px] w-full
                    object-contain p-6 sm:p-10
                    transition-all duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    group-hover:scale-[1.035]
                    ${
                      imageLoaded
                        ? "scale-100 opacity-100"
                        : "scale-[0.96] opacity-0"
                    }
                  `}
                />

                {/* Shine */}
                <div
                  className="
                    pointer-events-none absolute inset-0 z-20
                    -translate-x-[130%]
                    skew-x-[-18deg]
                    bg-gradient-to-r
                    from-transparent
                    via-white/20
                    to-transparent
                    transition-transform duration-[1200ms]
                    group-hover:translate-x-[130%]
                  "
                />

                {/* Image counter */}
                <div
                  className="
                    absolute bottom-5 right-5 z-30
                    rounded-full
                    border border-white/60
                    bg-white/75 px-4 py-2
                    text-xs font-medium
                    tracking-wide text-neutral-700
                    backdrop-blur-md
                  "
                >
                  {productData.image?.indexOf(image) + 1}/
                  {productData.image?.length}
                </div>
              </div>
            </div>
          </div>

          {/* =========================
              PRODUCT INFORMATION
          ========================== */}
          <div
            className="
              flex flex-col justify-center
              animate-[fadeUp_.8s_.12s_ease-out_both]
            "
          >
            {/* Small Label */}
            <div className="mb-4">
              <span
                className="
                  text-[11px]
                  font-semibold
                  uppercase
                  tracking-[0.25em]
                  text-neutral-400
                "
              >
                Premium Collection
              </span>
            </div>

            {/* Product Name */}
            <h1
              className="
                max-w-2xl
                text-3xl font-medium
                leading-[1.15]
                tracking-[-0.03em]
                text-neutral-950
                sm:text-4xl
                xl:text-5xl
              "
            >
              {productData.name}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((item) => (
                  <img
                    key={item}
                    src={assets.star_icon}
                    alt=""
                    className="h-4 w-4"
                  />
                ))}

                <img src={assets.star_dull_icon} alt="" className="h-4 w-4" />
              </div>

              <span className="h-4 w-px bg-neutral-300" />

              <span className="text-sm text-neutral-500">
                4.8 · 145 reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-7">
              <div className="flex items-end gap-3">
                <p className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
                  ₹{productData.price}
                </p>

                <span className="pb-1 text-sm text-neutral-400">
                  Inclusive of all taxes
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="my-8 h-px w-full bg-neutral-200" />

            {/* Description */}
            <p
              className="
                max-w-xl
                text-[15px]
                leading-7
                text-neutral-500
              "
            >
              {productData.description}
            </p>

            {/* Size Selector */}
            {productData.sizes?.length > 0 && (
              <div className="mt-9">
                <div className="flex items-center justify-between">
                  <p
                    className="
                      text-xs font-semibold
                      uppercase tracking-[0.18em]
                      text-neutral-800
                    "
                  >
                    Select Size
                  </p>

                  <button
                    type="button"
                    className="
                      text-xs
                      text-neutral-400
                      underline
                      underline-offset-4
                      transition-colors
                      hover:text-black
                    "
                  >
                    Size Guide
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {productData.sizes.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setSize(item)}
                      className={`
                        relative
                        min-w-[62px]
                        rounded-xl
                        border px-5 py-3
                        text-sm font-medium
                        transition-all duration-300
                        ${
                          item === size
                            ? "border-black bg-black text-white shadow-lg shadow-black/10"
                            : "border-neutral-200 bg-white text-neutral-700 hover:-translate-y-0.5 hover:border-black"
                        }
                      `}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add To Cart */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding || (!size && productData.sizes?.length > 0)}
              className="
                group relative mt-9
                flex w-full
                items-center justify-center
                overflow-hidden
                rounded-xl
                bg-black px-8 py-4
                text-sm font-semibold
                uppercase tracking-[0.16em]
                text-white
                shadow-xl shadow-black/10
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-neutral-800
                hover:shadow-2xl
                active:translate-y-0
                disabled:cursor-not-allowed
                disabled:bg-neutral-300
                disabled:shadow-none
              "
            >
              {/* Button shimmer */}
              <span
                className="
                  pointer-events-none absolute inset-0
                  -translate-x-full
                  bg-gradient-to-r
                  from-transparent
                  via-white/15
                  to-transparent
                  transition-transform
                  duration-700
                  group-hover:translate-x-full
                "
              />

              <span className="relative z-10 flex items-center gap-3">
                {isAdding ? (
                  <>
                    <span
                      className="
                        h-4 w-4 animate-spin
                        rounded-full
                        border-2
                        border-white/30
                        border-t-white
                      "
                    />
                    Adding...
                  </>
                ) : (
                  "Add To Cart"
                )}
              </span>
            </button>

            {/* Trust Features */}
            <div
              className="
                mt-8
                grid
                grid-cols-1
                divide-y
                divide-neutral-200
                border-y border-neutral-200
                sm:grid-cols-3
                sm:divide-x
                sm:divide-y-0
              "
            >
              <div className="px-0 py-5 sm:px-5 sm:first:pl-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-800">
                  Authentic
                </p>
                <p className="mt-1 text-xs leading-5 text-neutral-400">
                  100% original product
                </p>
              </div>

              <div className="px-0 py-5 sm:px-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-800">
                  Secure
                </p>
                <p className="mt-1 text-xs leading-5 text-neutral-400">
                  Cash on delivery available
                </p>
              </div>

              <div className="px-0 py-5 sm:px-5 sm:pr-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-800">
                  Easy Returns
                </p>
                <p className="mt-1 text-xs leading-5 text-neutral-400">
                  7 day return & exchange
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            DESCRIPTION / REVIEWS
        ========================== */}
        <div
          className="
            mt-20
            animate-[fadeUp_.8s_.2s_ease-out_both]
            lg:mt-28
          "
        >
          {/* Tabs */}
          <div className="flex border-b border-neutral-200">
            <button
              className="
                relative
                border-b-2 border-black
                px-1 pb-4
                text-sm font-semibold
                text-black
              "
            >
              Description
            </button>

            <button
              className="
                ml-8
                border-b-2 border-transparent
                px-1 pb-4
                text-sm
                text-neutral-400
                transition-colors
                hover:text-black
              "
            >
              Reviews (145)
            </button>
          </div>

          {/* Description Content */}
          <div
            className="
              grid
              grid-cols-1
              gap-8
              py-8
              text-[15px]
              leading-7
              text-neutral-500
              md:grid-cols-2
            "
          >
            <p>
              Premium-quality product designed for comfort, durability, and
              everyday style. Crafted with attention to detail using
              high-quality materials, it offers a refined balance between
              functionality and modern design.
            </p>

            <p>
              Upgrade your collection with this stylish and versatile product.
              Designed for long-lasting comfort and performance, it combines
              premium build quality with practical everyday functionality.
            </p>
          </div>
        </div>

        {/* =========================
            RELATED PRODUCTS
        ========================== */}
        <div className="mt-8 lg:mt-16">
          <RelatedProducts
            category={productData.category}
            subCategory={productData.subCategory}
          />
        </div>
      </div>

      {/* Page Animation Styles */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(22px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes expandWidth {
            from {
              transform: scaleX(0);
              transform-origin: left;
            }

            to {
              transform: scaleX(1);
              transform-origin: left;
            }
          }
        `}
      </style>
    </div>
  ) : (
    <div className="flex min-h-[60vh] items-center justify-center bg-white px-6">
      <div className="text-center">
        <div
          className="
            mx-auto mb-6
            flex h-16 w-16
            items-center justify-center
            rounded-full bg-neutral-100
          "
        >
          <span className="text-xl text-neutral-400">×</span>
        </div>

        <p
          className="
            text-xs font-semibold
            uppercase tracking-[0.2em]
            text-neutral-400
          "
        >
          Product Not Found
        </p>

        <p className="mt-2 text-sm text-neutral-400">
          The product you're looking for is unavailable.
        </p>
      </div>
    </div>
  );
};

export default Product;
