// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link } from "react-router-dom";

// import {
//   deleteProduct,
//   fetchAdminProducts,
// } from "../../redux/slices/adminProductSlice";

// const ProductManagment = () => {
//   const dispatch = useDispatch();

//   const {
//     products,
//     loading,
//     error,
//     totalPages,
//     totalProducts,
//   } = useSelector((state) => state.adminProducts);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchInput, setSearchInput] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");

//   const limit = 15;

//   // Fetch products whenever page or search changes
//   useEffect(() => {
//     dispatch(
//       fetchAdminProducts({
//         page: currentPage,
//         limit,
//         search: searchQuery,
//       })
//     );
//   }, [dispatch, currentPage, searchQuery]);

//   // Handle search
//   const handleSearch = (e) => {
//     e.preventDefault();

//     setCurrentPage(1);
//     setSearchQuery(searchInput.trim());
//   };

//   // Clear search
//   const handleClearSearch = () => {
//     setSearchInput("");
//     setSearchQuery("");
//     setCurrentPage(1);
//   };

//   // Delete product
//   const handleDelete = (id) => {
//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this product?"
//     );

//     if (confirmDelete) {
//       dispatch(deleteProduct(id));
//     }
//   };

//   // Previous page
//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage((prev) => prev - 1);
//     }
//   };

//   // Next page
//   const handleNext = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage((prev) => prev + 1);
//     }
//   };

//   // Retry fetching products
//   const handleRetry = () => {
//     dispatch(
//       fetchAdminProducts({
//         page: currentPage,
//         limit,
//         search: searchQuery,
//       })
//     );
//   };

//   return (
//     <div className="min-h-screen bg-[#eeedf6] px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1500px]">

//         {/* ================= PAGE HEADER ================= */}

//         <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//           <div>
//             <div className="mb-2 flex items-center gap-2">
//               <span className="h-2 w-2 rounded-full bg-violet-500"></span>

//               <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
//                 AUREN / ADMIN PANEL
//               </p>
//             </div>

//             <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//               Product Management
//             </h1>

//             <p className="mt-2 text-sm text-slate-500">
//               Manage your product inventory, pricing and catalog.
//             </p>
//           </div>

//           <Link
//             to="/admin/products/new"
//             className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-300"
//           >
//             <svg
//               className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M12 5v14m7-7H5"
//               />
//             </svg>

//             Add New Product
//           </Link>
//         </div>

//         {/* ================= SUMMARY CARDS ================= */}

//         <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

//           {/* Total Products */}

//           <div className="relative overflow-hidden rounded-2xl border border-violet-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
//             <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-violet-100/70 blur-2xl"></div>

//             <div className="relative flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-slate-500">
//                   Total Products
//                 </p>

//                 <h2 className="mt-2 text-3xl font-bold text-slate-900">
//                   {totalProducts ?? 0}
//                 </h2>

//                 <p className="mt-1 text-xs text-slate-400">
//                   Products in your catalog
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-200">
//                 <svg
//                   className="h-7 w-7"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="1.8"
//                     d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10m-8-4V7"
//                   />
//                 </svg>
//               </div>
//             </div>
//           </div>

//           {/* Current Page */}

//           <div className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
//             <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-indigo-100/70 blur-2xl"></div>

//             <div className="relative flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-slate-500">
//                   Current Page
//                 </p>

//                 <h2 className="mt-2 text-3xl font-bold text-slate-900">
//                   {currentPage}

//                   <span className="ml-2 text-lg font-medium text-slate-400">
//                     / {totalPages || 1}
//                   </span>
//                 </h2>

//                 <p className="mt-1 text-xs text-slate-400">
//                   Showing {products?.length || 0} products
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg shadow-indigo-200">
//                 <svg
//                   className="h-7 w-7"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="1.8"
//                     d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"
//                   />
//                 </svg>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= MAIN CONTENT ================= */}

//         <div className="overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-md shadow-violet-100/50">

