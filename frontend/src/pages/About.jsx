import React from "react";

import Title from "../components/Title";

import { assets } from "../assets/assets";

import NewsLetter from "../components/NewsLetter";

const About = () => {
  return (
    <div className="overflow-hidden bg-white">
      {/* =========================================================
          HERO / INTRO SECTION
      ========================================================== */}
      <section className="mx-auto max-w-[1500px] px-5 pb-16 pt-10 sm:px-8 md:px-12 lg:px-16 lg:pb-24 lg:pt-16">
        {/* Page Title */}
        <div className="mb-12 text-center sm:mb-16">
          <div className="animate-[fadeUp_.7s_ease-out]">
            <Title text1={"about"} text2={"us"} />
          </div>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-6 text-neutral-500
              sm:text-[15px]
            "
          >
            A modern fashion destination built around timeless style, thoughtful
            design, and everyday confidence.
          </p>
        </div>

        {/* Main About Layout */}
        <div
          className="
            grid
            grid-cols-1
            gap-10
            lg:grid-cols-[1.08fr_0.92fr]
            lg:items-center
            lg:gap-16
          "
        >
          {/* =====================================================
              IMAGE
          ====================================================== */}
          <div className="animate-[fadeUp_.8s_.08s_ease-out_both]">
            <div
              className="
                group relative
                overflow-hidden
                rounded-[28px]
                bg-[#f5f5f2]
              "
            >
              {/* Soft glow */}
              <div
                className="
                  pointer-events-none
                  absolute
                  -right-20
                  -top-20
                  h-64
                  w-64
                  rounded-full
                  bg-white/70
                  blur-3xl
                  transition-transform duration-1000
                  group-hover:scale-125
                "
              />

              <img
                src={assets.about_img}
                alt="About Forever"
                className="
                  relative z-10
                  h-full
                  min-h-[420px]
                  w-full
                  object-cover
                  transition-transform
                  duration-[1000ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover:scale-[1.035]
                  sm:min-h-[520px]
                "
              />

              {/* Image overlay */}
              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  z-20
                  bg-gradient-to-t
                  from-black/20
                  via-transparent
                  to-transparent
                  opacity-70
                "
              />

              {/* Floating label */}
              <div
                className="
                  absolute
                  bottom-5
                  left-5
                  z-30
                  rounded-full
                  border
                  border-white/40
                  bg-white/75
                  px-4
                  py-2
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-neutral-800
                  backdrop-blur-md
                  sm:bottom-7
                  sm:left-7
                "
              >
                Est. Everyday Style
              </div>
            </div>
          </div>

          {/* =====================================================
              CONTENT
          ====================================================== */}
          <div className="animate-[fadeUp_.8s_.18s_ease-out_both]">
            {/* Eyebrow */}
            <p
              className="
                mb-4
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-neutral-400
              "
            >
              Our Story
            </p>

            {/* Heading */}
            <h2
              className="
                max-w-xl
                text-3xl
                font-medium
                leading-[1.15]
                tracking-[-0.035em]
                text-neutral-950
                sm:text-4xl
                xl:text-5xl
              "
            >
              Style should feel
              <span className="block text-neutral-400">effortless.</span>
            </h2>

            {/* Text */}
            <div
              className="
                mt-7
                space-y-5
                text-[15px]
                leading-7
                text-neutral-500
              "
            >
              <p>
                Welcome to our fashion destination where style meets
                affordability. We curate trend-forward clothing, accessories,
                and essentials designed for everyday confidence.
              </p>

              <p>
                With quality materials, seamless shopping, and fast delivery, we
                help you express individuality while staying comfortable,
                modern, and effortlessly stylish.
              </p>

              <p>
                Founded with a passion for fashion, our brand focuses on
                inclusive designs, reliable service, and customer satisfaction.
                We partner with trusted suppliers to ensure durability and
                value, making every purchase enjoyable, secure, and inspiring.
              </p>
            </div>

            {/* Mission */}
            <div
              className="
                relative
                mt-9
                overflow-hidden
                rounded-2xl
                border
                border-neutral-200
                bg-neutral-50
                p-6
                sm:p-7
              "
            >
              {/* Decorative number */}
              <span
                className="
                  pointer-events-none
                  absolute
                  right-5
                  top-1
                  text-7xl
                  font-semibold
                  leading-none
                  text-neutral-200
                  sm:text-8xl
                "
              >
                01
              </span>

              <div className="relative z-10">
                <p
                  className="
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.22em]
                    text-neutral-400
                  "
                >
                  Our Mission
                </p>

                <h3
                  className="
                    mt-3
                    text-xl
                    font-semibold
                    tracking-tight
                    text-neutral-950
                  "
                >
                  Bringing modern fashion closer to you.
                </h3>

                <p
                  className="
                    mt-3
                    max-w-2xl
                    text-sm
                    leading-6
                    text-neutral-500
                  "
                >
                  We bring the latest fashion trends straight to your wardrobe
                  with a focus on quality, comfort, and affordability. Our
                  collection blends timeless style with modern designs, ensuring
                  every shopper finds something unique and confident.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          DIVIDER
      ========================================================== */}
      <div className="mx-5 h-px bg-neutral-200 sm:mx-8 md:mx-12 lg:mx-16" />

      {/* =========================================================
          WHY CHOOSE US
      ========================================================== */}
      <section className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-24">
        {/* Heading */}
        <div className="mb-12 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="
                mb-4
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-neutral-400
              "
            >
              The Difference
            </p>

            <div className="text-left">
              <Title text1={"WHY"} text2={"choose us"} />
            </div>
          </div>

          <p
            className="
              max-w-md
              text-sm
              leading-6
              text-neutral-500
            "
          >
            Thoughtful products, dependable service, and an experience designed
            around the way you actually shop.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[26px] border border-neutral-200 bg-neutral-200 md:grid-cols-3">
          {/* =====================================================
              CARD 01
          ====================================================== */}
          <div
            className="
              group
              relative
              bg-white
              p-7
              transition-all
              duration-500
              hover:bg-neutral-50
              sm:p-8
              lg:p-10
            "
          >
            <div className="flex items-start justify-between">
              <span
                className="
                  text-xs
                  font-semibold
                  tracking-[0.2em]
                  text-neutral-300
                "
              >
                01
              </span>

              <span
                className="
                  text-2xl
                  text-neutral-300
                  transition-transform
                  duration-500
                  group-hover:translate-x-1
                "
              >
                ↗
              </span>
            </div>

            <div className="mt-14">
              <h3
                className="
                  text-xl
                  font-semibold
                  tracking-tight
                  text-neutral-950
                "
              >
                Quality Assurance
              </h3>

              <p
                className="
                  mt-4
                  text-sm
                  leading-6
                  text-neutral-500
                "
              >
                We ensure every product meets strict quality standards through
                careful sourcing, inspection, and continuous improvement.
              </p>
            </div>

            <div
              className="
                mt-10
                h-[1px]
                w-8
                bg-black
                transition-all
                duration-500
                group-hover:w-16
              "
            />
          </div>

          {/* =====================================================
              CARD 02
          ====================================================== */}
          <div
            className="
              group
              relative
              bg-white
              p-7
              transition-all
              duration-500
              hover:bg-neutral-50
              sm:p-8
              lg:p-10
            "
          >
            <div className="flex items-start justify-between">
              <span
                className="
                  text-xs
                  font-semibold
                  tracking-[0.2em]
                  text-neutral-300
                "
              >
                02
              </span>

              <span
                className="
                  text-2xl
                  text-neutral-300
                  transition-transform
                  duration-500
                  group-hover:translate-x-1
                "
              >
                ↗
              </span>
            </div>

            <div className="mt-14">
              <h3
                className="
                  text-xl
                  font-semibold
                  tracking-tight
                  text-neutral-950
                "
              >
                Convenience
              </h3>

              <p
                className="
                  mt-4
                  text-sm
                  leading-6
                  text-neutral-500
                "
              >
                Easy browsing, quick checkout, multiple payment options, and
                fast delivery for a smooth shopping experience.
              </p>
            </div>

            <div
              className="
                mt-10
                h-[1px]
                w-8
                bg-black
                transition-all
                duration-500
                group-hover:w-16
              "
            />
          </div>

          {/* =====================================================
              CARD 03
          ====================================================== */}
          <div
            className="
              group
              relative
              bg-white
              p-7
              transition-all
              duration-500
              hover:bg-neutral-50
              sm:p-8
              lg:p-10
            "
          >
            <div className="flex items-start justify-between">
              <span
                className="
                  text-xs
                  font-semibold
                  tracking-[0.2em]
                  text-neutral-300
                "
              >
                03
              </span>

              <span
                className="
                  text-2xl
                  text-neutral-300
                  transition-transform
                  duration-500
                  group-hover:translate-x-1
                "
              >
                ↗
              </span>
            </div>

            <div className="mt-14">
              <h3
                className="
                  text-xl
                  font-semibold
                  tracking-tight
                  text-neutral-950
                "
              >
                Excellent Service
              </h3>

              <p
                className="
                  mt-4
                  text-sm
                  leading-6
                  text-neutral-500
                "
              >
                Our support team provides prompt assistance, clear
                communication, and reliable solutions whenever you need us.
              </p>
            </div>

            <div
              className="
                mt-10
                h-[1px]
                w-8
                bg-black
                transition-all
                duration-500
                group-hover:w-16
              "
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          BRAND STATEMENT
      ========================================================== */}
      <section className="mx-5 mb-16 overflow-hidden rounded-[28px] bg-neutral-950 sm:mx-8 md:mx-12 lg:mx-16 lg:mb-24">
        <div className="relative px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          {/* Decorative circle */}
          <div
            className="
              absolute
              -right-20
              -top-20
              h-64
              w-64
              rounded-full
              border
              border-white/10
            "
          />

          <div
            className="
              absolute
              -right-8
              -top-8
              h-40
              w-40
              rounded-full
              border
              border-white/10
            "
          />

          <div className="relative z-10 max-w-4xl">
            <p
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-neutral-500
              "
            >
              Forever
            </p>

            <h2
              className="
                mt-6
                text-3xl
                font-medium
                leading-[1.1]
                tracking-[-0.04em]
                text-white
                sm:text-5xl
                lg:text-6xl
              "
            >
              Modern essentials.
              <span className="block text-neutral-500">
                Timeless confidence.
              </span>
            </h2>

            <p
              className="
                mt-6
                max-w-2xl
                text-sm
                leading-6
                text-neutral-400
                sm:text-[15px]
              "
            >
              We believe great style should never feel complicated. Every detail
              is considered to make fashion more accessible, more enjoyable, and
              more personal.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          NEWSLETTER
      ========================================================== */}
      <div className="mx-auto max-w-[1500px] px-5 pb-4 sm:px-8 md:px-12 lg:px-16">
        <NewsLetter />
      </div>

      {/* =========================================================
          ANIMATIONS
      ========================================================== */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(24px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default About;
