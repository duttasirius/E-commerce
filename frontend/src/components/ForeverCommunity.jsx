"use client";

import React from "react";
import { ArrowUpRight, Heart, Sparkles, Users, Camera } from "lucide-react";

const ForeverCommunity = () => {
  const stats = [
    {
      icon: Users,
      number: "50K+",
      label: "Forever Members",
    },
    {
      icon: Camera,
      number: "120K+",
      label: "Looks Shared",
    },
    {
      icon: Heart,
      number: "4.9/5",
      label: "Customer Love",
    },
    {
      icon: Sparkles,
      number: "365",
      label: "Days of Style",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0c0c0c] py-24 text-white md:py-28 lg:py-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-[-10%] top-[-10%] h-[450px] w-[450px] rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-amber-300/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60">
            <Users size={13} className="text-emerald-300" />
            The Forever Community
          </div>

          <h2 className="mt-6 text-4xl font-light tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            Style looks better
            <span className="block text-white/45 italic">together.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">
            Thousands of people are making Forever their own — one outfit, one
            story, and one moment at a time.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`group p-7 sm:p-8 ${
                  index !== stats.length - 1
                    ? "border-b border-white/10 lg:border-b-0 lg:border-r"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:border-emerald-300/30 group-hover:bg-emerald-300/10">
                    <Icon
                      size={17}
                      strokeWidth={1.5}
                      className="text-white/60 transition-colors group-hover:text-emerald-300"
                    />
                  </div>

                  <ArrowUpRight
                    size={15}
                    className="text-white/20 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-10 text-3xl font-medium tracking-tight">
                  {stat.number}
                </p>

                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/35">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Community Showcase */}
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Story */}
          <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=90&w=1000&auto=format&fit=crop"
              alt="Forever community member"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/20" />

            <div className="absolute bottom-7 left-7 right-7">
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                Community story
              </span>

              <h3 className="mt-2 text-2xl font-light">
                “Forever fits into every version of me.”
              </h3>

              <div className="mt-4 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur" />

                <p className="text-xs text-white/60">@meera.looks</p>
              </div>
            </div>
          </div>

          {/* Community message */}
          <div className="flex min-h-[430px] flex-col justify-between rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-10 lg:p-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-emerald-300/70">
                You are part of it
              </p>

              <h3 className="mt-5 max-w-lg text-3xl font-light tracking-tight sm:text-4xl">
                Every outfit adds another chapter to the Forever story.
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/40">
                Share your favorite Forever pieces, discover how our community
                styles them, and find inspiration from people who wear fashion
                their own way.
              </p>
            </div>

            <button className="group mt-10 flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-emerald-300">
              Join the community
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForeverCommunity;