//           {/* Search Header */}

//           <div className="border-b border-violet-200 bg-white p-5 sm:p-6">
//             <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
//               <div>
//                 <h2 className="text-lg font-bold text-slate-900">
//                   Product Inventory
//                 </h2>

//                 <p className="mt-1 text-sm text-slate-500">
//                   View and manage all your products.
//                 </p>
//               </div>

//               <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
//                 <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
//                 Inventory Overview
//               </div>
//             </div>

//             {/* Search Form */}

//             <form
//               onSubmit={handleSearch}
//               className="flex flex-col gap-3 sm:flex-row"
//             >
//               <div className="relative flex-1">
//                 <svg
//                   className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     cx="11"
//                     cy="11"
//                     r="7"
//                     strokeWidth="1.8"
//                   />

//                   <path
//                     strokeLinecap="round"
//                     strokeWidth="1.8"
//                     d="m16 16 4 4"
//                   />
//                 </svg>

//                 <input
//                   type="text"
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   placeholder="Search by Product ID or SKU..."
//                   className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition duration-200 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-violet-100 transition duration-200 hover:from-violet-700 hover:to-indigo-700 hover:shadow-lg"
//               >
//                 Search
//               </button>

//               {searchQuery && (
//                 <button
//                   type="button"
//                   onClick={handleClearSearch}
//                   className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
//                 >
//                   Clear
//                 </button>
//               )}
//             </form>

//             {searchQuery && (
//               <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700">
//                 <svg
//                   className="h-4 w-4"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     cx="11"
//                     cy="11"
//                     r="7"
//                     strokeWidth="2"
//                   />
//                   <path
//                     strokeLinecap="round"
//                     strokeWidth="2"
//                     d="m16 16 4 4"
//                   />
//                 </svg>

//                 Search results for: "{searchQuery}"
//               </div>
//             )}
//           </div>

//           {/* ================= LOADING STATE ================= */}

//           {loading ? (
//             <div className="flex min-h-[350px] flex-col items-center justify-center bg-[#faf9ff]">
//               <div className="relative h-12 w-12">
//                 <div className="absolute inset-0 rounded-full border-4 border-violet-100"></div>

//                 <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-violet-600"></div>
//               </div>

//               <p className="mt-5 text-sm font-semibold text-slate-700">
//                 Loading products...
//               </p>

//               <p className="mt-1 text-xs text-slate-400">
//                 Please wait while we fetch your inventory.
//               </p>
//             </div>
//           ) : error ? (

//             /* ================= ERROR STATE ================= */

//             <div className="flex min-h-[350px] flex-col items-center justify-center bg-[#faf9ff] px-5 text-center">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
//                 <svg
//                   className="h-8 w-8"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="1.8"
//                     d="M12 9v4m0 4h.01M10.3 3.9 2.7 17.1A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0Z"
//                   />
//                 </svg>
//               </div>

//               <h3 className="mt-5 text-lg font-bold text-slate-800">
//                 Something went wrong
//               </h3>

//               <p className="mt-2 max-w-md text-sm text-slate-500">
//                 {error}
//               </p>

//               <button
//                 onClick={handleRetry}
//                 className="mt-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-violet-100 transition hover:shadow-lg"
//               >
//                 Try Again
//               </button>
//             </div>
//           ) : (

//             /* ================= PRODUCT TABLE ================= */

//             <>
//               <div className="overflow-x-auto bg-white">
//                 <table className="w-full min-w-[750px] border-collapse text-left">

//                   {/* Table Header */}

//                   <thead>
//                     <tr className="border-b-2 border-violet-200 bg-[#eeecfb]">
//                       <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
//                         Product
//                       </th>

//                       <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
//                         Price
//                       </th>

//                       <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
//                         SKU
//                       </th>

//                       <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-violet-800">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>

//                   {/* Table Body */}

