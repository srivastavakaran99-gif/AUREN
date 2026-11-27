// import { Link } from "react-router-dom";
// import heroImg from "../../assets/rabbit-hero.webp";

// const Hero = () => {
//   return (
//     <section className="relative">
//       <img
//         src={heroImg}
//         alt="Unique Collection"
//         className="w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover"
//       />
//       <div className="absolute inset-0 g-black/5 flex items-center justify-center">
//         <div className="text-center text-white p-6">
//           <h1 className="text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4">
//             Vacation <br /> Ready
//           </h1>
//           <p className="text-sm tracking-tighter md:text-lg mb-6">
//             Explore our vacation-ready outfits with fast worldwide shippping.
//           </p>
//           <Link
//             to="#"
//             className="bg-white text-gray-950 px-6 py-2 rounded-sm text-lg"
//           >
//             Shop Now
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import { Link } from "react-router-dom";
import heroImg from "../../assets/rabbit-hero.webp";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gray-950">

      {/* Hero Image */}
      <div className="relative h-[550px] sm:h-[650px] lg:h-[750px] overflow-hidden">

        <img
          src={heroImg}
          alt="AUREN Vacation Collection"
          className="absolute inset-0 w-full h-full object-cover object-center scale-100 hover:scale-105 transition-transform duration-[2000ms] ease-out"
        />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-gray-900/50 to-gray-950/20"></div>

        {/* Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-gray-950/10"></div>

        {/* Decorative Gradient Light */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/30 rounded-full blur-[120px]"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]"></div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

          <div className="max-w-3xl text-white auren-fade-up">

            {/* Small Label */}
            <div className="inline-flex items-center gap-3 mb-7 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">

              <span className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_12px_#ec4899]"></span>

              <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-white/90">
                Discover The New Collection
              </span>

            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95] mb-7">

              Vacation

              <br />

              <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Ready.
              </span>

            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed max-w-xl mb-10">
              Discover effortless style with our vacation-ready outfits.
              Explore timeless fashion, fresh collections and looks
              designed to make every moment memorable.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4">

              <Link
                to="#"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-[length:200%_200%] hover:bg-right text-white font-bold shadow-xl shadow-indigo-900/40 hover:shadow-purple-500/40 hover:-translate-y-1 active:scale-95 transition-all duration-500"
              >
                Shop Collection

                <span className="text-xl group-hover:translate-x-2 transition-transform duration-300">
                  →
                </span>
              </Link>

              <Link
                to="/collections/all"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/40 bg-white/10 backdrop-blur-md text-white font-semibold hover:bg-white hover:text-gray-900 hover:border-white hover:-translate-y-1 transition-all duration-300"
              >
                Explore More
              </Link>

            </div>

            {/* Bottom Highlights */}
            <div className="flex flex-wrap gap-8 sm:gap-12 mt-14 pt-7 border-t border-white/20">

              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  Premium
                </h3>
                <p className="text-xs text-gray-300 mt-1 tracking-wider">
                  QUALITY FASHION
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  Modern
                </h3>
                <p className="text-xs text-gray-300 mt-1 tracking-wider">
                  EVERYDAY STYLE
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  Unique
                </h3>
                <p className="text-xs text-gray-300 mt-1 tracking-wider">
                  FRESH COLLECTIONS
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;