import React from "react";

const NewsLetter = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
  };

  return (
    <div className="bg-gray-100 py-12 px-6 text-center">
      {/* Heading */}
      <p className="text-2xl font-semibold mb-2">Subscribe & get 20% off</p>

      {/* Description */}
      <p className="text-gray-600 max-w-xl mx-auto mb-6 text-sm sm:text-base">
        Get exclusive deals, early access to new arrivals, and special
        discounts. Subscribe to our newsletter and stay ahead of trends today.
      </p>

      {/* Form */}
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-2xl mx-auto"
      >
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="w-full sm:flex-1 px-4 py-3 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-600 text-sm"
        />

        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