//                   <tbody className="divide-y divide-slate-200">
//                     {products && products.length > 0 ? (
//                       products.map((product, index) => (
//                         <tr
//                           key={product._id}
//                           className={`
//                             group border-b border-slate-200
//                             transition-all duration-200
//                             ${
//                               index % 2 === 0
//                                 ? "bg-white"
//                                 : "bg-[#f7f6ff]"
//                             }
//                             hover:bg-violet-100/70
//                             hover:shadow-[inset_4px_0_0_#7c3aed]
//                           `}
//                         >

//                           {/* Product Image and Name */}

//                           <td className="px-6 py-5">
//                             <div className="flex items-center gap-4">
//                               <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-sm transition duration-300 group-hover:border-violet-200">
//                                 <img
//                                   src={
//                                     product.images?.[0]?.url ||
//                                     product.images?.[0] ||
//                                     "/placeholder.png"
//                                   }
//                                   alt={product.name}
//                                   className="h-full w-full rounded-lg object-cover transition duration-300 group-hover:scale-110"
//                                 />
//                               </div>

//                               <div className="min-w-0">
//                                 <p className="max-w-[260px] truncate text-sm font-semibold text-slate-800 transition group-hover:text-violet-700">
//                                   {product.name}
//                                 </p>

//                                 <p className="mt-1 text-xs text-slate-400">
//                                   ID: {product._id}
//                                 </p>
//                               </div>
//                             </div>
//                           </td>

//                           {/* Product Price */}

//                           <td className="px-6 py-5">
//                             <span className="text-sm font-bold text-slate-800">
//                               ${Number(product.price).toFixed(2)}
//                             </span>
//                           </td>

//                           {/* Product SKU */}

//                           <td className="px-6 py-5">
//                             <span className="inline-flex rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-600 shadow-sm">
//                               {product.sku || "N/A"}
//                             </span>
//                           </td>

//                           {/* Actions */}

//                           <td className="px-6 py-5">
//                             <div className="flex items-center justify-end gap-2">

//                               {/* Edit Button */}

//                               <Link
//                                 to={`/admin/products/${product._id}/edit`}
//                                 title="Edit Product"
//                                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-100 hover:shadow-md"
//                               >
//                                 <svg
//                                   className="h-4 w-4"
//                                   fill="none"
//                                   stroke="currentColor"
//                                   viewBox="0 0 24 24"
//                                 >
//                                   <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth="1.8"
//                                     d="m16.5 3.5 4 4M4 20l4.2-.8L19.5 7.9a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"
//                                   />
//                                 </svg>
//                               </Link>

//                               {/* Delete Button */}

//                               <button
//                                 type="button"
//                                 onClick={() => handleDelete(product._id)}
//                                 title="Delete Product"
//                                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-500 transition duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 hover:shadow-md"
//                               >
//                                 <svg
//                                   className="h-4 w-4"
//                                   fill="none"
//                                   stroke="currentColor"
//                                   viewBox="0 0 24 24"
//                                 >
//                                   <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth="1.8"
//                                     d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"
//                                   />
//                                 </svg>
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))
//                     ) : (

//                       /* Empty State */

//                       <tr>
//                         <td
//                           colSpan="4"
//                           className="px-6 py-20 text-center"
//                         >
//                           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
//                             <svg
//                               className="h-8 w-8"
//                               fill="none"
//                               stroke="currentColor"
//                               viewBox="0 0 24 24"
//                             >
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth="1.7"
//                                 d="M20 7l-8-4-8 4m16 0-8 4m8-4v10l-8 4m0-10L4 7m8 4v10m-8-4V7"
//                               />
//                             </svg>
//                           </div>

//                           <h3 className="mt-5 text-base font-bold text-slate-800">
//                             {searchQuery
//                               ? "No matching products found"
//                               : "No products available"}
//                           </h3>

//                           <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
//                             {searchQuery
//                               ? "Try searching with a different Product ID or SKU."
//                               : "Your product inventory is currently empty. Add your first product to get started."}
//                           </p>

