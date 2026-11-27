// import { Link } from "react-router-dom";
// import { useCurrency } from "../../context/CurrencyContext";
// import { formatCurrency } from "../../utils/currency";

// const ProductGrid = ({ products, loading, error }) => {


// const { currency } = useCurrency();

// if (loading) {
//     return <p>Loading...</p>;
// }

// if (error) {
//     return <p>Error: {error}</p>;
// }

// if (!currency) {
//     return <p>Loading currency...</p>;
// }

// return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

//         {products.map((product) => (

//             <Link
//                 key={product._id}
//                 to={`/product/${product._id}`}
//                 className="block"
//             >

//                 <div className="bg-white p-4 rounded-lg">

//                     <div className="w-full h-69 mb-4">

//                         <img
//                             src={product.images[0].url}
//                             alt={product.images[0].altText || product.name}
//                             className="w-full h-full object-cover rounded-lg"
//                         />

//                     </div>

//                     <h3 className="text-sm mb-2">
//                         {product.name}
//                     </h3>

//                     <p className="text-gray-500 font-medium text-sm tracking-tighter">
//                         {formatCurrency(product.price, currency)}
//                     </p>

//                 </div>

//             </Link>

//         ))}

//     </div>
// );


// };

// export default ProductGrid;
import { Link } from "react-router-dom";
import { useCurrency } from "../../context/CurrencyContext";
import { formatCurrency } from "../../utils/currency";
import { HiArrowUpRight } from "react-icons/hi2";

const ProductGrid = ({ products, loading, error }) => {
  const { currency } = useCurrency();

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="animate-pulse">
            <div className="aspect-[3/4] rounded-2xl bg-gray-200" />
            <div className="h-4 bg-gray-200 rounded mt-4 w-3/4" />
            <div className="h-4 bg-gray-200 rounded mt-3 w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-500 py-10">
        Error: {error}
      </p>
    );
  }

  if (!currency) {
    return (
      <p className="text-center text-gray-500 py-10">
        Loading currency...
      </p>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">
          No products found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
      {products.map((product) => (
        <Link
          key={product._id}
          to={`/product/${product._id}`}
          className="group block"
        >
          {/* Product Image */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100 shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:shadow-purple-200/50">

            {product.images?.[0]?.url ? (
              <img
                src={product.images[0].url}
                alt={product.images[0].altText || product.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No Image Available
              </div>
            )}

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* View Product Button */}
            <div className="absolute bottom-5 left-0 right-0 flex justify-center translate-y-5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="flex items-center gap-2 bg-white/95 backdrop-blur-md text-gray-900 px-5 py-3 rounded-full text-sm font-semibold shadow-xl">
                View Product
                <HiArrowUpRight className="text-lg" />
              </span>
            </div>

            {/* Top Corner Label */}
            <div className="absolute top-4 left-4">
              <span className="bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-2 rounded-full shadow-sm">
                Auren Collection
              </span>
            </div>
          </div>

          {/* Product Information */}
          <div className="pt-4 px-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm md:text-base font-semibold text-gray-800 group-hover:text-violet-700 transition-colors duration-300">
                {product.name}
              </h3>

              <HiArrowUpRight className="text-gray-400 text-lg shrink-0 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
            </div>

            <div className="flex items-center justify-between mt-2">
              <p className="text-sm font-bold auren-gradient-text">
                {formatCurrency(product.price, currency)}
              </p>

              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">
                Premium Wear
              </span>
            </div>

            <div className="h-[2px] w-0 group-hover:w-full auren-gradient mt-3 rounded-full transition-all duration-500" />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductGrid;
