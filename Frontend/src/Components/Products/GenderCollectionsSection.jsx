// import React from "react";
// import mensCollectionImage from "../../assets/mens-collection.webp";
// import womensCollectionImage from "../../assets/womens-collection.webp";
// import { Link } from "react-router-dom";
// const GenderCollectionsSection = () => {
//   return (
//     <section className="py-16 px-4 lg:px-0 ">
//       <div className="container mx-auto flex flex-col md:flex-row gap-8">
//         {/* womens collection  */}
//         <div className="relative flex-1">
//           <img
//             src={womensCollectionImage}
//             lat="womens's collection"
//             className="w-full h-[700px] object-cover"
//           />
//           <div className="absoulute bottom-8 left-8 bg-white bg-opacity-90 p-4">
//             <h2 className="text-2xl font-bold text-gray-900 mb-3">
//               Women's Collection
//             </h2>
//             <Link
//               to="/collections/all?gender=Women"
//               className="text-gray-900 underline"
//             >
//               Shop Now
//             </Link>
//           </div>
//         </div>
//         {/* Mens Collections  */}
//         <div className="relative flex-1">
//           <img
//             src={mensCollectionImage}
//             lat="mens's collection"
//             className="w-full h-[700px] object-cover"
//           />
//           <div className="absoulte bottom-8 left-8 bg-white bg-opacity-90 p-4">
//             <h2 className="text-2xl font-bold text-gray-900 mb-3">
//               Men's Collection
//             </h2>
//             <Link
//               to="/collections/all?gender=Men"
//               className="text-gray-900 underline"
//             >
//               Shop Now
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default GenderCollectionsSection;
import React from "react";

import mensCollectionImage from "../../assets/mens-collection.webp";
import womensCollectionImage from "../../assets/womens-collection.webp";

import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";

const GenderCollectionsSection = () => {
  return (
    <section className="relative py-20 md:py-28 px-5 md:px-8 overflow-hidden bg-gradient-to-b from-white via-purple-50/40 to-white">

      {/* Decorative Background */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-purple-200/30 blur-[100px] rounded-full pointer-events-none" />

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-indigo-200/30 blur-[110px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">

          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-violet-600 mb-4">
            <span className="w-7 h-[2px] auren-gradient rounded-full" />
            Find Your Style
            <span className="w-7 h-[2px] auren-gradient rounded-full" />
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Collections Made
            <span className="auren-gradient-text"> For You.</span>
          </h2>

          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto mt-5 leading-7">
            Explore collections designed to express your personality.
            Discover styles that make every moment special.
          </p>

        </div>

        {/* Collection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">

          {/* Women's Collection */}
          <div className="group relative h-[480px] sm:h-[580px] lg:h-[680px] overflow-hidden rounded-3xl bg-gray-200 shadow-lg shadow-purple-100/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-200/60">

            <img
              src={womensCollectionImage}
              alt="Women's Collection"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/15 to-transparent transition-all duration-500 group-hover:from-gray-950/90" />

            {/* Top Label */}
            <div className="absolute top-6 left-6">
              <span className="inline-block px-4 py-2 rounded-full bg-white/15 backdrop-blur-xl border border-white/30 text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                The Women's Edit
              </span>
            </div>

            {/* Collection Content */}
            <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">

              <p className="text-purple-200 text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                Elegance in Every Detail
              </p>

              <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-5">
                Women's
                <span className="block text-purple-200">
                  Collection.
                </span>
              </h3>

              <p className="text-white/75 text-sm leading-6 max-w-sm mb-7">
                Discover timeless fashion, modern silhouettes and
                styles that define your individuality.
              </p>

              <Link
                to="/collections/all?gender=Women"
                className="group/btn inline-flex items-center gap-4 bg-white text-gray-950 px-6 py-3.5 rounded-full text-sm font-bold shadow-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:shadow-purple-500/30 hover:-translate-y-1"
              >
                Explore Collection

                <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-300 group-hover/btn:bg-white/20">
                  <HiArrowUpRight className="text-lg transition-transform duration-300 group-hover/btn:rotate-45" />
                </span>
              </Link>

            </div>

            {/* Decorative Border */}
            <div className="absolute inset-3 rounded-2xl border border-white/0 group-hover:border-white/40 transition-all duration-700 pointer-events-none" />

          </div>

          {/* Men's Collection */}
          <div className="group relative h-[480px] sm:h-[580px] lg:h-[680px] overflow-hidden rounded-3xl bg-gray-200 shadow-lg shadow-indigo-100/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-200/60">

            <img
              src={mensCollectionImage}
              alt="Men's Collection"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/15 to-transparent transition-all duration-500 group-hover:from-gray-950/90" />

            {/* Top Label */}
            <div className="absolute top-6 left-6">
              <span className="inline-block px-4 py-2 rounded-full bg-white/15 backdrop-blur-xl border border-white/30 text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                The Men's Edit
              </span>
            </div>

            {/* Collection Content */}
            <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">

              <p className="text-indigo-200 text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                Confidence Meets Style
              </p>

              <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-5">
                Men's
                <span className="block text-indigo-200">
                  Collection.
                </span>
              </h3>

              <p className="text-white/75 text-sm leading-6 max-w-sm mb-7">
                Explore contemporary essentials, refined outfits
                and everyday styles made for you.
              </p>

              <Link
                to="/collections/all?gender=Men"
                className="group/btn inline-flex items-center gap-4 bg-white text-gray-950 px-6 py-3.5 rounded-full text-sm font-bold shadow-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:shadow-indigo-500/30 hover:-translate-y-1"
              >
                Explore Collection

                <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-300 group-hover/btn:bg-white/20">
                  <HiArrowUpRight className="text-lg transition-transform duration-300 group-hover/btn:rotate-45" />
                </span>
              </Link>

            </div>

            {/* Decorative Border */}
            <div className="absolute inset-3 rounded-2xl border border-white/0 group-hover:border-white/40 transition-all duration-700 pointer-events-none" />

          </div>

        </div>
      </div>
    </section>
  );
};

export default GenderCollectionsSection;