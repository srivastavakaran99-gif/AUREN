// import { useEffect, useRef, useState } from "react";
// import { FaFilter } from "react-icons/fa";
// import { useParams, useSearchParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";

// import FilterSidebar from "../Components/Products/FilterSidebar";
// import SortOptions from "../Components/Products/SortOptions";
// import ProductGrid from "../Components/Products/ProductGrid";

// import {
//   fetchProductsByFilters,
//   fetchProductsByAI,
// } from "../redux/slices/productsSlice";

// import { useCurrency } from "../context/CurrencyContext";

// const CollectionPage = () => {
//   const [page, setPage] = useState(1);
//   const limit = 12;

//   const { collection } = useParams();
//   const [searchParams] = useSearchParams();

//   const dispatch = useDispatch();
//   const { currency } = useCurrency();

//   const {
//     products,
//     loading,
//     error,
//     currentPage,
//     totalPages,
//     totalProducts,
//   } = useSelector((state) => state.products);

//   const sidebarRef = useRef(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const queryParams = Object.fromEntries(searchParams.entries());
//   const search = searchParams.get("search")?.trim();

//   // Reset pagination when URL filters/search change
//   useEffect(() => {
//     setPage(1);
//   }, [collection, searchParams]);

//   // Fetch products
//   useEffect(() => {
//     if (!currency) return;

//     const requestParams = {
//       collection,
//       ...queryParams,
//       page,
//       limit,
//       currency,
//     };

//     if (search) {
//       // AI Search API
//       dispatch(
//         fetchProductsByAI({
//           ...requestParams,
//           search,
//         })
//       );
//     } else {
//       // Normal Filter API
//       dispatch(fetchProductsByFilters(requestParams));
//     }
//   }, [dispatch, collection, searchParams, page, currency]);

//   // Toggle mobile sidebar
//   const toggleSidebar = () => {
//     setIsSidebarOpen((prev) => !prev);
//   };

//   // Close sidebar when clicking outside
//   const handleClickOutSide = (e) => {
//     if (
//       sidebarRef.current &&
//       !sidebarRef.current.contains(e.target)
//     ) {
//       setIsSidebarOpen(false);
//     }
//   };

//   useEffect(() => {
//     document.addEventListener("mousedown", handleClickOutSide);

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutSide
//       );
//     };
//   }, []);

//   return (
//     <div className="flex flex-col lg:flex-row">

//       {/* Mobile Filter Button */}
//       <button
//         onClick={toggleSidebar}
//         className="lg:hidden border p-2 flex justify-center items-center"
//       >
//         <FaFilter className="mr-2" />
//         Filters
//       </button>

//       {/* Filter Sidebar */}
//       <div
//         ref={sidebarRef}
//         className={`${
//           isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//         } fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0`}
//       >
//         <FilterSidebar />
//       </div>

//       {/* Products Section */}
//       <div className="flex-grow p-4">
//         <h2 className="text-2xl uppercase mb-4">
//           All Collection
//         </h2>

//         <SortOptions />

//         <ProductGrid
//           products={products}
//           loading={loading}
//           error={error}
//         />

//         {/* Pagination */}
//         {!loading && totalProducts > 0 && (
//           <div className="flex flex-col items-center gap-3 mt-8 mb-6">
//             <p className="text-sm text-gray-600">
//               Page {currentPage} of {totalPages} — {totalProducts} products
//             </p>

//             <div className="flex items-center gap-4">
//               <button
//                 onClick={() =>
//                   setPage((prev) => Math.max(1, prev - 1))
//                 }
//                 disabled={currentPage <= 1 || loading}
//               >
//                 Previous
//               </button>

//               <span>{currentPage}</span>

//               <button
//                 onClick={() =>
//                   setPage((prev) =>
//                     Math.min(totalPages, prev + 1)
//                   )
//                 }
//                 disabled={currentPage >= totalPages || loading}
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CollectionPage;
import { useEffect, useState } from "react";
import { FaFilter } from "react-icons/fa";
import {
  HiOutlineXMark,
  HiOutlineAdjustmentsHorizontal,
} from "react-icons/hi2";

import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import FilterSidebar from "../Components/Products/FilterSidebar";
import SortOptions from "../Components/Products/SortOptions";
import ProductGrid from "../Components/Products/ProductGrid";

import {
  fetchProductsByFilters,
  fetchProductsByAI,
} from "../redux/slices/productsSlice";

import { useCurrency } from "../context/CurrencyContext";

