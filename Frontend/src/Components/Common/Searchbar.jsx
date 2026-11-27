import { useState } from "react";

import { HiMagnifyingGlass, HiMiniXMark } from "react-icons/hi2";
import { RiSparkling2Fill } from "react-icons/ri";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setFilters } from "../../redux/slices/productsSlice";

const Searchbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = searchTerm.trim();

    if (!searchValue) return;

    dispatch(setFilters({ search: searchValue }));

    navigate(`/collections/all?search=${encodeURIComponent(searchValue)}`);

    setSearchTerm("");
    setIsOpen(false);
  };

  return (
    <div className="relative flex w-full items-center sm:w-auto">

      {/* DESKTOP SEARCH BUTTON */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open search"
          className="group relative hidden items-center gap-2.5
          rounded-full border border-gray-200/80
          bg-white px-4 py-2.5
          text-gray-700 shadow-sm
          transition-all duration-300
          hover:-translate-y-0.5 hover:border-violet-300
          hover:bg-violet-50 hover:text-violet-700
          hover:shadow-[0_6px_20px_rgba(139,92,246,0.12)]
          sm:flex"
        >
          <HiMagnifyingGlass
            className="text-xl transition-transform duration-300
            group-hover:scale-110"
          />

          <span className="text-sm font-medium">Search</span>

          <span
            className="absolute inset-0 rounded-full
            bg-violet-400/5 opacity-0 transition-opacity
            duration-300 group-hover:opacity-100"
          />
        </button>
      )}

      {/* EXPANDED SEARCH
          Mobile: Always visible
          Desktop: Visible after clicking search button
      */}
      <form
        onSubmit={handleSearch}
        className={`search-expand relative flex w-full
        items-center gap-2 overflow-hidden rounded-full
        border border-violet-200 bg-white px-3 py-2.5
        shadow-[0_5px_25px_rgba(139,92,246,0.13)]
        transition-all duration-300
        focus-within:border-violet-400
        focus-within:shadow-[0_5px_30px_rgba(139,92,246,0.22)]
        sm:w-[300px] sm:max-w-[340px] lg:w-[340px]
        ${!isOpen ? "sm:hidden" : ""}`}
      >

        {/* AI ICON */}
        <div
          className="flex h-8 w-8 shrink-0 items-center
          justify-center rounded-full
          bg-gradient-to-br from-violet-600
          to-fuchsia-500 text-white shadow-md"
        >
          <RiSparkling2Fill className="text-lg" />
        </div>

        {/* INPUT */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search your style..."
          className="min-w-0 flex-1 bg-transparent
          text-sm font-medium text-gray-800
          outline-none placeholder:text-gray-400"
        />

        {/* SEARCH BUTTON */}
        <button
          type="submit"
          aria-label="Search products"
          disabled={!searchTerm.trim()}
          className="flex h-8 w-8 shrink-0 items-center
          justify-center rounded-full
          bg-gradient-to-br from-violet-600
          to-fuchsia-500 text-white
          shadow-md transition-all duration-300
          hover:scale-110 hover:shadow-lg
          disabled:cursor-not-allowed
          disabled:opacity-40 disabled:hover:scale-100"
        >
          <HiMagnifyingGlass className="text-lg" />
        </button>

        {/* CLOSE BUTTON - DESKTOP ONLY */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close search"
          className="hidden h-8 w-8 shrink-0 items-center
          justify-center rounded-full
          text-gray-400 transition-all duration-300
          hover:rotate-90 hover:bg-red-50
          hover:text-red-500 sm:flex"
        >
          <HiMiniXMark className="text-xl" />
        </button>

      </form>

      {/* ANIMATION */}
      <style>{`
        @keyframes searchExpand {
          from {
            opacity: 0;
            transform: translateX(12px) scale(0.96);
          }

          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        .search-expand {
          animation: searchExpand 0.3s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .search-expand {
            animation: none;
          }
        }
      `}</style>

    </div>
  );
};

export default Searchbar;