//                           {searchQuery ? (
//                             <button
//                               type="button"
//                               onClick={handleClearSearch}
//                               className="mt-5 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
//                             >
//                               Clear Search
//                             </button>
//                           ) : (
//                             <Link
//                               to="/admin/products/new"
//                               className="mt-5 inline-flex rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
//                             >
//                               Add Your First Product
//                             </Link>
//                           )}
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               {/* ================= TABLE FOOTER ================= */}

//               <div className="flex flex-col justify-between gap-4 border-t border-violet-200 bg-[#f2f0fb] px-5 py-4 sm:flex-row sm:items-center sm:px-6">

//                 <p className="text-xs font-medium text-slate-500">
//                   Showing{" "}
//                   <span className="font-bold text-slate-800">
//                     {products?.length || 0}
//                   </span>{" "}
//                   of{" "}
//                   <span className="font-bold text-slate-800">
//                     {totalProducts ?? 0}
//                   </span>{" "}
//                   products
//                 </p>

//                 {/* Pagination */}

//                 {totalPages > 1 && (
//                   <div className="flex items-center justify-between gap-3 sm:justify-end">

//                     <button
//                       type="button"
//                       onClick={handlePrevious}
//                       disabled={currentPage === 1}
//                       className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 ${
//                         currentPage === 1
//                           ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
//                           : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
//                       }`}
//                     >
//                       <svg
//                         className="h-4 w-4"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="m15 18-6-6 6-6"
//                         />
//                       </svg>

//                       Previous
//                     </button>

//                     <span className="whitespace-nowrap text-xs font-semibold text-slate-500">
//                       Page{" "}
//                       <span className="text-violet-700">
//                         {currentPage}
//                       </span>{" "}
//                       of {totalPages}
//                     </span>

//                     <button
//                       type="button"
//                       onClick={handleNext}
//                       disabled={currentPage === totalPages}
//                       className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 ${
//                         currentPage === totalPages
//                           ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
//                           : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
//                       }`}
//                     >
//                       Next

//                       <svg
//                         className="h-4 w-4"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="m9 18 6-6-6-6"
//                         />
//                       </svg>
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </>
//           )}
//         </div>

//         {/* ================= BOTTOM NOTE ================= */}

//         <div className="mt-5 flex flex-col items-start justify-between gap-2 px-1 sm:flex-row sm:items-center">
//           <p className="text-xs text-slate-400">
//             AUREN Admin Dashboard
//           </p>

//           <p className="text-xs font-medium text-slate-400">
//             Product Inventory Management
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductManagment;

//====================== ALPHA 1 



import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  deleteProduct,
  fetchAdminProducts,
} from "../../redux/slices/adminProductSlice";

// ============================================
// COMPONENT
// ============================================

