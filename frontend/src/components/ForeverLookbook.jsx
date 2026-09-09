"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

const looks = [
  {
    id: 1,
    season: "AUTUMN / WINTER 2026",
    title: "Quiet Confidence",
    description:
      "Soft layers, refined textures, and effortless silhouettes for cooler days.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=90&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    season: "EVERYDAY 2026",
    title: "Less, But Better",
    description:
      "Clean essentials designed to move naturally with your everyday life.",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=90&w=1600&auto=format&fit=crop",
  },
  {
    id: 3,
    season: "WEEKEND EDIT",
    title: "Made For Somewhere",
    description:
      "Relaxed fits and effortless layers for wherever the weekend takes you.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=90&w=1600&auto=format&fit=crop",
  },
];

const ForeverLookbook = () => {
  const [active, setActive] = useState(0);

  const current = looks[active];

  const nextLook = () => {
    setActive((prev) => (prev + 1) % looks.length);
  };

  const previousLook = () => {
    setActive((prev) => (prev - 1 + looks.length) % looks.length);
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              <Sparkles size={13} className="text-emerald-600" />
              Forever Lookbook
            </div>

            <h2 className="mt-6 text-4xl font-medium tracking-[-0.045em] text-slate-900 sm:text-5xl lg:text-6xl">
              Wear the moment.
            </h2>
          </div>

          {/* Controls */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={previousLook}
              aria-label="Previous look"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all duration-300 hover:bg-slate-900 hover:text-white"
            >
              <ArrowLeft size={17} />
            </button>

            <button
              type="button"
              onClick={nextLook}
              aria-label="Next look"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all duration-300 hover:bg-slate-900 hover:text-white"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Lookbook */}
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-900">
          <div className="relative min-h-[620px] sm:min-h-[680px] lg:min-h-[730px]">
            {/* Image */}
            <img
              key={current.image}
              src={current.image}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/15 to-black/20" />

            {/* Content */}
            <div className="absolute inset-0 flex items-end">
              <div className="w-full p-7 sm:p-10 lg:p-14">
                <div className="max-w-xl text-white">
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/55">
                    {current.season}
                  </p>

                  <h3 className="mt-4 text-4xl font-light tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                    {current.title}
                  </h3>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                    {current.description}
                  </p>

                  <button className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:bg-emerald-300">
                    Explore this look
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Counter */}
            <div className="absolute right-7 top-7 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs text-white/70 backdrop-blur-md sm:right-10 sm:top-10">
              <span className="text-white">
                {String(active + 1).padStart(2, "0")}
              </span>

              <span className="mx-2 text-white/30">/</span>

              {String(looks.length).padStart(2, "0")}
            </div>

            {/* Mobile controls */}
            <div className="absolute bottom-7 right-7 flex gap-2 sm:hidden">
              <button
                type="button"
                onClick={previousLook}
                aria-label="Previous look"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                type="button"
                onClick={nextLook}
                aria-label="Next look"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Look selectors */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {looks.map((look, index) => (
            <button
              key={look.id}
              type="button"
              onClick={() => setActive(index)}
              className={`group overflow-hidden rounded-xl border text-left transition-all duration-300 ${
                index === active
                  ? "border-slate-900"
                  : "border-slate-200 hover:border-slate-400"
              }`}
            >
              <div className="relative h-24 overflow-hidden sm:h-32">
                <img
                  src={look.image}
                  alt={look.title}
                  className={`h-full w-full object-cover transition duration-500 ${
                    index === active ? "scale-105" : "group-hover:scale-105"
                  }`}
                />

                <div
                  className={`absolute inset-0 transition ${
                    index === active ? "bg-black/10" : "bg-black/30"
                  }`}
                />
              </div>

              <div className="bg-white p-3 sm:p-4">
                <p className="text-[9px] uppercase tracking-[0.16em] text-slate-400">
                  Look {String(index + 1).padStart(2, "0")}
                </p>

                <p className="mt-1 text-xs font-medium text-slate-900 sm:text-sm">
                  {look.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForeverLookbook;
