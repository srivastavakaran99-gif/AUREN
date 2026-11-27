// import { Link } from "react-router-dom";
// import featured from "../../assets/featured.webp";
// const FeaturedCollection = () => {
//   return (
//     <section className="py-16 px-4 lg:px-0">
//       <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center bg-green-50 rounded-3xl">
//         {/* Left Container  */}
//         <div className="lg:w-1/2 p-8 text-center lg:text-left">
//           <h2 className="text-lg font-semibold text-gray-700 mb-2">
//             Comfort and Style
//           </h2>
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             Apparel made for everyday life.
//           </h2>
//           <p className="text-lg text-gray-600 mb-6">
//             Discover high-quality , comfort that effortly blends fashion and
//             function. Designed to make you look and feel great every day.
//           </p>
//           <Link
//             to="/collection/all"
//             className="bg-black text-white px-6 py-3 rounded-lg text-lg"
//           >
//             Shop Now
//           </Link>
//         </div>
//         {/* Right Conatiner  */}
//         <div className="lg:w-1/2">
//           <img
//             src={featured}
//             alt="Featured Collection"
//             className="w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturedCollection;
import { Link } from "react-router-dom";
import featured from "../../assets/featured.webp";
import { HiArrowUpRight } from "react-icons/hi2";

const FeaturedCollection = () => {
  return (
    <section className="relative py-20 md:py-28 px-5 md:px-8 overflow-hidden bg-white">

      <div className="max-w-7xl mx-auto">

        <div className="relative grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#17112b] via-[#241544] to-[#35205a] shadow-2xl shadow-purple-200/50">

          {/* Background Effects */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-indigo-500/20 blur-[110px] rounded-full pointer-events-none" />

          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/10 blur-[120px] rounded-full pointer-events-none" />

          {/* Left Content */}
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:p-16 xl:p-20 text-center lg:text-left order-2 lg:order-1">

            <span className="inline-flex items-center justify-center lg:justify-start gap-3 text-xs font-bold uppercase tracking-[0.25em] text-purple-300 mb-7">
              <span className="w-8 h-[2px] bg-gradient-to-r from-indigo-400 to-pink-400 rounded-full" />
              Auren Exclusive
            </span>

            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white leading-[1.12] tracking-tight">
              Comfort Meets
              <span className="block mt-2 bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Style.
              </span>
            </h2>

            <p className="text-gray-300 text-sm sm:text-base leading-8 mt-7 max-w-lg mx-auto lg:mx-0">
              Apparel made for everyday life. Discover premium-quality
              fashion that effortlessly blends comfort, elegance and
              functionality. Designed to make you look and feel great,
              every single day.
            </p>

            {/* Feature Highlights */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">

              <span className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs tracking-wide backdrop-blur-md">
                Premium Quality
              </span>

              <span className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs tracking-wide backdrop-blur-md">
                Modern Designs
              </span>

              <span className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs tracking-wide backdrop-blur-md">
                Everyday Comfort
              </span>

            </div>

            {/* CTA */}
            <div className="mt-10 flex justify-center lg:justify-start">

              <Link
                to="/collections/all"
                className="group inline-flex items-center gap-5 px-7 py-4 rounded-full bg-gradient-to-r from-indigo-500 via-violet-600 to-purple-600 text-white text-sm font-bold shadow-xl shadow-purple-900/40 transition-all duration-300 hover:shadow-purple-500/40 hover:-translate-y-1 hover:scale-[1.02] active:scale-95"
              >
                Discover Collection

                <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-purple-700">
                  <HiArrowUpRight className="text-xl transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>

            </div>

            {/* Bottom Branding */}
            <div className="mt-12 pt-7 border-t border-white/10">
              <p className="text-gray-500 text-[10px] uppercase tracking-[0.3em]">
                AUREN — Wear Your Identity
              </p>
            </div>

          </div>

          {/* Right Image */}
          <div className="relative order-1 lg:order-2 min-h-[350px] sm:min-h-[450px] lg:min-h-[650px] overflow-hidden">

            <img
              src={featured}
              alt="Auren Featured Collection"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-110"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#17112b]/40 via-transparent to-purple-950/10 pointer-events-none" />

            {/* Floating Label */}
            <div className="absolute bottom-7 right-7 sm:bottom-10 sm:right-10">
              <div className="px-5 py-4 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/30 shadow-2xl">
                <p className="text-white text-[10px] uppercase tracking-[0.2em] font-semibold">
                  Designed For You
                </p>

                <p className="text-white text-lg font-bold mt-1">
                  Everyday Luxury.
                </p>
              </div>
            </div>

            {/* Decorative Border */}
            <div className="absolute inset-4 border border-white/20 rounded-2xl pointer-events-none" />

          </div>

        </div>

      </div>

    </section>
  );
};

export default FeaturedCollection;