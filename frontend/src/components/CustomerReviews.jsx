"use client";

import React from "react";

export default function CustomerReviews() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');

        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <section className="flex flex-col items-start px-6 py-20 md:px-16 lg:px-24 text-sm max-w-7xl mx-auto">
        {/* Section Badge */}
        <div className="flex items-center mr-auto gap-2 text-emerald-700 bg-emerald-50 rounded-full px-4 py-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span>Customer Stories</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-medium bg-gradient-to-r from-slate-900 to-slate-500 text-transparent bg-clip-text mt-5">
          Loved by our customers
        </h1>

        {/* Description */}
        <p className="text-slate-500 mt-4 max-w-2xl leading-7">
          From everyday essentials to statement pieces, our customers choose
          Forever for quality, comfort, and effortless style. Here’s what they
          have to say about their shopping experience.
        </p>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full">
          {/* Review 1 */}
          <div className="group border border-slate-200 bg-white p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition duration-500">
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-amber-400"
                >
                  <path d="M12 2.5l2.98 6.04 6.66.97-4.82 4.7 1.14 6.64L12 17.72l-5.96 3.13 1.14-6.64-4.82-4.7 6.66-.97L12 2.5z" />
                </svg>
              ))}
            </div>

            <p className="text-base leading-7 text-slate-600">
              "The quality is even better than I expected. Everything feels
              premium and the fit is absolutely perfect."
            </p>

            <div className="flex items-center gap-3 mt-8">
              <img
                className="size-12 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
                alt="Priya Sharma"
              />

              <div>
                <h2 className="flex items-center gap-2 text-base text-gray-900 font-medium">
                  Priya Sharma
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2.5l2.2 2.1 3-.2.9 2.9 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-.9 2.9-3-.2-2.2 2.1-2.2-2.1-3 .2-.9-2.9-2.6-1.5.9-2.9-.9-2.9 2.6-1.5.9-2.9 3 .2L12 2.5Z"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m9.2 12.1 1.8 1.8 3.8-4"
                      stroke="#10b981"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </h2>

                <p className="text-gray-500 text-xs mt-0.5">
                  Verified Customer
                </p>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="group border border-slate-200 bg-white p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition duration-500">
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-amber-400"
                >
                  <path d="M12 2.5l2.98 6.04 6.66.97-4.82 4.7 1.14 6.64L12 17.72l-5.96 3.13 1.14-6.64-4.82-4.7 6.66-.97L12 2.5z" />
                </svg>
              ))}
            </div>

            <p className="text-base leading-7 text-slate-600">
              "I ordered two outfits and both looked exactly like the pictures.
              The packaging was beautiful too."
            </p>

            <div className="flex items-center gap-3 mt-8">
              <img
                className="size-12 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop"
                alt="Ananya Mehta"
              />

              <div>
                <h2 className="flex items-center gap-2 text-base text-gray-900 font-medium">
                  Ananya Mehta
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2.5l2.2 2.1 3-.2.9 2.9 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-.9 2.9-3-.2-2.2 2.1-2.2-2.1-3 .2-.9-2.9-2.6-1.5.9-2.9-.9-2.9 3-.2 2.2 2.1Z"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m9.2 12.1 1.8 1.8 3.8-4"
                      stroke="#10b981"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </h2>

                <p className="text-gray-500 text-xs mt-0.5">
                  Verified Customer
                </p>
              </div>
            </div>
          </div>

          {/* Review 3 */}
          <div className="group border border-slate-200 bg-white p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition duration-500">
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-amber-400"
                >
                  <path d="M12 2.5l2.98 6.04 6.66.97-4.82 4.7 1.14 6.64L12 17.72l-5.96 3.13 1.14-6.64-4.82-4.7 6.66-.97L12 2.5z" />
                </svg>
              ))}
            </div>

            <p className="text-base leading-7 text-slate-600">
              "Forever has become my go-to store. Great styles, comfortable
              fabrics, and delivery was much faster than expected."
            </p>

            <div className="flex items-center gap-3 mt-8">
              <img
                className="size-12 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
                alt="Rahul Verma"
              />

              <div>
                <h2 className="flex items-center gap-2 text-base text-gray-900 font-medium">
                  Rahul Verma
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2.5l2.2 2.1 3-.2.9 2.9 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-.9 2.9-3-.2-2.2 2.1-2.2-2.1-3 .2-.9-2.9-2.6-1.5.9-2.9-.9-2.9 2.6-1.5-.9-2.9 3 .2L12 2.5Z"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m9.2 12.1 1.8 1.8 3.8-4"
                      stroke="#10b981"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </h2>

                <p className="text-gray-500 text-xs mt-0.5">
                  Verified Customer
                </p>
              </div>
            </div>
          </div>

          {/* Review 4 */}
          <div className="group border border-slate-200 bg-white p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition duration-500">
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-amber-400"
                >
                  <path d="M12 2.5l2.98 6.04 6.66.97-4.82 4.7 1.14 6.64L12 17.72l-5.96 3.13 1.14-6.64-4.82-4.7 6.66-.97L12 2.5z" />
                </svg>
              ))}
            </div>

            <p className="text-base leading-7 text-slate-600">
              "The customer service was excellent. They helped me choose the
              right size and everything arrived perfectly."
            </p>

            <div className="flex items-center gap-3 mt-8">
              <img
                className="size-12 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=200&auto=format&fit=crop"
                alt="Sneha Kapoor"
              />

              <div>
                <h2 className="flex items-center gap-2 text-base text-gray-900 font-medium">
                  Sneha Kapoor
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2.5l2.2 2.1 3-.2.9 2.9 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-.9 2.9-3-.2-2.2 2.1-2.2-2.1-3 .2-.9-2.9-2.6-1.5.9-2.9-.9-2.9 3-.2 2.2 2.1Z"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m9.2 12.1 1.8 1.8 3.8-4"
                      stroke="#10b981"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </h2>

                <p className="text-gray-500 text-xs mt-0.5">
                  Verified Customer
                </p>
              </div>
            </div>
          </div>

          {/* Review 5 */}
          <div className="group border border-slate-200 bg-white p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition duration-500">
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-amber-400"
                >
                  <path d="M12 2.5l2.98 6.04 6.66.97-4.82 4.7 1.14 6.64L12 17.72l-5.96 3.13 1.14-6.64-4.82-4.7 6.66-.97L12 2.5z" />
                </svg>
              ))}
            </div>

            <p className="text-base leading-7 text-slate-600">
              "The jeans fit beautifully and feel incredibly comfortable.
              Definitely ordering more from Forever."
            </p>

            <div className="flex items-center gap-3 mt-8">
              <img
                className="size-12 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
                alt="Arjun Malhotra"
              />

              <div>
                <h2 className="flex items-center gap-2 text-base text-gray-900 font-medium">
                  Arjun Malhotra
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2.5l2.2 2.1 3-.2.9 2.9 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-.9 2.9-3-.2-2.2 2.1-2.2-2.1-3 .2-.9-2.9-2.6-1.5.9-2.9-.9-2.9 3-.2 2.2 2.1Z"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m9.2 12.1 1.8 1.8 3.8-4"
                      stroke="#10b981"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </h2>

                <p className="text-gray-500 text-xs mt-0.5">
                  Verified Customer
                </p>
              </div>
            </div>
          </div>

          {/* Review 6 */}
          <div className="group border border-slate-200 bg-white p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition duration-500">
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-amber-400"
                >
                  <path d="M12 2.5l2.98 6.04 6.66.97-4.82 4.7 1.14 6.64L12 17.72l-5.96 3.13 1.14-6.64-4.82-4.7 6.66-.97L12 2.5z" />
                </svg>
              ))}
            </div>

            <p className="text-base leading-7 text-slate-600">
              "From browsing to delivery, the entire experience felt smooth,
              simple, and premium. Love the collection!"
            </p>

            <div className="flex items-center gap-3 mt-8">
              <img
                className="size-12 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop"
                alt="Vikram Singh"
              />

              <div>
                <h2 className="flex items-center gap-2 text-base text-gray-900 font-medium">
                  Vikram Singh
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2.5l2.2 2.1 3-.2.9 2.9 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-.9 2.9-3-.2-2.2 2.1-2.2-2.1-3 .2-.9-2.9-2.6-1.5.9-2.9-.9-2.9 3-.2 2.2 2.1Z"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m9.2 12.1 1.8 1.8 3.8-4"
                      stroke="#10b981"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </h2>

                <p className="text-gray-500 text-xs mt-0.5">
                  Verified Customer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
