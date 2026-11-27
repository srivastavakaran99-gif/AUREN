import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FiFilter,
  FiCheck,
  FiChevronDown,
  FiTrendingUp,
  FiTrendingDown,
  FiStar,
  FiRotateCcw,
} from "react-icons/fi";

const SortOptions = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  const sortOptions = [
    {
      label: "Default Sorting",
      value: "",
      description: "Recommended order",
      icon: FiRotateCcw,
    },
    {
      label: "Price: Low to High",
      value: "priceAsc",
      description: "Lowest price first",
      icon: FiTrendingUp,
    },
    {
      label: "Price: High to Low",
      value: "priceDesc",
      description: "Highest price first",
      icon: FiTrendingDown,
    },
    {
      label: "Popularity",
      value: "popularity",
      description: "Most popular first",
      icon: FiStar,
    },
  ];

  const currentSort = searchParams.get("sortBy") || "";

  const selectedOption =
    sortOptions.find((option) => option.value === currentSort) ||
    sortOptions[0];

  const handleSortChange = (value) => {
    const updatedParams = new URLSearchParams(searchParams);

    if (value) {
      updatedParams.set("sortBy", value);
    } else {
      updatedParams.delete("sortBy");
    }

    setSearchParams(updatedParams);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="relative mb-6 flex items-center justify-end gap-3">

      {/* SORT LABEL */}
      <div className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-gray-400 sm:flex">
        <FiFilter className="text-violet-500" />
        Sort By
      </div>

      {/* CUSTOM DROPDOWN */}
      <div
        className="relative w-[230px] sm:w-[260px]"
        ref={dropdownRef}
      >

        {/* DROPDOWN TRIGGER */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="true"
          className={`flex w-full items-center justify-between gap-3 rounded-2xl border bg-white px-4 py-3.5 text-left shadow-sm transition-all duration-300 ${
            isOpen
              ? "border-violet-400 shadow-[0_8px_25px_rgba(139,92,246,0.15)]"
              : "border-gray-200 hover:border-violet-300 hover:shadow-md"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-700">
              <selectedOption.icon className="text-lg" />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Sort Products
              </p>

              <p className="mt-0.5 truncate text-sm font-semibold text-gray-800">
                {selectedOption.label}
              </p>
            </div>
          </div>

          <FiChevronDown
            className={`shrink-0 text-lg text-gray-400 transition-transform duration-300 ${
              isOpen ? "rotate-180 text-violet-600" : ""
            }`}
          />
        </button>

        {/* DROPDOWN OPTIONS */}
        {isOpen && (
          <div className="absolute right-0 top-full z-30 mt-3 w-full overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-[0_15px_45px_rgba(31,20,60,0.15)] animate-sort-dropdown">

            <div className="px-3 pb-2 pt-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Choose Your Preference
              </p>
            </div>

            <div className="space-y-1">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = currentSort === option.value;

                return (
                  <button
                    key={option.value || "default"}
                    type="button"
                    onClick={() => handleSortChange(option.value)}
                    className={`group flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                      isSelected
                        ? "bg-gradient-to-r from-violet-50 to-fuchsia-50"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">

                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200 ${
                          isSelected
                            ? "bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-200"
                            : "bg-gray-100 text-gray-500 group-hover:bg-violet-100 group-hover:text-violet-600"
                        }`}
                      >
                        <Icon className="text-base" />
                      </div>

                      <div>
                        <p
                          className={`text-sm font-semibold transition-colors ${
                            isSelected
                              ? "text-violet-700"
                              : "text-gray-700 group-hover:text-violet-700"
                          }`}
                        >
                          {option.label}
                        </p>

                        <p className="mt-0.5 text-[11px] text-gray-400">
                          {option.description}
                        </p>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white">
                        <FiCheck className="text-sm" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 border-t border-gray-100 px-3 py-2">
              <p className="text-center text-[10px] font-medium tracking-wide text-gray-400">
                AUREN · YOUR STYLE, YOUR CHOICE
              </p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes sortDropdown {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-sort-dropdown {
          animation: sortDropdown 0.2s ease-out;
          transform-origin: top right;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-sort-dropdown {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default SortOptions;