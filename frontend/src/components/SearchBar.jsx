import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);

  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("collection")) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className="flex items-center justify-center gap-4 py-4 px-6 border-b border-gray-200 bg-white">
      <div className="flex items-center gap-2 border border-gray-400 rounded-full px-5 py-2 w-full max-w-lg">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none bg-transparent text-sm text-gray-700 placeholder-gray-400"
        />
        <img
          src={assets.search_icon}
          alt="search"
          className="w-4 h-4 opacity-60"
        />
      </div>
      <img
        src={assets.cross_icon}
        onClick={() => setShowSearch(false)}
        alt="close"
        className="w-4 h-4 cursor-pointer opacity-60 hover:opacity-100 transition-opacity duration-200"
      />
    </div>
  ) : null;
};

export default SearchBar;
