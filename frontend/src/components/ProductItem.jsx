import React from "react";
import { Link } from "react-router-dom";

const ProductItem = ({ name, image, price, id }) => {
  return (
    <Link
      to={`/product/${id}`}
      className="
        group relative block overflow-hidden rounded-3xl
        bg-white
        border border-neutral-100
        shadow-[0_8px_30px_rgba(0,0,0,0.04)]
        transition-all duration-500 ease-out
        hover:-translate-y-2
        hover:border-neutral-200
        hover:shadow-[0_20px_50px_rgba(0,0,0,0.10)]
      "
    >
      {/* Image Container */}
      <div
        className="
          relative flex h-[280px] items-center justify-center
          overflow-hidden bg-[#f7f7f5]
        "
      >
        {/* Soft background glow */}
        <div
          className="
            absolute -right-16 -top-16
            h-40 w-40 rounded-full
            bg-white/70 blur-3xl
            transition-all duration-700
            group-hover:scale-150
          "
        />

        {/* Bottom gradient */}
        <div
          className="
            pointer-events-none absolute inset-x-0 bottom-0 h-24
            bg-gradient-to-t from-black/[0.04] to-transparent
            opacity-0 transition-opacity duration-500
            group-hover:opacity-100
          "
        />

        {/* Product Image */}
        <img
          src={image?.[0]}
          alt={name}
          loading="lazy"
          className="
            relative z-10
            h-full w-full
            object-contain
            p-5
            transition-transform duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-hover:scale-[1.08]
          "
        />

        {/* Premium shine */}
        <div
          className="
            pointer-events-none absolute inset-0 z-20
            -translate-x-full
            bg-gradient-to-r
            from-transparent
            via-white/25
            to-transparent
            skew-x-[-20deg]
            transition-transform duration-1000
            group-hover:translate-x-full
          "
        />

        {/* View Product */}
        <div
          className="
            absolute bottom-4 left-1/2 z-30
            -translate-x-1/2 translate-y-3
            whitespace-nowrap
            rounded-full
            bg-black px-4 py-2
            text-[11px] font-medium uppercase
            tracking-[0.18em] text-white
            opacity-0
            shadow-lg
            transition-all duration-500
            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          View Product
        </div>
      </div>

      {/* Content */}
      <div className="relative flex flex-col gap-2 px-5 py-5">
        {/* Product name */}
        <p
          className="
            line-clamp-1
            text-[14px]
            font-medium
            tracking-wide
            text-neutral-700
            transition-colors duration-300
            group-hover:text-black
          "
        >
          {name}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between">
          <p
            className="
              text-[18px]
              font-semibold
              tracking-tight
              text-black
            "
          >
            ₹{price}
          </p>

          {/* Arrow */}
          <span
            className="
              flex h-8 w-8 items-center justify-center
              rounded-full
              border border-neutral-200
              text-sm text-neutral-500
              opacity-0
              translate-x-2
              transition-all duration-500
              group-hover:translate-x-0
              group-hover:opacity-100
            "
          >
            →
          </span>
        </div>
      </div>

      {/* Subtle border highlight */}
      <div
        className="
          pointer-events-none absolute inset-0
          rounded-3xl
          ring-1 ring-inset ring-transparent
          transition-all duration-500
          group-hover:ring-black/[0.06]
        "
      />
    </Link>
  );
};

export default ProductItem;
