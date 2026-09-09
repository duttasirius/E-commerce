import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="bg-gray-900 text-gray-300 px-6 py-12 my-10">
      {/* Top Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Logo + Description */}
        <div>
          <img src={assets.logo} alt="" className="w-32 mb-4" />
          <p className="text-sm leading-relaxed">
            Shop confidently with premium quality products, fast delivery, and
            secure payments. Discover new arrivals, exclusive deals, and
            reliable customer support.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <p className="text-white font-semibold mb-4">COMPANY</p>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Delivery</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-white font-semibold mb-4">GET IN TOUCH</p>
          <ul className="space-y-2 text-sm">
            <li>+1 6578987656</li>
            <li>forever@11gmail.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © 2026 YourStore. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
