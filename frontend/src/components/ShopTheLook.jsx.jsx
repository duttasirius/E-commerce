"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, ShoppingBag, Sparkles } from "lucide-react";

const ShopTheLook = () => {
  const products = [
    {
      name: "Classic Formal Shirt",
      category: "Men • Topwear",
      price: "₹999",
      image:
        "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?q=90&w=600&auto=format&fit=crop",
    },
    {
      name: "Slim Fit Jeans",
      category: "Men • Bottomwear",
      price: "₹1,299",
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?q=90&w=600&auto=format&fit=crop",
    },
    {
      name: "Minimal Sneakers",
      category: "Accessories",
      price: "₹1,799",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=90&w=600&auto=format&fit=crop",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f7f6f2] py-24 md:py-28 lg:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute left-[-150px] top-20 h-[350px] w-[350px] rounded-full bg-emerald-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              <Sparkles size={13} className="text-emerald-600" />
              Curated Look
            </div>

            <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl">
              One look.
              <span className="block font-light italic text-slate-400">
                Everything you need.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              We put together complete looks so you can discover pieces that
              naturally belong together.
            </p>
          </div>

          <button className="group flex items-center gap-2 self-start text-sm font-medium text-slate-900 md:self-auto">
            Explore all looks
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white">
              <ArrowUpRight size={15} />
            </span>
          </button>
        </div>

        {/* Main Look */}
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_70px_rgba(15,23,42,0.07)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Editorial image */}
            <div className="group relative min-h-[520px] overflow-hidden md:min-h-[650px]">
              <img
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?q=90&w=1400&auto=format&fit=crop"
                alt="Forever complete look"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

              <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                Look 01
              </div>

              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/60">
                  The everyday edit
                </p>

                <h3 className="mt-2 text-3xl font-light">
                  Effortless by design.
                </h3>
              </div>
            </div>

            {/* Products */}
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:p-12">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
                  Shop this look
                </p>

                <h3 className="mt-3 text-2xl font-medium tracking-tight text-slate-900">
                  The Forever Essential
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Three carefully selected pieces. One effortless everyday
                  outfit.
                </p>

                <div className="mt-8 divide-y divide-slate-100">
                  {products.map((product) => (
                    <div
                      key={product.name}
                      className="group flex items-center gap-4 py-5 first:pt-0"
                    >
                      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs uppercase tracking-[0.12em] text-slate-400">
                          {product.category}
                        </p>

                        <h4 className="mt-1 text-sm font-medium text-slate-900">
                          {product.name}
                        </h4>

                        <p className="mt-1 text-sm text-slate-500">
                          {product.price}
                        </p>
                      </div>

                      <button
                        aria-label={`View ${product.name}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:bg-slate-900 hover:text-white"
                      >
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-8 border-t border-slate-100 pt-7">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-slate-400">
                      Complete look
                    </p>

                    <p className="mt-1 text-2xl font-semibold text-slate-900">
                      ₹4,097
                    </p>
                  </div>

                  <button className="group flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-emerald-600">
                    <ShoppingBag size={15} />
                    Shop the look
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mini looks */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            ["Weekend Ease", "Relaxed pieces for slow days."],
            ["City Layers", "Smart layers for moving days."],
            ["Evening Edit", "Polished looks after sunset."],
          ].map(([title, description]) => (
            <div
              key={title}
              className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-medium text-slate-900">{title}</p>

                  <p className="mt-1 text-xs text-slate-400">{description}</p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-slate-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopTheLook;
