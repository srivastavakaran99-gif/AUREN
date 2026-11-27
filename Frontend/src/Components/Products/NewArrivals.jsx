// import { useEffect, useRef, useState } from "react";
// import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
// import { Link } from "react-router-dom";
// import axios from "axios";

// const NewArrivals = () => {
//   const scrollRef = useRef(null);
//   const [isDragging, setIsDragging] = useState(false);
//   const [startX, setStartX] = useState(0);
//   const [scrollLeft, setScrollLeft] = useState(false);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);
//   const [newArrivals, setNewArrivals] = useState([]);

//   useEffect(()=> {
//     const fetchNewArrivals = async ()=>{
//       try {
//         const response = await axios.get(
//           `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
//         )
//         setNewArrivals(response.data)
//       } catch (error) {
//         console.error(error)
//       }
//     }
//     fetchNewArrivals()
//   },[])

//   const handleMouseDown = (e) => {
//     setIsDragging(true);
//     setStartX(e.pageX - scrollRef.current.offsetLeft);
//     setScrollLeft(scrollRef.current.scrollLeft);
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging) return;
//     const x = e.pageX - scrollRef.current.offsetLeft;
//     const walk = x - startX;
//     scrollRef.current.scrollLeft = scrollLeft - walk;
//   };

//   const handleMouseUpOrLeave = (e) => {
//     setIsDragging(false);
//   };

//   const scroll = (direction) => {
//     const scrollAmount = direction === "left" ? -300 : 300;

//     scrollRef.current?.scrollBy({
//       left: scrollAmount,
//       behavior: "smooth",
//     });
//   };

//   const updateScrollButtons = () => {
//     const container = scrollRef.current;

//     if (!container) return;

//     const leftScroll = container.scrollLeft;

//     // Check whether there is still some content on the left
//     const leftScrollable = leftScroll > 1;

//     // Check whether there is still some content on the right
//     const rightScrollable =
//       leftScroll + container.clientWidth < container.scrollWidth - 1;

//     setCanScrollLeft(leftScrollable);
//     setCanScrollRight(rightScrollable);
//   };

//   useEffect(() => {
//     const container = scrollRef.current;

//     if (!container) return;

//     container.addEventListener("scroll", updateScrollButtons);

//     // Initial check
//     updateScrollButtons();

//     return () => {
//       container.removeEventListener("scroll", updateScrollButtons);
//     };
//   }, [newArrivals]);

//   return (
//     <section className="py-16 px-4 lg:px-0">
//       <div className="container mx-auto text-center mb-14 relative">
//         <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>

//         <p className="text-lg text-gray-600 mb-8">
//           Discover the latest stylish straight off the runway, freshly added to
//           keep your wardrobe on the cutting edge of fashion
//         </p>

//         {/* Navigation Buttons */}
//         <div className="absolute right-0 bottom-[-50px] flex space-x-2">
//           {/* Left Button */}
//           <button
//             onClick={() => scroll("left")}
//             disabled={!canScrollLeft}
//             className={`p-2 rounded border ${
//               canScrollLeft
//                 ? "bg-white text-black"
//                 : "bg-gray-200 text-gray-400 cursor-not-allowed"
//             }`}
//           >
//             <FiChevronLeft className="text-2xl" />
//           </button>

//           {/* Right Button */}
//           <button
//             onClick={() => scroll("right")}
//             disabled={!canScrollRight}
//             className={`p-2 rounded border ${
//               canScrollRight
//                 ? "bg-white text-black"
//                 : "bg-gray-200 text-gray-400 cursor-not-allowed"
//             }`}
//           >
//             <FiChevronRight className="text-2xl" />
//           </button>
//         </div>
//       </div>

//       {/* Products Slider */}
//       <div
//         ref={scrollRef}
//         className={`container mx-auto overflow-x-scroll flex space-x-6 relative ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
//         onMouseDown={handleMouseDown}
//         onMouseMove={handleMouseMove}
//         onMouseUp={handleMouseUpOrLeave}
//         onMouseLeave={handleMouseUpOrLeave}
//       >
//         {newArrivals.map((product) => (
//           <div
//             key={product._id}
//             className="min-w-[100%] sm:min-w-[50%] lg:min-w-[30%] relative"
//           >
//             <img
//               src={product.images[0]?.url}
//               alt={product.images[0]?.altText || product.name}
//               className="w-full h-[500px] object-cover rounded-lg"
//               draggable="false"
//             />

//             <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md text-white p-4 rounded-b-lg">
//               <Link to={`/product/${product._id}`} className="block">
//                 <h4 className="font-medium">{product.name}</h4>

//                 <p className="mt-1">${product.price}</p>
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default NewArrivals;
import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import axios from "axios";
import { useCurrency } from "../../context/CurrencyContext";
import { formatCurrency } from "../../utils/currency";

