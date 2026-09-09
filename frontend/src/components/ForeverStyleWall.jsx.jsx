"use client";

import React from "react";
import {
  Heart,
  MessageCircle,
  ArrowUpRight,
  Camera,
  Sparkles,
} from "lucide-react";

const posts = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=90&w=1200&auto=format&fit=crop",
    platform: "Instagram",
    username: "@ananya.style",
    caption: "Weekend look in my new Forever fit 🤍",
    likes: "2.4K",
    comments: "84",
    size: "tall",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=90&w=1000&auto=format&fit=crop",
    platform: "Instagram",
    username: "@riya.edit",
    caption: "Keeping it simple, keeping it Forever.",
    likes: "1.8K",
    comments: "61",
    size: "normal",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=90&w=1000&auto=format&fit=crop",
    platform: "TikTok",
    username: "@stylebyisha",
    caption: "POV: you finally found the perfect everyday outfit ✨",
    likes: "4.7K",
    comments: "129",
    size: "wide",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1506629905607-d9e2f6f6f3d3?q=90&w=1000&auto=format&fit=crop",
    platform: "Instagram",
    username: "@meera.looks",
    caption: "Soft tones + effortless layers.",
    likes: "3.1K",
    comments: "96",
    size: "normal",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=90&w=1000&auto=format&fit=crop",
    platform: "Pinterest",
    username: "@theeverydayedit",
    caption: "A Forever kind of wardrobe.",
    likes: "1.2K",
    comments: "42",
    size: "tall",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=90&w=1000&auto=format&fit=crop",
    platform: "Instagram",
    username: "@stylewithtara",
    caption: "Dressed for wherever the day takes me.",
    likes: "2.9K",
    comments: "77",
    size: "normal",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=90&w=1000&auto=format&fit=crop",
    platform: "TikTok",
    username: "@aaravwears",
    caption: "Street style, Forever edition.",
    likes: "5.2K",
    comments: "143",
    size: "wide",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?q=90&w=1000&auto=format&fit=crop",
    platform: "Instagram",
    username: "@naina.daily",
    caption: "My current favorite pieces 💫",
    likes: "1.9K",
    comments: "55",
    size: "normal",
  },
];

const InstagramIcon = ({ size = 16 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />

      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
};

const TikTokIcon = () => {
  return <span className="text-sm font-bold leading-none">♪</span>;
};

const PinterestIcon = () => {
  return <span className="text-xs font-bold leading-none">P</span>;
};

const PlatformIcon = ({ platform }) => {
  if (platform === "Instagram") {
    return <InstagramIcon />;
  }

  if (platform === "TikTok") {
    return <TikTokIcon />;
  }

  return <PinterestIcon />;
};

const ForeverStyleWall = () => {
  return (
    <section className="relative overflow-hidden bg-[#f6f5f1] py-24 md:py-28 lg:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-200/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-600 backdrop-blur-sm">
            <Sparkles size={13} className="text-emerald-600" />
            The Forever Wall
          </div>

          <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl">
            Seen.
            <span className="mx-2 font-light italic text-slate-400">
              Styled.
            </span>
            Shared.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Forever is more than a collection. It is a community of people
            turning everyday outfits into something uniquely their own.
          </p>

          {/* Social Handle */}
          <div className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-slate-900">
            <InstagramIcon size={17} />
            <span>@forever.style</span>
            <ArrowUpRight size={14} className="text-slate-400" />
          </div>
        </div>

        {/* Social Wall */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {posts.map((post) => (
            <article
              key={post.id}
              className={`group relative overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)] ${
                post.size === "tall"
                  ? "row-span-2"
                  : post.size === "wide"
                    ? "col-span-2"
                    : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden ${
                  post.size === "tall"
                    ? "h-[420px] sm:h-[500px]"
                    : "h-[230px] sm:h-[270px]"
                }`}
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Platform */}
                <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white backdrop-blur-md">
                  <PlatformIcon platform={post.platform} />
                </div>

                {/* Hover Information */}
                <div className="absolute inset-x-0 bottom-0 translate-y-5 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="flex items-center gap-4 text-xs text-white">
                    <span className="flex items-center gap-1.5">
                      <Heart size={14} className="fill-white" />
                      {post.likes}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <MessageCircle size={14} />
                      {post.comments}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-2 text-sm leading-5 text-white/90">
                    {post.caption}
                  </p>

                  <p className="mt-2 text-xs text-white/55">{post.username}</p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-800">
                    {post.username}
                  </p>

                  <p className="mt-0.5 truncate text-[11px] text-slate-400">
                    {post.platform}
                  </p>
                </div>

                <div className="ml-3 flex shrink-0 items-center gap-1 text-[11px] text-slate-400">
                  <Heart size={12} />
                  {post.likes}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Share CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-white/70 px-6 py-7 backdrop-blur-sm sm:flex-row sm:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white">
              <Camera size={18} strokeWidth={1.7} />
            </div>

            <div>
              <p className="text-sm font-medium text-slate-900">
                Wearing Forever?
              </p>

              <p className="mt-0.5 text-xs text-slate-400">
                Tag @forever.style to get featured on the wall.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-emerald-600"
          >
            Share Your Style
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-1">
              <ArrowUpRight size={13} />
            </span>
          </button>
        </div>

        {/* Social Platforms */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-slate-400">
          <span>Instagram</span>
          <span>•</span>
          <span>TikTok</span>
          <span>•</span>
          <span>Pinterest</span>
          <span>•</span>
          <span>Community</span>
        </div>
      </div>
    </section>
  );
};

export default ForeverStyleWall;