const ProductManagment = () => {
  const dispatch = useDispatch();

  const {
    products,
    loading,
    error,
    totalPages,
    totalProducts,
  } = useSelector((state) => state.adminProducts);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const limit = 15;

  // ============================================
  // FETCH PRODUCTS
  // ============================================

  useEffect(() => {
    dispatch(
      fetchAdminProducts({
        page: currentPage,
        limit,
        search: searchQuery,
      })
    );
  }, [dispatch, currentPage, searchQuery]);

  // ============================================
  // SEARCH
  // ============================================

  const handleSearch = (e) => {
    e.preventDefault();

    setCurrentPage(1);
    setSearchQuery(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setSearchQuery("");
    setCurrentPage(1);
  };

  // ============================================
  // DELETE PRODUCT
  // ============================================

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      dispatch(deleteProduct(id));
    }
  };

  // ============================================
  // PAGINATION
  // ============================================

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleRetry = () => {
    dispatch(
      fetchAdminProducts({
        page: currentPage,
        limit,
        search: searchQuery,
      })
    );
  };

  // ============================================
  // UI
  // ============================================

  return (
    <div className="min-h-screen bg-[#eeedf6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px]">

        {/* PAGE HEADER */}

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-500" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                AUREN / ADMIN PANEL
              </p>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Product Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your product inventory and pricing.
            </p>
          </div>

          <Link
            to="/admin/products/new"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-300"
          >
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 5v14m7-7H5"
              />
            </svg>

            Add New Product
          </Link>
        </div>

        {/* SUMMARY CARDS */}

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* TOTAL PRODUCTS */}

          <div className="relative overflow-hidden rounded-2xl border border-violet-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-violet-100/70 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Products
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {totalProducts ?? 0}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Products in your catalog
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-200">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7l-8-4-8 4m16 0-8 4m8-4v10l-8 4m0-10L4 7m8 4v10m-8-4V7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* CURRENT PAGE */}

          <div className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-indigo-100/70 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Current Page
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {currentPage}

                  <span className="ml-2 text-lg font-medium text-slate-400">
                    / {totalPages || 1}
                  </span>
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Showing {products?.length || 0} products
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg shadow-indigo-200">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT INVENTORY */}

        <div className="overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-md shadow-violet-100/50">

          {/* SEARCH HEADER */}

          <div className="border-b border-violet-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Product Inventory
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all your products.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Inventory Overview
              </div>
            </div>

            {/* SEARCH FORM */}

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <svg
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    strokeWidth="1.8"
                  />

                  <path
                    strokeLinecap="round"
                    strokeWidth="1.8"
                    d="m16 16 4 4"
                  />
                </svg>

                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search by Product ID or SKU..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition duration-200 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-violet-100 transition duration-200 hover:from-violet-700 hover:to-indigo-700 hover:shadow-lg"
              >
                Search
              </button>

              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Clear
                </button>
              )}
            </form>

            {searchQuery && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700">
                Search results for: "{searchQuery}"
              </div>
            )}
          </div>

          {/* LOADING / ERROR / TABLE */}

          {loading ? (
            <div className="flex min-h-[350px] flex-col items-center justify-center bg-[#faf9ff]">
              <div className="relative h-12 w-12">
                <div className="absolute inset-0 rounded-full border-4 border-violet-100" />

                <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-violet-600" />
              </div>

              <p className="mt-5 text-sm font-semibold text-slate-700">
                Loading products...
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Please wait while we fetch your inventory.
              </p>
            </div>
          ) : error ? (
            <div className="flex min-h-[350px] flex-col items-center justify-center bg-[#faf9ff] px-5 text-center">
              <h3 className="text-lg font-bold text-slate-800">
                Something went wrong
              </h3>

              <p className="mt-2 max-w-md text-sm text-slate-500">
                {error}
              </p>

              <button
                onClick={handleRetry}
                className="mt-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              {/* PRODUCT TABLE */}

              <div className="overflow-x-auto bg-white">
                <table className="w-full min-w-[1000px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-violet-200 bg-[#eeecfb]">
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                        Product
                      </th>

                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                        Selling Price
                      </th>

                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                        Purchase Price
                      </th>

                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                        SKU
                      </th>

                      <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-violet-800">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200">
                    {products && products.length > 0 ? (
                      products.map((product, index) => (
                        <tr
                          key={product._id}
                          className={`group border-b border-slate-200 transition-all duration-200 ${
                            index % 2 === 0
                              ? "bg-white"
                              : "bg-[#f7f6ff]"
                          } hover:bg-violet-100/70 hover:shadow-[inset_4px_0_0_#7c3aed]`}
                        >
                          {/* PRODUCT */}

                          <td className="px-6 py-5">
                            <div className="flex items-center gap-4">
                              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-sm transition duration-300 group-hover:border-violet-200">
                                <img
                                  src={
                                    product.images?.[0]?.url ||
                                    product.images?.[0] ||
                                    "/placeholder.png"
                                  }
                                  alt={product.name}
                                  className="h-full w-full rounded-lg object-cover transition duration-300 group-hover:scale-110"
                                />
                              </div>

                              <div className="min-w-0">
                                <p className="max-w-[260px] truncate text-sm font-semibold text-slate-800 transition group-hover:text-violet-700">
                                  {product.name}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  ID: {product._id}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* SELLING PRICE */}

                          <td className="px-6 py-5">
                            <span className="text-sm font-bold text-slate-800">
                              ₹{Number(product.price).toFixed(2)}
                            </span>
                          </td>

                          {/* PURCHASE PRICE */}

                          <td className="px-6 py-5">
                            {product.purchasePrice !== undefined &&
                            product.purchasePrice !== null &&
                            product.purchasePrice !== "" ? (
                              <span className="text-sm font-bold text-emerald-700">
                                ₹
                                {Number(
                                  product.purchasePrice
                                ).toFixed(2)}
                              </span>
                            ) : (
                              <span className="inline-flex rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
                                Not set
                              </span>
                            )}
                          </td>

                          {/* SKU */}

                          <td className="px-6 py-5">
                            <span className="inline-flex rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-600 shadow-sm">
                              {product.sku || "N/A"}
                            </span>
                          </td>

                          {/* ACTIONS */}

                          <td className="px-6 py-5">
                            <div className="flex items-center justify-end gap-2">
                              {/* EDIT */}

                              <Link
                                to={`/admin/products/${product._id}/edit`}
                                title="Edit Product"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-100 hover:shadow-md"
                              >
                                <svg
                                  className="h-4 w-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="m16.5 3.5 4 4M4 20l4.2-.8L19.5 7.9a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"
                                  />
                                </svg>
                              </Link>

                              {/* DELETE */}

                              <button
                                type="button"
                                onClick={() =>
                                  handleDelete(product._id)
                                }
                                title="Delete Product"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-500 transition duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 hover:shadow-md"
                              >
                                <svg
                                  className="h-4 w-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"
                                  />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-6 py-20 text-center"
                        >
                          <h3 className="mt-5 text-base font-bold text-slate-800">
                            {searchQuery
                              ? "No matching products found"
                              : "No products available"}
                          </h3>

                          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                            {searchQuery
                              ? "Try searching with a different Product ID or SKU."
                              : "Your product inventory is currently empty. Add your first product to get started."}
                          </p>

                          {searchQuery ? (
                            <button
                              type="button"
                              onClick={handleClearSearch}
                              className="mt-5 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
                            >
                              Clear Search
                            </button>
                          ) : (
                            <Link
                              to="/admin/products/new"
                              className="mt-5 inline-flex rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                            >
                              Add Your First Product
                            </Link>
                          )}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* TABLE FOOTER / PAGINATION */}

              <div className="flex flex-col justify-between gap-4 border-t border-violet-200 bg-[#f2f0fb] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                <p className="text-xs font-medium text-slate-500">
                  Showing{" "}
                  <span className="font-bold text-slate-800">
                    {products?.length || 0}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-slate-800">
                    {totalProducts ?? 0}
                  </span>{" "}
                  products
                </p>

                {totalPages > 1 && (
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <button
                      type="button"
                      onClick={handlePrevious}
                      disabled={currentPage === 1}
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 ${
                        currentPage === 1
                          ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                          : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
                      }`}
                    >
                      Previous
                    </button>

                    <span className="whitespace-nowrap text-xs font-semibold text-slate-500">
                      Page{" "}
                      <span className="text-violet-700">
                        {currentPage}
                      </span>{" "}
                      of {totalPages}
                    </span>

                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={currentPage === totalPages}
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 ${
                        currentPage === totalPages
                          ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                          : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
                      }`}
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* BOTTOM NOTE */}

        <div className="mt-5 flex flex-col items-start justify-between gap-2 px-1 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            AUREN Admin Dashboard
          </p>

          <p className="text-xs font-medium text-slate-400">
            Product Inventory Management
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductManagment;