const NewArrivals = () => {
  const scrollRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  const { currency } = useCurrency();

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
        );

        setNewArrivals(response.data);
      } catch (error) {
        console.error("Error fetching new arrivals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivals();
  }, []);

  // Update slider navigation buttons
  const updateScrollButtons = () => {
    const container = scrollRef.current;

    if (!container) return;

    const leftScroll = container.scrollLeft;

    setCanScrollLeft(leftScroll > 1);

    setCanScrollRight(
      leftScroll + container.clientWidth < container.scrollWidth - 1
    );
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    container.addEventListener("scroll", updateScrollButtons);

    updateScrollButtons();

    return () => {
      container.removeEventListener("scroll", updateScrollButtons);
    };
  }, [newArrivals]);

  // Mouse drag functionality
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;

    const container = scrollRef.current;

    if (!container) return;

    setIsDragging(true);
    setHasDragged(false);

    setStartX(e.pageX);
    setScrollLeft(container.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollRef.current) return;

    const walk = e.pageX - startX;

    if (Math.abs(walk) > 5) {
      setHasDragged(true);
    }

    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Prevent navigation when user has dragged the slider
  const handleProductClick = (e) => {
    if (hasDragged) {
      e.preventDefault();
      setHasDragged(false);
    }
  };

  // Slider navigation
  const scroll = (direction) => {
    const container = scrollRef.current;

    if (!container) return;

    const scrollAmount = container.clientWidth * 0.75;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-gray-950 via-[#17112b] to-[#24113d]">

      {/* Background Decorative Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-purple-300 mb-5">
              <span className="w-8 h-[1px] bg-gradient-to-r from-purple-400 to-pink-400" />
              Fresh Styles
            </span>

            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
              Explore New
              <span className="block bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Arrivals.
              </span>
            </h2>

            <p className="text-gray-400 text-sm md:text-base leading-7 mt-5 max-w-xl">
              Discover the latest styles, carefully selected to bring a fresh
              perspective to your wardrobe. Find your next favourite look.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? "border-white/30 text-white hover:bg-white hover:text-gray-950 hover:scale-110"
                  : "border-white/10 text-gray-600 cursor-not-allowed"
              }`}
            >
              <FiChevronLeft className="text-2xl" />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? "border-white/30 text-white hover:bg-white hover:text-gray-950 hover:scale-110"
                  : "border-white/10 text-gray-600 cursor-not-allowed"
              }`}
            >
              <FiChevronRight className="text-2xl" />
            </button>

          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex gap-6 overflow-hidden">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="min-w-[85%] sm:min-w-[48%] lg:min-w-[31%] h-[420px] rounded-3xl bg-white/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && newArrivals.length === 0 && (
          <p className="text-center text-gray-400 py-16">
            No new arrivals available right now.
          </p>
        )}

        {/* Products Slider */}
        {!loading && newArrivals.length > 0 && (
          <div
            ref={scrollRef}
            className={`flex gap-6 overflow-x-auto pb-5 scrollbar-hide select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
          >
            {newArrivals.map((product, index) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                onClick={handleProductClick}
                draggable="false"
                className="group relative min-w-[85%] sm:min-w-[48%] lg:min-w-[31%] h-[430px] md:h-[500px] rounded-3xl overflow-hidden bg-gray-800 shadow-2xl shadow-black/20"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >

                {/* Product Image */}
                {product.images?.[0]?.url ? (
                  <img
                    src={product.images[0].url}
                    alt={product.images[0].altText || product.name}
                    draggable="false"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    No Image Available
                  </div>
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Top Badge */}
                <div className="absolute top-5 left-5">
                  <span className="bg-white/15 backdrop-blur-xl border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full">
                    New Arrival
                  </span>
                </div>

                {/* Product Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">

                  <div className="flex items-end justify-between gap-4">

                    <div>
                      <p className="text-purple-300 text-xs uppercase tracking-[0.2em] font-semibold mb-3">
                        Auren Collection
                      </p>

                      <h3 className="text-white text-xl md:text-2xl font-bold tracking-tight group-hover:text-purple-200 transition-colors duration-300">
                        {product.name}
                      </h3>

                      {currency && (
                        <p className="text-white/80 font-semibold mt-3">
                          {formatCurrency(product.price, currency)}
                        </p>
                      )}
                    </div>

                    <div className="w-12 h-12 shrink-0 rounded-full bg-white text-gray-950 flex items-center justify-center transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:to-purple-500 group-hover:text-white group-hover:rotate-45 group-hover:scale-110">
                      <HiArrowUpRight className="text-xl" />
                    </div>

                  </div>

                  <div className="h-[2px] w-0 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mt-5 group-hover:w-full transition-all duration-700" />

                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Bottom Label */}
        <div className="flex items-center justify-between border-t border-white/10 mt-8 pt-6">
          <p className="text-gray-500 text-xs uppercase tracking-[0.2em]">
            Designed for your everyday style
          </p>

          <p className="text-purple-300 text-xs font-semibold tracking-widest">
            AUREN ®
          </p>
        </div>

      </div>
    </section>
  );
};

export default NewArrivals;