import React from "react";
import { assets } from "../assets/assets";

const OurPolicy = () => {
  return (
    // space on both sides of each item  ---justify-around
    <div className="flex my-10 flex-col sm:flex-row justify-around gap-10 py-10 px-6 bg-gray-50 text-center">
      {/* Item 1 */}
      <div className="flex flex-col items-center max-w-xs mx-auto">
        <img src={assets.exchange_icon} alt="" className="w-12 mb-4" />
        <p className="font-semibold text-lg">EASY EXCHANGE POLICY</p>
        <p className="text-gray-500 text-sm mt-1">
          We offer hassle-free exchange policy
        </p>
      </div>

      {/* Item 2 */}
      <div className="flex flex-col items-center max-w-xs mx-auto">
        <img src={assets.quality_icon} alt="" className="w-12 mb-4" />
        <p className="font-semibold text-lg">7 DAYS RETURN POLICY</p>
        <p className="text-gray-500 text-sm mt-1">
          We provide 7 days free return policy
        </p>
      </div>

      {/* Item 3 */}
      <div className="flex flex-col items-center max-w-xs mx-auto">
        <img src={assets.support_img} alt="" className="w-12 mb-4" />
        <p className="font-semibold text-lg">BEST CUSTOMER SUPPORT</p>
        <p className="text-gray-500 text-sm mt-1">
          We provide 24×7 customer support
        </p>
      </div>
    </div>
  );
};

export default OurPolicy;
