import React from "react";
import { assets } from "../assets/assets";

const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white shadow-sm border-b border-gray-200">
      <img
        src={assets.logo}
        alt="logo"
        className="w-32 cursor-pointer hover:scale-105 transition-transform duration-300"
      />

      <button
        onClick={() => setToken("")}
        className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
