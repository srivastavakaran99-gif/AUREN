// import { useEffect, useState } from "react";

// import Hero from "../Components/Layout/Hero";
// import FeaturedCollection from "../Components/Products/FeaturedCollection";
// import FeaturesSection from "../Components/Products/FeaturesSection";
// import GenderCollectionsSection from "../Components/Products/GenderCollectionsSection";
// import NewArrivals from "../Components/Products/NewArrivals";
// import ProductDetails from "../Components/Products/ProductDetails";
// import ProductGrid from "../Components/Products/ProductGrid";

// import { useDispatch, useSelector } from "react-redux";
// import { fetchProductsByFilters } from "../redux/slices/productsSlice";

// import axios from "axios";

// const Home = () => {
//   const dispatch = useDispatch();

//   const { products, loading, error } = useSelector(
//     (state) => state.products
//   );

//   const [bestSellerProduct, setBestSellerProduct] = useState(null);

//   useEffect(() => {
//     // Fetch products for a specific collection
//     dispatch(
//       fetchProductsByFilters({
//         gender: "Women",
//         category: "Bottom Wear",
//         limit: 8,
//       })
//     );

//     // Fetch best seller product
//     const fetchBestSeller = async () => {
//       try {
//         const response = await axios.get(
//           `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`
//         );