const CollectionPage = () => {
  const [page, setPage] = useState(1);
  const limit = 12;

  const { collection } = useParams();
  const [searchParams] = useSearchParams();

  const dispatch = useDispatch();
  const { currency } = useCurrency();

  const { products, loading, error, currentPage, totalPages, totalProducts } =
    useSelector((state) => state.products);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const queryParams = Object.fromEntries(searchParams.entries());
  const search = searchParams.get("search")?.trim();

  useEffect(() => {
    setPage(1);
  }, [collection, searchParams]);

  useEffect(() => {
    if (!currency) return;

    const requestParams = {
      collection,
      ...queryParams,
      page,
      limit,
      currency,
    };

    if (search) {
      dispatch(
        fetchProductsByAI({
          ...requestParams,
          search,
        }),
      );
    } else {
      dispatch(fetchProductsByFilters(requestParams));
    }
  }, [dispatch, collection, searchParams, page, currency]);

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#f8f7ff]">
      {/* Background Decorative Glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-300/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-[35%] h-96 w-96 rounded-full bg-purple-300/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-200/15 blur-[110px]" />

      <div className="relative mx-auto max-w-[1600px] px-4 py-7 sm:px-6 lg:px-8 lg:py-10">
        {/* Mobile Heading and Filter Button */}
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-white/80 bg-white/65 p-4 shadow-[0_8px_30px_rgba(79,70,229,0.06)] backdrop-blur-xl lg:hidden">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Auren Collection
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-gray-900">
              Explore Styles
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-300/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <FaFilter />
            Filters
          </button>
        </div>

        <div className="flex items-start gap-6 xl:gap-9">
          {/* Desktop Sidebar */}
          <aside className="hidden w-[260px] shrink-0 lg:block xl:w-[280px]">
            <div className="sticky top-28">
              <FilterSidebar />
            </div>
          </aside>

          {/* Products Section */}
          <section className="min-w-0 flex-1">
            {/* Desktop Heading */}
            <div className="mb-7 hidden rounded-3xl border border-white/80 bg-white/55 p-6 shadow-[0_8px_30px_rgba(79,70,229,0.05)] backdrop-blur-xl lg:block xl:p-7">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-indigo-600">
                <span className="h-px w-8 bg-gradient-to-r from-indigo-500 to-purple-500" />
                Auren Collection
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 xl:text-4xl">
                    All Collections
                  </h1>

                  <p className="mt-2 text-sm text-gray-500">
                    Discover styles that define your personality.
                  </p>
                </div>

                {!loading && (
                  <span className="rounded-full border border-indigo-100 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 text-xs font-bold text-indigo-700 shadow-sm">
                    {totalProducts} Products
                  </span>
                )}
              </div>
            </div>

            {/* Sort Options Surface */}

            <div className="relative z-20 mb-6 rounded-2xl border border-white/90 bg-white/75 p-3 shadow-[0_8px_30px_rgba(79,70,229,0.07)] backdrop-blur-xl transition-all duration-300 sm:p-4">
              <SortOptions />
            </div>

            {/* Product Grid Surface */}
            {/* <div className="min-w-0 rounded-3xl border border-white/70 bg-white/35 p-2 shadow-[0_10px_40px_rgba(79,70,229,0.035)] sm:p-4"> */}
            <div className="relative z-0 min-w-0 rounded-3xl border border-white/70 bg-white/35 p-2 shadow-[0_10px_40px_rgba(79,70,229,0.035)] sm:p-4">
              <ProductGrid
                products={products}
                loading={loading}
                error={error}
              />
            </div>

            {/* Pagination */}
            {!loading && totalProducts > 0 && (
              <div className="mb-8 mt-10 flex flex-col items-center gap-5 rounded-3xl border border-white/80 bg-white/55 px-4 py-7 shadow-[0_8px_30px_rgba(79,70,229,0.05)] backdrop-blur-xl">
                <div className="text-center">
                  <p className="text-sm font-bold text-gray-800">
                    Page {currentPage} of {totalPages}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Showing {products.length} of {totalProducts} products
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage <= 1 || loading}
                    className="rounded-xl border border-indigo-100 bg-white px-5 py-2.5 text-sm font-bold text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="flex h-11 min-w-11 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-3 text-sm font-extrabold text-white shadow-lg shadow-indigo-300/30">
                    {currentPage}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage >= totalPages || loading}
                    className="rounded-xl border border-indigo-100 bg-white px-5 py-2.5 text-sm font-bold text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-gray-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isSidebarOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-[101] flex w-[min(88vw,360px)] flex-col border-r border-white/60 bg-gradient-to-br from-[#f8f7ff] via-white to-[#f3efff] shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Product filters"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-indigo-100/70 bg-white/70 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200">
              <HiOutlineAdjustmentsHorizontal className="text-xl" />
            </div>

            <div>
              <h3 className="font-extrabold text-gray-900">Product Filters</h3>

              <p className="text-xs text-gray-500">Find your perfect style</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-gray-700 transition-all duration-300 hover:rotate-90 hover:bg-red-50 hover:text-red-600"
            aria-label="Close filters"
          >
            <HiOutlineXMark className="text-xl" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <FilterSidebar />
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-indigo-100/70 bg-white/75 p-4 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-300/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            View Products
          </button>
        </div>
      </div>
    </main>
  );
};

export default CollectionPage;
