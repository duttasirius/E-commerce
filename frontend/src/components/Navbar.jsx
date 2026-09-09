import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const { setShowSearch, getCartCount, token, setToken, setCartItems } =
    useContext(ShopContext);

  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logout = async () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const openSearch = () => {
    setShowSearch(true);
  };

  return (
    <>
      {/* =========================================================
          DESKTOP + MOBILE NAVBAR
      ========================================================== */}
      <nav
        className="
          relative z-50
          bg-white
          py-5
          font-medium
        "
      >
        {/* =====================================================
            DESKTOP NAVBAR
            3 COLUMN GRID = TRUE CENTER
        ====================================================== */}
        <div
          className="
            hidden
            sm:grid
            grid-cols-[1fr_auto_1fr]
            items-center
            w-full
          "
        >
          {/* =================================================
              LEFT - LOGO
          ================================================== */}
          <div className="flex justify-start">
            <Link to="/" className="group flex-shrink-0">
              <img
                src={assets.logo}
                className="
                  w-36
                  transition-transform duration-300
                  group-hover:scale-[1.02]
                "
                alt="Forever Logo"
              />
            </Link>
          </div>

          {/* =================================================
              CENTER - NAVIGATION
          ================================================== */}
          <ul
            className="
              flex
              items-center
              justify-center
              gap-6
              text-[13px]
              tracking-wide
              text-gray-700
            "
          >
            {/* HOME */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `group relative flex flex-col items-center gap-1 whitespace-nowrap transition-colors duration-300 ${
                  isActive ? "text-black" : "hover:text-black"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <p>HOME</p>

                  <span
                    className={`
                      h-[1.5px]
                      bg-black
                      transition-all duration-300
                      ${
                        isActive
                          ? "w-1/2 opacity-100"
                          : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-100"
                      }
                    `}
                  />
                </>
              )}
            </NavLink>

            {/* COLLECTION */}
            <NavLink
              to="/collection"
              className={({ isActive }) =>
                `group relative flex flex-col items-center gap-1 whitespace-nowrap transition-colors duration-300 ${
                  isActive ? "text-black" : "hover:text-black"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <p>COLLECTION</p>

                  <span
                    className={`
                      h-[1.5px]
                      bg-black
                      transition-all duration-300
                      ${
                        isActive
                          ? "w-1/2 opacity-100"
                          : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-100"
                      }
                    `}
                  />
                </>
              )}
            </NavLink>

            {/* ABOUT */}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `group relative flex flex-col items-center gap-1 whitespace-nowrap transition-colors duration-300 ${
                  isActive ? "text-black" : "hover:text-black"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <p>ABOUT</p>

                  <span
                    className={`
                      h-[1.5px]
                      bg-black
                      transition-all duration-300
                      ${
                        isActive
                          ? "w-1/2 opacity-100"
                          : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-100"
                      }
                    `}
                  />
                </>
              )}
            </NavLink>

            {/* CONTACT */}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `group relative flex flex-col items-center gap-1 whitespace-nowrap transition-colors duration-300 ${
                  isActive ? "text-black" : "hover:text-black"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <p>CONTACT</p>

                  <span
                    className={`
                      h-[1.5px]
                      bg-black
                      transition-all duration-300
                      ${
                        isActive
                          ? "w-1/2 opacity-100"
                          : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-100"
                      }
                    `}
                  />
                </>
              )}
            </NavLink>
          </ul>

          {/* =================================================
              RIGHT - ACTIONS
          ================================================== */}
          <div className="flex items-center justify-end gap-6">
            {/* SEARCH */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open search"
              className="
                group
                flex items-center justify-center
                cursor-pointer
              "
            >
              <img
                src={assets.search_icon}
                className="
                  w-5
                  transition-transform duration-300
                  group-hover:scale-110
                "
                alt="Search"
              />
            </button>

            {/* PROFILE */}
            <div className="group relative z-[100]">
              <Link
                to={token ? "#" : "/login"}
                onClick={(e) => {
                  if (token) {
                    e.preventDefault();
                  }
                }}
                className="
                  relative z-[101]
                  flex items-center justify-center
                "
              >
                <img
                  className="
                    w-5
                    cursor-pointer
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                  src={assets.profile_icon}
                  alt="Profile"
                />
              </Link>

              {/* PROFILE DROPDOWN */}
              {token && (
                <div
                  className="
                    invisible
                    absolute
                    right-0
                    top-full
                    z-[9999]
                    pt-3
                    translate-y-2
                    opacity-0
                    transition-all duration-300
                    group-hover:visible
                    group-hover:translate-y-0
                    group-hover:opacity-100
                  "
                >
                  <div
                    className="
                      w-44
                      overflow-hidden
                      rounded-2xl
                      border border-neutral-200
                      bg-white
                      py-2
                      shadow-[0_20px_50px_rgba(0,0,0,0.14)]
                    "
                  >
                    <Link
                      to="/profile"
                      className="
                        block
                        px-5 py-3
                        text-sm
                        text-neutral-600
                        transition-all duration-200
                        hover:bg-neutral-50
                        hover:pl-6
                        hover:text-black
                      "
                    >
                      My Profile
                    </Link>

                    <button
                      type="button"
                      onClick={() => navigate("/orders")}
                      className="
                        block
                        w-full
                        px-5 py-3
                        text-left
                        text-sm
                        text-neutral-600
                        transition-all duration-200
                        hover:bg-neutral-50
                        hover:pl-6
                        hover:text-black
                      "
                    >
                      Orders
                    </button>

                    <div className="mx-5 my-1 h-px bg-neutral-100" />

                    <button
                      type="button"
                      onClick={logout}
                      className="
                        block
                        w-full
                        px-5 py-3
                        text-left
                        text-sm
                        text-neutral-600
                        transition-all duration-200
                        hover:bg-neutral-50
                        hover:pl-6
                        hover:text-black
                      "
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* CART */}
            <Link
              to="/cart"
              className="
                group relative
                flex items-center justify-center
              "
            >
              <img
                src={assets.cart_icon}
                className="
                  w-5
                  transition-transform duration-300
                  group-hover:scale-110
                "
                alt="Cart"
              />

              <p
                className="
                  absolute
                  -right-2
                  -bottom-2
                  flex h-4 w-4
                  items-center justify-center
                  rounded-full
                  bg-black
                  text-[9px]
                  font-medium
                  text-white
                  transition-transform duration-300
                  group-hover:scale-110
                "
              >
                {getCartCount()}
              </p>
            </Link>
          </div>
        </div>

        {/* =====================================================
            MOBILE NAVBAR
            NO LOGO
        ====================================================== */}
        <div
          className="
            flex
            items-center
            justify-between
            sm:hidden
          "
        >
          {/* HAMBURGER */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              transition-transform duration-300
              hover:scale-105
              active:scale-95
            "
          >
            <span className="flex flex-col gap-[4px]">
              <span className="h-[1.5px] w-5 bg-black" />
              <span className="h-[1.5px] w-5 bg-black" />
              <span className="h-[1.5px] w-5 bg-black" />
            </span>
          </button>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-5">
            {/* SEARCH */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open search"
              className="
                group
                flex items-center justify-center
              "
            >
              <img
                src={assets.search_icon}
                className="
                  w-5
                  transition-transform duration-300
                  group-hover:scale-110
                "
                alt="Search"
              />
            </button>

            {/* PROFILE */}
            <Link
              to="/login"
              className="
                flex items-center justify-center
              "
            >
              <img
                src={assets.profile_icon}
                className="
                  w-5
                  transition-transform duration-300
                  active:scale-90
                "
                alt="Profile"
              />
            </Link>

            {/* CART */}
            <Link
              to="/cart"
              className="group relative flex items-center justify-center"
            >
              <img src={assets.cart_icon} className="w-5" alt="Cart" />

              <p
                className="
                  absolute
                  -right-2
                  -bottom-2
                  flex h-4 w-4
                  items-center justify-center
                  rounded-full
                  bg-black
                  text-[9px]
                  font-medium
                  text-white
                "
              >
                {getCartCount()}
              </p>
            </Link>
          </div>
        </div>
      </nav>

      {/* =========================================================
          MOBILE BACKDROP
      ========================================================== */}
      <div
        onClick={closeMobileMenu}
        className={`
          fixed
          inset-0
          z-[9998]
          bg-black/40
          backdrop-blur-[2px]
          transition-opacity duration-300
          sm:hidden

          ${
            mobileMenuOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
      />

      {/* =========================================================
          MOBILE SIDE DRAWER
      ========================================================== */}
      <aside
        className={`
          fixed
          left-0
          top-0
          z-[9999]

          flex
          h-full
          w-[82%]
          max-w-[330px]
          flex-col

          bg-white
          shadow-[10px_0_40px_rgba(0,0,0,0.12)]

          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]

          sm:hidden

          ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* DRAWER HEADER */}
        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-neutral-200
            px-6
            py-5
          "
        >
          <p
            className="
              text-xs
              font-semibold
              uppercase
              tracking-[0.25em]
              text-neutral-500
            "
          >
            Menu
          </p>

          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-neutral-100
              text-xl
              text-neutral-700
              transition-all duration-300
              hover:rotate-90
              hover:bg-black
              hover:text-white
            "
          >
            ×
          </button>
        </div>

        {/* DRAWER LINKS */}
        <div className="mt-5 flex flex-col px-4">
          <NavLink
            to="/"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `
                group
                flex
                items-center
                justify-between
                rounded-xl
                px-4
                py-4
                text-sm
                font-medium
                transition-all duration-300
                ${
                  isActive
                    ? "bg-black text-white"
                    : "text-neutral-700 hover:bg-neutral-100 hover:pl-6"
                }
              `
            }
          >
            <span>HOME</span>
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </NavLink>

          <NavLink
            to="/collection"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `
                group
                flex
                items-center
                justify-between
                rounded-xl
                px-4
                py-4
                text-sm
                font-medium
                transition-all duration-300
                ${
                  isActive
                    ? "bg-black text-white"
                    : "text-neutral-700 hover:bg-neutral-100 hover:pl-6"
                }
              `
            }
          >
            <span>COLLECTION</span>
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `
                group
                flex
                items-center
                justify-between
                rounded-xl
                px-4
                py-4
                text-sm
                font-medium
                transition-all duration-300
                ${
                  isActive
                    ? "bg-black text-white"
                    : "text-neutral-700 hover:bg-neutral-100 hover:pl-6"
                }
              `
            }
          >
            <span>ABOUT</span>
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `
                group
                flex
                items-center
                justify-between
                rounded-xl
                px-4
                py-4
                text-sm
                font-medium
                transition-all duration-300
                ${
                  isActive
                    ? "bg-black text-white"
                    : "text-neutral-700 hover:bg-neutral-100 hover:pl-6"
                }
              `
            }
          >
            <span>CONTACT</span>
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </NavLink>
        </div>

        {/* MOBILE SEARCH */}
        <div className="mt-6 px-5">
          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              openSearch();
            }}
            className="
              flex
              w-full
              items-center
              justify-between
              rounded-xl
              border
              border-neutral-200
              px-4
              py-3.5
              text-sm
              text-neutral-700
              transition-all duration-300
              hover:border-black
              hover:text-black
            "
          >
            <span>Search products</span>

            <img src={assets.search_icon} className="w-4" alt="Search" />
          </button>
        </div>

        {/* BOTTOM */}
        <div className="mt-auto border-t border-neutral-200 px-6 py-6">
          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-neutral-400
            "
          >
            Forever
          </p>

          <p className="mt-2 text-xs leading-5 text-neutral-500">
            Timeless styles. Modern essentials.
          </p>

          {!token && (
            <Link
              to="/login"
              onClick={closeMobileMenu}
              className="
                mt-5
                block
                rounded-xl
                bg-black
                px-5
                py-3
                text-center
                text-xs
                font-semibold
                uppercase
                tracking-widest
                text-white
                transition-all duration-300
                hover:bg-neutral-800
              "
            >
              Login
            </Link>
          )}

          {token && (
            <button
              type="button"
              onClick={logout}
              className="
                mt-5
                w-full
                rounded-xl
                border
                border-neutral-200
                px-5
                py-3
                text-xs
                font-semibold
                uppercase
                tracking-widest
                text-neutral-700
                transition-all duration-300
                hover:border-black
                hover:bg-black
                hover:text-white
              "
            >
              Logout
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