//         setBestSellerProduct(response.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchBestSeller();
//   }, [dispatch]);

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-[#f8f7ff]">

//       {/* Background decorative gradients */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-300/15 blur-[120px]" />

//         <div className="absolute top-[1100px] -right-40 h-96 w-96 rounded-full bg-purple-300/15 blur-[120px]" />

//         <div className="absolute top-[2200px] -left-40 h-96 w-96 rounded-full bg-pink-300/10 blur-[120px]" />
//       </div>

//       <div className="relative z-10">

//         {/* Hero Section */}
//         <section>
//           <Hero />
//         </section>

//         {/* Gender Collections */}
//         <section className="relative bg-gradient-to-b from-white via-[#faf9ff] to-[#f5f3ff] py-8 md:py-12">
//           <GenderCollectionsSection />
//         </section>

//         {/* New Arrivals */}
//         <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f3ff] via-white to-[#fdf2f8] py-10 md:py-14">
//           <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-purple-300/15 blur-[100px]" />

//           <div className="relative z-10">
//             <NewArrivals />
//           </div>
//         </section>

//         {/* Best Seller */}
//         <section className="relative overflow-hidden bg-gradient-to-b from-[#f0edff] via-[#f8f7ff] to-white px-4 py-12 md:px-8 md:py-16">

//           <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-indigo-300/15 blur-[110px]" />

//           <div className="relative z-10 mx-auto max-w-7xl">

//             {/* Section Heading */}
//             <div className="mb-8 text-center md:mb-12">
//               <span className="mb-3 inline-flex items-center rounded-full border border-indigo-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 shadow-sm">
//                 Customer Favourite
//               </span>

//               <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
//                 Best{" "}
//                 <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
//                   Seller
//                 </span>
//               </h2>

//               <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
//                 Discover the product everyone is talking about.
//               </p>

//               <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
//             </div>

//             {/* Best Seller Product */}
//             <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/70 p-2 shadow-[0_20px_60px_rgba(79,70,229,0.08)] backdrop-blur-sm md:p-4">
//               {bestSellerProduct ? (
//                 <ProductDetails productId={bestSellerProduct._id} />
//               ) : (
//                 <div className="flex min-h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50">
//                   <div className="text-center">
//                     <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />

//                     <p className="text-sm font-medium text-gray-500">
//                       Loading best seller product...
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </div>

//           </div>
//         </section>

//         {/* Top Wear for Women */}
//         <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f7f5ff] to-[#fdf2f8] px-4 py-12 md:px-8 md:py-16">

//           <div className="pointer-events-none absolute -left-32 top-32 h-80 w-80 rounded-full bg-pink-300/10 blur-[110px]" />

//           <div className="relative z-10 mx-auto max-w-7xl">

//             {/* Section Heading */}
//             <div className="mb-8 text-center md:mb-12">
//               <span className="mb-3 inline-flex items-center rounded-full border border-purple-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-purple-600 shadow-sm">
//                 Explore Collection
//               </span>

//               <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
//                 Top Wear{" "}
//                 <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 bg-clip-text text-transparent">
//                   for Women
//                 </span>
//               </h2>

//               <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
//                 Refresh your wardrobe with styles designed to make you stand out.
//               </p>

//               <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500" />
//             </div>

//             {/* Product Grid */}
//             <div className="rounded-3xl border border-white/80 bg-white/65 p-3 shadow-[0_20px_60px_rgba(124,58,237,0.07)] backdrop-blur-sm md:p-6">
//               <ProductGrid
//                 products={products}
//                 loading={loading}
//                 error={error}
//               />
//             </div>

//           </div>
//         </section>

//         {/* Featured Collection */}
//         <section className="relative bg-gradient-to-b from-[#f5f3ff] via-white to-[#f5f3ff] py-10 md:py-14">
//           <FeaturedCollection />
//         </section>

//         {/* Features Section */}
//         <section className="relative bg-gradient-to-br from-[#f5f3ff] via-[#faf9ff] to-[#fce7f3]/40 py-10 md:py-14">
//           <FeaturesSection />
//         </section>

//       </div>
//     </main>
//   );
// };

// export default Home;
import { useEffect, useState } from "react";

import Hero from "../Components/Layout/Hero";
import FeaturedCollection from "../Components/Products/FeaturedCollection";
import FeaturesSection from "../Components/Products/FeaturesSection";
import GenderCollectionsSection from "../Components/Products/GenderCollectionsSection";
import NewArrivals from "../Components/Products/NewArrivals";
import ProductDetails from "../Components/Products/ProductDetails";
import ProductGrid from "../Components/Products/ProductGrid";

import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "../redux/slices/productsSlice";

import axios from "axios";

const Home = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [bestSellerProduct, setBestSellerProduct] = useState(null);

  useEffect(() => {
    // Fetch 8 random products for Home page
    dispatch(
      fetchProductsByFilters({
        gender: "Women",
        category: "Bottom Wear",
        limit: 8,
        random: true,
      })
    );

    // Fetch best seller product
    const fetchBestSeller = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`
        );

        setBestSellerProduct(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchBestSeller();
  }, [dispatch]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8f7ff]">

      {/* Background decorative gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-300/15 blur-[120px]" />

        <div className="absolute top-[1100px] -right-40 h-96 w-96 rounded-full bg-purple-300/15 blur-[120px]" />

        <div className="absolute top-[2200px] -left-40 h-96 w-96 rounded-full bg-pink-300/10 blur-[120px]" />
      </div>

      <div className="relative z-10">

        {/* Hero Section */}
        <section>
          <Hero />
        </section>

        {/* Gender Collections */}
        <section className="relative bg-gradient-to-b from-white via-[#faf9ff] to-[#f5f3ff] py-8 md:py-12">
          <GenderCollectionsSection />
        </section>

        {/* New Arrivals */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f3ff] via-white to-[#fdf2f8] py-10 md:py-14">
          <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-purple-300/15 blur-[100px]" />

          <div className="relative z-10">
            <NewArrivals />
          </div>
        </section>

        {/* Best Seller */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#f0edff] via-[#f8f7ff] to-white px-4 py-12 md:px-8 md:py-16">

          <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-indigo-300/15 blur-[110px]" />

          <div className="relative z-10 mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-8 text-center md:mb-12">
              <span className="mb-3 inline-flex items-center rounded-full border border-indigo-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 shadow-sm">
                Customer Favourite
              </span>

              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
                Best{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                  Seller
                </span>
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
                Discover the product everyone is talking about.
              </p>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            </div>

            {/* Best Seller Product */}
            <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/70 p-2 shadow-[0_20px_60px_rgba(79,70,229,0.08)] backdrop-blur-sm md:p-4">
              {bestSellerProduct ? (
                <ProductDetails productId={bestSellerProduct._id} />
              ) : (
                <div className="flex min-h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50">
                  <div className="text-center">
                    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />

                    <p className="text-sm font-medium text-gray-500">
                      Loading best seller product...
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </section>

        {/* Top Wear for Women */}
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f7f5ff] to-[#fdf2f8] px-4 py-12 md:px-8 md:py-16">

          <div className="pointer-events-none absolute -left-32 top-32 h-80 w-80 rounded-full bg-pink-300/10 blur-[110px]" />

          <div className="relative z-10 mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-8 text-center md:mb-12">
              <span className="mb-3 inline-flex items-center rounded-full border border-purple-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-purple-600 shadow-sm">
                Explore Collection
              </span>

              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
                Top Wear{" "}
                <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 bg-clip-text text-transparent">
                  for Women
                </span>
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
                Refresh your wardrobe with styles designed to make you stand out.
              </p>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500" />
            </div>

            {/* Product Grid */}
            <div className="rounded-3xl border border-white/80 bg-white/65 p-3 shadow-[0_20px_60px_rgba(124,58,237,0.07)] backdrop-blur-sm md:p-6">
              <ProductGrid
                products={products}
                loading={loading}
                error={error}
              />
            </div>

          </div>
        </section>

        {/* Featured Collection */}
        <section className="relative bg-gradient-to-b from-[#f5f3ff] via-white to-[#f5f3ff] py-10 md:py-14">
          <FeaturedCollection />
        </section>

        {/* Features Section */}
        <section className="relative bg-gradient-to-br from-[#f5f3ff] via-[#faf9ff] to-[#fce7f3]/40 py-10 md:py-14">
          <FeaturesSection />
        </section>

      </div>
    </main>
  );
};

export default Home;