import { useState, useEffect, useRef } from "react";

import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
} from "react-icons/hi2";

import { FiChevronDown, FiCheck } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";

import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import Searchbar from "./Searchbar";
import Cartdrawer from "../Layout/Cartdrawer";

import { useCurrency } from "../../context/CurrencyContext";

const Navbar = () => {
  const { cart } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const { currency, changeCurrency } = useCurrency();

  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [logoClicked, setLogoClicked] = useState(false);

  const currencyDropdownRef = useRef(null);

  // Close currency dropdown when clicking outside
  useEffect(() => {
    if (!currencyOpen) return;

    const handleOutsideClick = (event) => {
      if (
        currencyDropdownRef.current &&
        !currencyDropdownRef.current.contains(event.target)
      ) {
        setCurrencyOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        setCurrencyOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [currencyOpen]);

  // Close mobile drawer when route changes
  useEffect(() => {
    setNavDrawerOpen(false);
    setCurrencyOpen(false);
  }, [location.pathname, location.search]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (navDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [navDrawerOpen]);

  // Cart drawer toggle
  const toggleCartDrawer = () => {
    setDrawerOpen((prev) => !prev);
  };

  const searchParams = new URLSearchParams(location.search);

  const activeGender = searchParams.get("gender");
  const activeCategory = searchParams.get("category");

  const cartItemCount =
    cart?.products?.reduce((total, product) => total + product.quantity, 0) ||
    0;

  // Currency options
  const currencies = [
    {
      value: "INR",
      label: "Indian Rupee",
      symbol: "₹",
      flag: "🇮🇳",
    },
    {
      value: "USD",
      label: "US Dollar",
      symbol: "$",
      flag: "🇺🇸",
    },
  ];

  const selectedCurrency = currencies.find((item) => item.value === currency);

  // Category active detection
  const isActive = (type, value) => {
    if (location.pathname !== "/collections/all") {
      return false;
    }

    if (type === "gender") {
      return activeGender === value;
    }

    if (type === "category") {
      return activeCategory === value;
    }

    return false;
  };

  const navigationLinks = [
    {
      label: "Men",
      to: "/collections/all?gender=Men",
      active: isActive("gender", "Men"),
    },
    {
      label: "Women",
      to: "/collections/all?gender=Women",
      active: isActive("gender", "Women"),
    },
    {
      label: "Top Wear",
      to: "/collections/all?category=Top Wear",
      active: isActive("category", "Top Wear"),
    },
    {
      label: "Bottom Wear",
      to: "/collections/all?category=Bottom Wear",
      active: isActive("category", "Bottom Wear"),
    },
  ];

  // Logo click animation
  const handleLogoClick = () => {
    setLogoClicked(true);

    setTimeout(() => {
      setLogoClicked(false);
    }, 700);
  };

  // Close mobile drawer
  const closeNavDrawer = () => {
    setNavDrawerOpen(false);
  };

  // Currency selection
  const handleCurrencyChange = (value) => {
    changeCurrency(value);
    setCurrencyOpen(false);
  };

  return (
    <>
      {/* CUSTOM ANIMATIONS */}
      <style>
        {`
          @keyframes aurenGlow {
            0%, 100% {
              box-shadow: 0 0 10px rgba(124, 58, 237, 0.25),
                          0 0 20px rgba(217, 70, 239, 0.08);
            }
            50% {
              box-shadow: 0 0 16px rgba(124, 58, 237, 0.55),
                          0 0 32px rgba(217, 70, 239, 0.25);
            }
          }

          @keyframes aurenShine {
            0%, 65% {
              transform: translateX(-160%) rotate(25deg);
            }
            85%, 100% {
              transform: translateX(160%) rotate(25deg);
            }
          }

          @keyframes aurenFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-3px);
            }
          }

          @keyframes aurenClick {
            0% {
              transform: scale(1);
            }
            35% {
              transform: scale(0.88) rotate(-5deg);
            }
            70% {
              transform: scale(1.12) rotate(5deg);
            }
            100% {
              transform: scale(1) rotate(0);
            }
          }

          @keyframes aurenRipple {
            0% {
              transform: scale(0.5);
              opacity: 0.8;
            }
            100% {
              transform: scale(2.5);
              opacity: 0;
            }
          }

          .auren-logo-mark {
            animation: aurenGlow 2.5s ease-in-out infinite,
                       aurenFloat 3s ease-in-out infinite;
          }

          .auren-logo-shine {
            animation: aurenShine 4s ease-in-out infinite;
          }

          .auren-logo-click {
            animation: aurenClick 0.7s ease-in-out;
          }

          .auren-ripple {
            animation: aurenRipple 0.7s ease-out forwards;
          }

          @media (prefers-reduced-motion: reduce) {
            .auren-logo-mark,
            .auren-logo-shine,
            .auren-logo-click,
            .auren-ripple {
              animation: none !important;
            }
          }
        `}
      </style>

      {/* MAIN NAVBAR */}
      <nav className="relative z-40 w-full border-b border-gray-100 bg-white">
        <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-5 lg:px-8">
          {/* MAIN HEADER ROW */}
          <div className="flex min-w-0 items-center justify-between gap-2 py-3 sm:gap-4 sm:py-4">
            {/* AUREN LOGO */}
            <Link
              to="/"
              onClick={() => {
                setCurrencyOpen(false);
                handleLogoClick();
              }}
              className="group flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
            >
              <div
                className={`auren-logo-mark relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-violet-700 via-purple-700 to-fuchsia-600 shadow-lg shadow-purple-200 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 sm:h-12 sm:w-12 sm:rounded-2xl ${
                  logoClicked ? "auren-logo-click" : ""
                }`}
              >
                <span className="auren-logo-shine pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                <span className="relative z-10 font-serif text-2xl font-bold italic text-white sm:text-3xl">
                  A
                </span>

                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-fuchsia-200 shadow-sm" />

                {logoClicked && (
                  <span className="auren-ripple absolute inset-0 rounded-2xl border-2 border-white/80" />
                )}
              </div>

              <div className="flex min-w-0 flex-col">
                <span className="font-serif text-xl font-bold leading-none tracking-[0.13em] text-gray-900 transition-colors duration-300 group-hover:text-purple-700 sm:text-[26px] sm:tracking-[0.18em]">
                  AUREN
                </span>

                <span className="mt-1 text-[7px] font-semibold uppercase tracking-[0.2em] text-gray-400 sm:mt-1.5 sm:text-[8px] sm:tracking-[0.35em]">
                  Wear Your Identity
                </span>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden items-center rounded-full border border-gray-100 bg-gray-50/80 p-1.5 shadow-sm lg:flex">
              {navigationLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setCurrencyOpen(false)}
                  aria-current={item.active ? "page" : undefined}
                  className={`group relative rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.13em] transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                    item.active
                      ? "bg-gradient-to-r from-violet-700 to-fuchsia-600 text-white shadow-lg shadow-purple-200"
                      : "text-gray-500 hover:bg-white hover:text-purple-700 hover:shadow-md"
                  }`}
                >
                  {item.label}

                  {!item.active && (
                    <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-all duration-300 group-hover:w-1/2" />
                  )}
                </Link>
              ))}
            </div>

            {/* RIGHT ACTIONS */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
              {/* ADMIN */}
              {user && user.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={() => setCurrencyOpen(false)}
                  className="hidden rounded-full bg-gray-900 px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-200 sm:block"
                >
                  Admin
                </Link>
              )}

              {/* DESKTOP CURRENCY SELECTOR */}
              <div
                ref={currencyDropdownRef}
                className="relative hidden sm:block"
              >
                <button
                  type="button"
                  onClick={() => setCurrencyOpen((prev) => !prev)}
                  disabled={!currency}
                  aria-expanded={currencyOpen}
                  aria-haspopup="true"
                  className="group flex items-center gap-2.5 rounded-full border border-gray-200 bg-white px-3 py-2.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-100 disabled:opacity-50"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-50 text-base transition-transform duration-300 group-hover:scale-110">
                    {selectedCurrency?.flag}
                  </span>

                  <span className="flex flex-col items-start">
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">
                      Currency
                    </span>

                    <span className="text-xs font-bold text-gray-800">
                      {selectedCurrency
                        ? `${selectedCurrency.symbol} ${currency}`
                        : "Loading"}
                    </span>
                  </span>

                  <FiChevronDown
                    className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${
                      currencyOpen ? "rotate-180 text-purple-700" : ""
                    }`}
                  />
                </button>

                {/* CURRENCY DROPDOWN */}
                <div
                  className={`absolute right-0 top-full z-[80] mt-3 w-64 origin-top-right rounded-2xl border border-purple-100 bg-white p-2 shadow-xl shadow-purple-100/60 transition-all duration-300 ${
                    currencyOpen
                      ? "visible translate-y-0 scale-100 opacity-100"
                      : "invisible -translate-y-2 scale-95 opacity-0"
                  }`}
                >
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                      Select Currency
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Choose your preferred currency
                    </p>
                  </div>

                  {currencies.map((item) => {
                    const active = currency === item.value;

                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => handleCurrencyChange(item.value)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                          active
                            ? "bg-purple-50 text-purple-700"
                            : "text-gray-700 hover:translate-x-1 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-sm">
                            {item.flag}
                          </span>

                          <div>
                            <p className="text-sm font-bold">
                              {item.value} {item.symbol}
                            </p>

                            <p className="text-[11px] text-gray-400">
                              {item.label}
                            </p>
                          </div>
                        </div>

                        {active && (
                          <FiCheck className="h-5 w-5 text-purple-700" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DESKTOP SEARCH */}
              <div
                className="hidden sm:block"
                onClick={() => setCurrencyOpen(false)}
              >
                <Searchbar />
              </div>

              {/* PROFILE */}
              <Link
                to="/profile"
                onClick={() => setCurrencyOpen(false)}
                aria-label="My Profile"
                className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:bg-purple-50 hover:shadow-lg hover:shadow-purple-100 sm:h-10 sm:w-10"
              >
                <HiOutlineUser className="h-5 w-5 text-gray-600 transition-all duration-300 group-hover:scale-110 group-hover:text-purple-700" />
              </Link>

              {/* CART */}
              <button
                type="button"
                onClick={() => {
                  setCurrencyOpen(false);
                  toggleCartDrawer();
                }}
                aria-label="Shopping Cart"
                className="group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:bg-purple-50 hover:shadow-lg hover:shadow-purple-100 sm:h-10 sm:w-10"
              >
                <HiOutlineShoppingBag className="h-5 w-5 text-gray-600 transition-all duration-300 group-hover:scale-110 group-hover:text-purple-700" />

                {cartItemCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-gradient-to-r from-violet-700 to-fuchsia-600 px-1 text-[9px] font-bold text-white shadow-md">
                    {cartItemCount}
                  </span>
                )}
              </button>

              {/* MOBILE MENU BUTTON */}
              <button
                type="button"
                onClick={() => {
                  setCurrencyOpen(false);
                  setNavDrawerOpen(true);
                }}
                aria-label="Open navigation menu"
                aria-expanded={navDrawerOpen}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white transition-all duration-300 hover:border-purple-300 hover:bg-purple-50 lg:hidden sm:h-10 sm:w-10"
              >
                <HiBars3BottomRight className="h-6 w-6 text-gray-700 transition-transform duration-300 hover:scale-110 hover:text-purple-700" />
              </button>
            </div>
          </div>

          {/* MOBILE SEARCH - HOMEPAGE ONLY */}
          {/* MOBILE SEARCH - ALL PAGES */}
          <div
            className="w-full pb-3 sm:hidden"
            onClick={() => setCurrencyOpen(false)}
          >
            <Searchbar />
          </div>

          {/* MOBILE CATEGORY LINKS */}
          <div className="scrollbar-hide -mx-3 flex w-[calc(100%+24px)] flex-nowrap items-center justify-start gap-2 overflow-x-auto px-3 pb-3 lg:hidden">
            {navigationLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setCurrencyOpen(false)}
                aria-current={item.active ? "page" : undefined}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 sm:px-5 sm:text-[11px] ${
                  item.active
                    ? "border-purple-700 bg-gradient-to-r from-violet-700 to-fuchsia-600 text-white shadow-md shadow-purple-200"
                    : "border-gray-200 bg-white text-gray-500 hover:border-purple-300 hover:text-purple-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* CART DRAWER */}
      <Cartdrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />

      {/* MOBILE DRAWER OVERLAY */}
      <div
        onClick={closeNavDrawer}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          navDrawerOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* MOBILE NAVIGATION DRAWER */}
      <div
        className={`fixed left-0 top-0 z-[70] flex h-dvh w-[85%] max-w-[340px] flex-col bg-white shadow-2xl transition-transform duration-500 ease-out lg:hidden ${
          navDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        {/* DRAWER HEADER */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-5">
          <Link
            to="/"
            onClick={() => {
              closeNavDrawer();
              handleLogoClick();
            }}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-fuchsia-600 font-serif text-xl font-bold text-white shadow-md shadow-purple-200">
              A
            </div>

            <span className="font-serif text-xl font-bold tracking-[0.15em] text-gray-900">
              AUREN
            </span>
          </Link>

          <button
            type="button"
            onClick={closeNavDrawer}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition-all duration-300 hover:rotate-90 hover:bg-purple-100 hover:text-purple-700"
          >
            <IoMdClose className="h-5 w-5" />
          </button>
        </div>

        {/* DRAWER CONTENT */}
        <div className="flex-1 overflow-y-auto p-5">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">
            Explore Collections
          </p>

          <nav className="space-y-2">
            {navigationLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={closeNavDrawer}
                className={`flex items-center justify-between rounded-xl border px-4 py-4 text-sm font-semibold transition-all duration-300 ${
                  item.active
                    ? "border-purple-200 bg-purple-50 text-purple-700 shadow-sm"
                    : "border-transparent text-gray-600 hover:translate-x-1 hover:border-gray-100 hover:bg-gray-50 hover:text-purple-700"
                }`}
              >
                {item.label}

                <span className="text-lg text-purple-500">→</span>
              </Link>
            ))}
          </nav>

          {/* MOBILE CURRENCY */}
          <div className="mt-8 border-t border-gray-100 pt-6">
            <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Select Currency
            </label>

            <div className="space-y-2">
              {currencies.map((item) => {
                const active = currency === item.value;

                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => handleCurrencyChange(item.value)}
                    disabled={!currency}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 transition-all duration-300 disabled:opacity-50 ${
                      active
                        ? "border-purple-200 bg-purple-50 text-purple-700"
                        : "border-gray-100 bg-white text-gray-600 hover:border-purple-200"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xl">{item.flag}</span>

                      <span className="text-sm font-semibold">
                        {item.value} {item.symbol}
                      </span>
                    </span>

                    {active && <FiCheck className="h-5 w-5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* MOBILE ADMIN */}
          {user && user.role === "admin" && (
            <Link
              to="/admin"
              onClick={closeNavDrawer}
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-purple-700"
            >
              Admin Dashboard
            </Link>
          )}

          {/* MOBILE PROFILE */}
          <Link
            to="/profile"
            onClick={closeNavDrawer}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700"
          >
            <HiOutlineUser className="text-lg" />
            My Profile
          </Link>
        </div>

        {/* DRAWER FOOTER */}
        <div className="shrink-0 border-t border-gray-100 bg-gray-50 px-5 py-4">
          <p className="text-center text-[10px] font-medium tracking-[0.2em] text-gray-400">
            AUREN · WEAR YOUR IDENTITY
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
