import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="relative flex flex-col sm:flex-row w-full min-h-[600px] overflow-hidden bg-neutral-50 border border-gray-600">
      {/* LEFT */}
      <div className="w-full sm:w-1/2 flex flex-col justify-center px-8 sm:px-16 py-16 text-neutral-800 z-10 ">
        {/* Tag */}
        <div className="flex items-center gap-3 mb-5">
          <span className="w-12 h-[2px] bg-neutral-400"></span>
          <p className="text-sm tracking-[0.25em] uppercase text-neutral-500">
            Best Sellers
          </p>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight mb-6">
          Discover <br />
          <span className="text-neutral-900">Latest Collection</span>
        </h1>

        {/* Subtext */}
        <p className="text-neutral-500 max-w-md mb-8 leading-relaxed">
          Curated styles crafted for everyday elegance. Elevate your wardrobe
          with timeless essentials.
        </p>

        {/* CTA */}
        <button className="group flex items-center gap-3 w-fit text-sm font-semibold tracking-widest uppercase">
          Shop Now
          <span className="w-10 h-[1px] bg-black transition-all duration-300 group-hover:w-16"></span>
        </button>
      </div>

      {/* RIGHT */}
      <div className="w-full sm:w-1/2 relative">
        {/* Image */}
        <img
          src={assets.hero_img}
          alt="Hero"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-700 hover:scale-110"
        />

        {/* Overlay gradient */}
      </div>
    </div>
  );
};

export default Hero;
