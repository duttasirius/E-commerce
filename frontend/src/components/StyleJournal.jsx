"use client";

import React from "react";
import { ArrowUpRight, Clock3, BookOpen, Sparkles } from "lucide-react";

const articles = [
  {
    id: 1,
    category: "STYLE GUIDE",
    title: "How to Style Neutrals Without Looking Basic",
    description:
      "A simple guide to building effortless outfits with timeless neutral tones, textures, and silhouettes.",
    date: "Sep 08, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=90&w=1400&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "EVERYDAY STYLE",
    title: "5 Looks That Take You From Day to Night",
    description:
      "From casual mornings to evening plans, discover versatile pieces that work harder for your wardrobe.",
    date: "Sep 05, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=90&w=1400&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "WINTER EDIT",
    title: "Building a Winter Wardrobe That Lasts",
    description:
      "The essential layers, textures, and outerwear pieces worth investing in for colder days.",
    date: "Aug 29, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=90&w=1400&auto=format&fit=crop",
  },
];

const StyleJournal = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-28 lg:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-[-180px] top-[15%] h-[380px] w-[380px] rounded-full bg-emerald-100/30 blur-3xl" />

      <div className="pointer-events-none absolute right-[-160px] bottom-[5%] h-[360px] w-[360px] rounded-full bg-amber-100/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              <Sparkles size={13} className="text-emerald-600" />
              The Forever Journal
            </div>

            <h2 className="mt-6 text-4xl font-medium tracking-[-0.045em] text-slate-900 sm:text-5xl lg:text-6xl">
              Ideas to inspire
              <span className="block font-light italic text-slate-400">
                your everyday style.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Fashion notes, styling ideas, seasonal edits, and inspiration
              designed to help you make every Forever piece your own.
            </p>
          </div>

          {/* View all */}
          <button
            type="button"
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-slate-900"
          >
            View all articles
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white">
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </button>
        </div>

        {/* Featured Article */}
        <div className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200 bg-[#f7f7f4]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Image */}
            <div className="group relative min-h-[360px] overflow-hidden sm:min-h-[450px] lg:min-h-[560px]">
              <img
                src={articles[0].image}
                alt={articles[0].title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md">
                Featured Story
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-14">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
                  {articles[0].category}
                </p>

                <h3 className="mt-5 max-w-xl text-3xl font-medium tracking-[-0.04em] text-slate-900 sm:text-4xl">
                  {articles[0].title}
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
                  {articles[0].description}
                </p>
              </div>

              <div className="mt-10">
                <div className="mb-7 flex flex-wrap items-center gap-5 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <Clock3 size={14} />
                    {articles[0].readTime}
                  </span>

                  <span className="h-1 w-1 rounded-full bg-slate-300" />

                  <span>{articles[0].date}</span>
                </div>

                <button
                  type="button"
                  className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-emerald-600"
                >
                  Read Story
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Article Cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => {
            if (index === 0) return null;

            return (
              <article
                key={article.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
              >
                {/* Image */}
                <div className="relative h-[270px] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.17em] text-white backdrop-blur-md">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    <span>{article.date}</span>

                    <span className="h-1 w-1 rounded-full bg-slate-300" />

                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-medium tracking-tight text-slate-900">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {article.description}
                  </p>

                  <button
                    type="button"
                    className="group/btn mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-slate-900"
                  >
                    Read article
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Quote */}
        <div className="mt-16 flex flex-col items-center justify-center border-t border-slate-200 pt-12 text-center">
          <BookOpen size={20} strokeWidth={1.5} className="text-emerald-600" />

          <p className="mt-4 max-w-2xl text-lg font-light italic leading-8 text-slate-500 sm:text-xl">
            "Style isn't about following every trend. It's about finding what
            feels like you."
          </p>

          <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
            The Forever Journal
          </p>
        </div>
      </div>
    </section>
  );
};

export default StyleJournal;
