"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

const PromotionalSection = () => {
  return (
    <section className="px-4 py-16 sm:px-6 md:px-10 lg:px-16">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#101010]">
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-amber-300/10 blur-3xl" />

        {/* Grid texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "55px 55px",
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative grid min-h-[480px] grid-cols-1 items-center lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left */}
          <div className="relative z-10 px-7 py-14 sm:px-10 md:px-14 lg:px-16 lg:py-16">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">
              <Sparkles size={13} className="text-emerald-300" />
              Forever Exclusive
            </div>

            {/* Heading */}
            <h2 className="max-w-xl text-4xl font-light leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              Style that stays
              <span className="block bg-gradient-to-r from-white via-white/90 to-white/50 bg-clip-text text-transparent">
                forever.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
              Discover timeless pieces curated for every mood, every season, and
              every version of you. Your next favorite look is waiting.
            </p>

            {/* Offer */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.05] px-5 py-3 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                  New season
                </p>

                <p className="mt-1 text-lg font-medium text-white">
                  Up to 30% Off
                </p>
              </div>

              <div className="hidden h-12 w-px bg-white/10 sm:block" />

              <p className="max-w-[180px] text-xs leading-5 text-white/35">
                Selected styles only. While the collection lasts.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-9">
              <button
                type="button"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:bg-emerald-300"
              >
                Explore the Collection
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight size={14} />
                </span>
              </button>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative hidden h-full min-h-[480px] overflow-hidden lg:block">
            {/* Main image */}
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=85&w=1400&auto=format&fit=crop"
              alt="Forever fashion collection"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-black/15 to-black/30" />

            {/* Editorial label */}
            <div className="absolute bottom-8 right-8 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/50">
                The new edit
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                Curated for you
              </p>
            </div>

            {/* Floating sale badge */}
            <div className="absolute right-8 top-8 flex h-24 w-24 rotate-6 items-center justify-center rounded-full border border-white/20 bg-white/10 text-center backdrop-blur-md">
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/60">
                  Save
                </p>

                <p className="text-xl font-semibold text-white">30%</p>
              </div>
            </div>
          </div>

          {/* Mobile image */}
          <div className="relative h-[280px] overflow-hidden lg:hidden">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=85&w=1200&auto=format&fit=crop"
              alt="Forever fashion collection"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-black/10 to-transparent" />

            <div className="absolute bottom-6 left-6 rounded-xl border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-md">
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                The new edit
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                Curated for you
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionalSection;
