"use client";

import React from "react";
import {
  ShieldCheck,
  Sparkles,
  Truck,
  RefreshCcw,
  Headphones,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: Sparkles,
    number: "01",
    title: "Curated Quality",
    description:
      "Every piece is thoughtfully selected for premium quality, lasting comfort, and timeless appeal.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Shop With Confidence",
    description:
      "Secure payments, trusted service, and a seamless shopping experience from checkout to delivery.",
  },
  {
    icon: Truck,
    number: "03",
    title: "Fast & Reliable Delivery",
    description:
      "We make sure your favorite pieces reach your doorstep quickly, safely, and in perfect condition.",
  },
  {
    icon: RefreshCcw,
    number: "04",
    title: "Easy Returns",
    description:
      "Changed your mind? Our straightforward return experience keeps shopping completely stress-free.",
  },
  {
    icon: Headphones,
    number: "05",
    title: "Real Human Support",
    description:
      "Need help? Our support team is always here to make your shopping experience smoother.",
  },
  {
    icon: Heart,
    number: "06",
    title: "Made For Every Story",
    description:
      "From everyday essentials to statement pieces, Forever is designed to fit every mood and moment.",
  },
];

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "98%", label: "Positive Reviews" },
  { value: "24/7", label: "Customer Support" },
];

export default function WhyChooseForever() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8faf9] to-white py-24 text-slate-900 sm:py-28 lg:py-32">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[5%] h-[420px] w-[420px] rounded-full bg-emerald-100/40 blur-3xl" />

        <div className="absolute right-[-10%] top-[30%] h-[500px] w-[500px] rounded-full bg-emerald-50/70 blur-3xl" />

        <div className="absolute bottom-[-15%] left-[25%] h-[400px] w-[400px] rounded-full bg-slate-100/70 blur-3xl" />

        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.035]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(15,23,42,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.35) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-500 shadow-sm backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Why choose Forever
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-light tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl"
          >
            More than shopping.
            <span className="mt-2 block bg-gradient-to-r from-slate-900 via-slate-700 to-emerald-600 bg-clip-text text-transparent">
              It&apos;s your forever style.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base"
          >
            Thoughtfully curated fashion, dependable service, and a shopping
            experience designed around you. Because what you wear should feel
            just as good as where you shop.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mx-auto mt-14 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 shadow-sm backdrop-blur-md sm:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-5 py-7 text-center ${
                index !== stats.length - 1
                  ? "border-b border-slate-200/80 sm:border-b-0 sm:border-r"
                  : ""
              }`}
            >
              <p className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                {stat.value}
              </p>

              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Reasons */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-200/80 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group relative bg-white/90 p-7 transition-all duration-500 hover:bg-white sm:p-8 lg:p-9"
              >
                {/* Number + Icon */}
                <div className="mb-10 flex items-start justify-between">
                  <span className="text-xs font-medium tracking-[0.18em] text-slate-300">
                    {reason.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 transition-all duration-500 group-hover:border-emerald-200 group-hover:bg-emerald-50">
                    <Icon
                      size={19}
                      strokeWidth={1.5}
                      className="text-slate-500 transition-colors duration-500 group-hover:text-emerald-600"
                    />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-slate-900">
                    {reason.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {reason.description}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="mt-8 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-300 transition-all duration-500 group-hover:gap-3 group-hover:text-emerald-600">
                  <span>Discover more</span>

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-emerald-400 to-transparent transition-all duration-700 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-16 max-w-4xl text-center"
        >
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200/80 bg-white/75 px-6 py-8 shadow-sm backdrop-blur-md sm:flex-row sm:px-8">
            <div className="text-left">
              <p className="text-lg font-medium text-slate-900">
                Your style. Your story. Forever.
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Discover pieces made for the moments that matter.
              </p>
            </div>

            <button className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-emerald-500">
              Explore Collection
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
