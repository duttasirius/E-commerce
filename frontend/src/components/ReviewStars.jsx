import React from "react";
import { BadgeCheck, Heart, Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Verified Customer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    review:
      "The quality is even better than I expected. Everything feels premium and the fit is absolutely perfect.",
    rating: 5,
  },
  {
    id: 2,
    name: "Ananya Mehta",
    role: "Verified Customer",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop",
    review:
      "I ordered two outfits and both looked exactly like the pictures. The packaging was beautiful too.",
    rating: 5,
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "Verified Customer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    review:
      "Forever has become my go-to store. Great styles, comfortable fabrics, and delivery was much faster than expected.",
    rating: 5,
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    role: "Verified Customer",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=200&auto=format&fit=crop",
    review:
      "The customer service was excellent. They helped me choose the right size and everything arrived perfectly.",
    rating: 5,
  },
  {
    id: 5,
    name: "Arjun Malhotra",
    role: "Verified Customer",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
    review:
      "The jeans fit beautifully and feel incredibly comfortable. Definitely ordering more from Forever.",
    rating: 5,
  },
  {
    id: 6,
    name: "Vikram Singh",
    role: "Verified Customer",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop",
    review:
      "From browsing to delivery, the entire experience felt smooth, simple, and premium. Love the collection!",
    rating: 5,
  },
];

const ReviewStars = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={15}
          strokeWidth={1.5}
          className={
            index < rating ? "fill-amber-400 text-amber-400" : "text-slate-300"
          }
        />
      ))}
    </div>
  );
};

const CustomerReviews = () => {
  return (
    <section className="relative overflow-hidden bg-[#fafaf8] py-20 md:py-24 lg:py-28">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-emerald-100/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">
            <Heart size={13} className="fill-current" />
            Customer Stories
          </div>

          <h2 className="mt-5 text-3xl font-medium tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Loved by the people
            <span className="block bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">
              who wear Forever.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
            Real experiences from customers who chose Forever for timeless
            style, quality fabrics, and a shopping experience they can trust.
          </p>
        </div>

        {/* Reviews */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((item) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
            >
              {/* Top */}
              <div className="flex items-center justify-between">
                <ReviewStars rating={item.rating} />

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <BadgeCheck size={17} strokeWidth={1.7} />
                </div>
              </div>

              {/* Review */}
              <p className="mt-6 min-h-[112px] text-[15px] leading-7 text-slate-600">
                “{item.review}”
              </p>

              {/* Customer */}
              <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-white"
                />

                <div>
                  <h3 className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
                    {item.name}

                    <BadgeCheck
                      size={14}
                      className="text-emerald-500"
                      strokeWidth={2}
                    />
                  </h3>

                  <p className="mt-0.5 text-xs text-slate-400">{item.role}</p>
                </div>
              </div>

              {/* Hover Line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-emerald-500 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Bottom Trust Stats */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-3">
          <div className="border-b border-slate-200 px-6 py-6 text-center sm:border-b-0 sm:border-r">
            <div className="flex items-center justify-center gap-2">
              <Star size={18} className="fill-amber-400 text-amber-400" />

              <span className="text-2xl font-semibold text-slate-900">
                4.9/5
              </span>
            </div>

            <p className="mt-1 text-xs uppercase tracking-[0.15em] text-slate-400">
              Average Rating
            </p>
          </div>

          <div className="border-b border-slate-200 px-6 py-6 text-center sm:border-b-0 sm:border-r">
            <p className="text-2xl font-semibold text-slate-900">10K+</p>

            <p className="mt-1 text-xs uppercase tracking-[0.15em] text-slate-400">
              Happy Customers
            </p>
          </div>

          <div className="px-6 py-6 text-center">
            <p className="text-2xl font-semibold text-slate-900">98%</p>

            <p className="mt-1 text-xs uppercase tracking-[0.15em] text-slate-400">
              Recommend Forever
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
