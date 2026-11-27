// import { useEffect, useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import { useCurrency } from "../../context/CurrencyContext";

// const categories = ["Top Wear", "Bottom Wear"];

// const colors = [
// "Black",
// "White",
// "Red",
// "Blue",
// "Green",
// "Yellow",
// "Pink",
// "Purple",
// "Orange",
// "Brown",
// "Grey",
// "Beige",
// "Navy Blue",
// ];

// const colorMap = {
// "Navy Blue": "#000080",
// };

// const sizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

// const materials = [
// "Cotton",
// "Polyester",
// "Wool",
// "Linen",
// "Denim",
// "Leather",
// "Silk",
// "Nylon",
// "Rayon",
// "Velvet",
// ];

// const brands = [
// "Nike",
// "Adidas",
// "Puma",
// "Levi's",
// "H&M",
// "Zara",
// "Uniqlo",
// "Tommy Hilfiger",
// "Calvin Klein",
// "Gucci",
// ];

// const genders = ["Men", "Women"];

// const FilterSidebar = () => {
// const [searchParams, setSearchParams] = useSearchParams();

// // Get selected currency from CurrencyContext
// const { currency } = useCurrency();

// // Currency symbol according to navbar selection
// const currencySymbol = currency === "INR" ? "₹" : "$";

// const [priceRange, setPriceRange] = useState([0, 500000]);

// const [filter, setFilters] = useState({
// category: "",
// gender: "",
// color: "",
// size: [],
// material: [],
// brand: [],
// minPrice: "",
// maxPrice: "",
// });

// // ----------------------------------------
// // UPDATE URL PARAMETERS
// // ----------------------------------------

// const updateURLParams = (newFilter) => {
// const params = new URLSearchParams(searchParams);


// const filterKeys = [
//   "category",
//   "gender",
//   "color",
//   "size",
//   "material",
//   "brand",
//   "minPrice",
//   "maxPrice",
// ];

// // Remove old filter parameters first

// filterKeys.forEach((key) => {
//   params.delete(key);
// });

// // Add updated filter parameters

// Object.entries(newFilter).forEach(([key, value]) => {
//   if (Array.isArray(value)) {
//     if (value.length > 0) {
//       params.set(key, value.join(","));
//     }
//   } else if (
//     value !== "" &&
//     value !== null &&
//     value !== undefined
//   ) {
//     params.set(key, value);
//   }
// });

// // Reset pagination after filter changes

// params.delete("page");

// setSearchParams(params);


// };

// // ----------------------------------------
// // HANDLE FILTER CHANGE
// // ----------------------------------------

// const handleFilterChange = (e) => {
// const { name, value, checked, type } = e.target;


// const newFilter = { ...filter };

// if (type === "checkbox") {
//   if (checked) {
//     newFilter[name] = [
//       ...(newFilter[name] || []),
//       value,
//     ];
//   } else {
//     newFilter[name] = newFilter[name].filter(
//       (item) => item !== value
//     );
//   }
// } else {
//   newFilter[name] = value;
// }

// setFilters(newFilter);
// updateURLParams(newFilter);


// };

// // ----------------------------------------
// // HANDLE PRICE CHANGE
// // ----------------------------------------

// const handlePriceChange = (e) => {
// const newPrice = Number(e.target.value);


// setPriceRange([0, newPrice]);

// const newFilters = {
//   ...filter,
//   minPrice: "",
//   maxPrice: String(newPrice),
// };

// setFilters(newFilters);
// updateURLParams(newFilters);


// };

// // ----------------------------------------
// // READ FILTERS FROM URL
// // ----------------------------------------

// useEffect(() => {
// const maxPrice = searchParams.get("maxPrice") || "";


// setFilters({
//   category: searchParams.get("category") || "",
//   gender: searchParams.get("gender") || "",
//   color: searchParams.get("color") || "",

//   size: searchParams.get("size")
//     ? searchParams.get("size").split(",")
//     : [],

//   material: searchParams.get("material")
//     ? searchParams.get("material").split(",")
//     : [],

//   brand: searchParams.get("brand")
//     ? searchParams.get("brand").split(",")
//     : [],

//   minPrice: searchParams.get("minPrice") || "",
//   maxPrice,
// });

// setPriceRange([
//   0,
//   maxPrice !== "" ? Number(maxPrice) : 500000,
// ]);


// }, [searchParams]);

// // ----------------------------------------
// // JSX
// // ----------------------------------------

// return ( <div className="p-4"> <h3 className="text-xl font-medium text-gray-800 mb-4">
// Filter </h3>


//   {/* Category Filter */}

//   <div className="mb-6">
//     <label className="block text-gray-600 font-medium mb-2">
//       Category
//     </label>

//     {categories.map((category) => (
//       <div key={category} className="flex items-center mb-1">
//         <input
//           type="radio"
//           name="category"
//           value={category}
//           onChange={handleFilterChange}
//           checked={filter.category === category}
//           className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//         />

//         <span className="text-gray-700">{category}</span>
//       </div>
//     ))}
//   </div>

//   {/* Gender Filter */}

//   <div className="mb-6">
//     <label className="block text-gray-600 font-medium mb-2">
//       Gender
//     </label>

//     {genders.map((gender) => (
//       <div key={gender} className="flex items-center mb-1">
//         <input
//           type="radio"
//           name="gender"
//           value={gender}
//           onChange={handleFilterChange}
//           checked={filter.gender === gender}
//           className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//         />

//         <span className="text-gray-700">{gender}</span>
//       </div>
//     ))}
//   </div>

//   {/* Color Filter */}

//   <div className="mb-6">
//     <label className="block text-gray-600 font-medium mb-2">
//       Color
//     </label>

//     <div className="flex flex-wrap gap-2">
//       {colors.map((color) => (
//         <button
//           key={color}
//           type="button"
//           name="color"
//           value={color}
//           title={color}
//           aria-label={color}
//           onClick={handleFilterChange}
//           className={`w-8 h-8 rounded-full border border-gray-300 cursor-pointer transition hover:scale-105 ${
//             filter.color === color
//               ? "ring-2 ring-blue-500"
//               : ""
//           }`}
//           style={{
//             backgroundColor:
//               colorMap[color] || color.toLowerCase(),
//           }}
//         />
//       ))}
//     </div>
//   </div>

//   {/* Size Filter */}

//   <div className="mb-6">
//     <label className="block text-gray-600 font-medium mb-2">
//       Size
//     </label>

//     {sizes.map((size) => (
//       <div key={size} className="flex items-center mb-1">
//         <input
//           type="checkbox"
//           name="size"
//           value={size}
//           onChange={handleFilterChange}
//           checked={filter.size.includes(size)}
//           className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//         />

//         <span className="text-gray-700">{size}</span>
//       </div>
//     ))}
//   </div>

//   {/* Material Filter */}

//   <div className="mb-6">
//     <label className="block text-gray-600 font-medium mb-2">
//       Material
//     </label>

//     {materials.map((material) => (
//       <div key={material} className="flex items-center mb-1">
//         <input
//           type="checkbox"
//           name="material"
//           value={material}
//           onChange={handleFilterChange}
//           checked={filter.material.includes(material)}
//           className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//         />

//         <span className="text-gray-700">{material}</span>
//       </div>
//     ))}
//   </div>

//   {/* Brand Filter */}

//   <div className="mb-6">
//     <label className="block text-gray-600 font-medium mb-2">
//       Brand
//     </label>

//     {brands.map((brand) => (
//       <div key={brand} className="flex items-center mb-1">
//         <input
//           type="checkbox"
//           name="brand"
//           value={brand}
//           onChange={handleFilterChange}
//           checked={filter.brand.includes(brand)}
//           className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//         />

//         <span className="text-gray-700">{brand}</span>
//       </div>
//     ))}
//   </div>

//   {/* Price Range Filter */}

//   <div className="mb-8">
//     <label className="block text-gray-600 font-medium mb-2">
//       Price Range
//     </label>

//     <input
//       type="range"
//       name="priceRange"
//       min={0}
//       max={500000}
//       value={priceRange[1]}
//       onChange={handlePriceChange}
//       className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
//     />

//     <div className="flex justify-between text-gray-600 mt-2">
//       <span>{currencySymbol}0</span>

//       <span>
//         {currencySymbol}
//         {priceRange[1].toLocaleString(
//           currency === "INR" ? "en-IN" : "en-US"
//         )}
//       </span>
//     </div>
//   </div>
// </div>


// );
// };

// export default FilterSidebar;
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCurrency } from "../../context/CurrencyContext";

import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineCheck,
  HiOutlineXMark,
} from "react-icons/hi2";

const categories = ["Top Wear", "Bottom Wear"];

const colors = [
  "Black", "White", "Red", "Blue", "Green", "Yellow",
  "Pink", "Purple", "Orange", "Brown", "Grey",
  "Beige", "Navy Blue",
];

const colorMap = {
  "Navy Blue": "#000080",
  Grey: "#808080",
  Beige: "#F5F5DC",
};

const sizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

const materials = [
  "Cotton", "Polyester", "Wool", "Linen", "Denim",
  "Leather", "Silk", "Nylon", "Rayon", "Velvet",
];

const brands = [
  "Nike", "Adidas", "Puma", "Levi's", "H&M",
  "Zara", "Uniqlo", "Tommy Hilfiger",
  "Calvin Klein", "Gucci",
];

const genders = ["Men", "Women"];

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { currency } = useCurrency();

  const currencySymbol = currency === "INR" ? "₹" : "$";
  const maxLimit = 500000;

  const [priceRange, setPriceRange] = useState([0, maxLimit]);

  const [filter, setFilters] = useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minPrice: "",
    maxPrice: "",
  });

  const updateURLParams = (newFilter) => {
    const params = new URLSearchParams(searchParams);

    const filterKeys = [
      "category",
      "gender",
      "color",
      "size",
      "material",
      "brand",
      "minPrice",
      "maxPrice",
    ];

    filterKeys.forEach((key) => params.delete(key));

    Object.entries(newFilter).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        if (value.length > 0) {
          params.set(key, value.join(","));
        }
      } else if (
        value !== "" &&
        value !== null &&
        value !== undefined
      ) {
        params.set(key, value);
      }
    });

    params.delete("page");
    setSearchParams(params);
  };

  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    const newFilter = { ...filter };

    if (type === "checkbox") {
      if (checked) {
        newFilter[name] = [...(newFilter[name] || []), value];
      } else {
        newFilter[name] = newFilter[name].filter(
          (item) => item !== value
        );
      }
    } else {
      newFilter[name] = value;
    }

    setFilters(newFilter);
    updateURLParams(newFilter);
  };

  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);

    setPriceRange([0, newPrice]);

    const newFilters = {
      ...filter,
      minPrice: "",
      maxPrice: String(newPrice),
    };

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  useEffect(() => {
    const maxPrice = searchParams.get("maxPrice") || "";

    setFilters({
      category: searchParams.get("category") || "",
      gender: searchParams.get("gender") || "",
      color: searchParams.get("color") || "",
      size: searchParams.get("size")
        ? searchParams.get("size").split(",")
        : [],
      material: searchParams.get("material")
        ? searchParams.get("material").split(",")
        : [],
      brand: searchParams.get("brand")
        ? searchParams.get("brand").split(",")
        : [],
      minPrice: searchParams.get("minPrice") || "",
      maxPrice,
    });

    setPriceRange([
      0,
      maxPrice !== "" ? Number(maxPrice) : maxLimit,
    ]);
  }, [searchParams]);

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams);

    [
      "category",
      "gender",
      "color",
      "size",
      "material",
      "brand",
      "minPrice",
      "maxPrice",
      "page",
    ].forEach((key) => params.delete(key));

    setSearchParams(params);
    setPriceRange([0, maxLimit]);
  };

  const activeFilters = [
    filter.category,
    filter.gender,
    filter.color,
    ...filter.size,
    ...filter.material,
    ...filter.brand,
    filter.maxPrice && Number(filter.maxPrice) < maxLimit
      ? "Price"
      : "",
  ].filter(Boolean);

  const SectionHeading = ({ children }) => (
    <h4 className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-gray-800">
      {children}
    </h4>
  );

  const Option = ({
    name,
    value,
    checked,
    type = "checkbox",
  }) => (
    <label className="group flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 transition-all duration-200 hover:bg-indigo-100/60">
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={handleFilterChange}
        className="h-4 w-4 cursor-pointer accent-indigo-600"
      />

      <span className="text-sm font-medium text-gray-600 transition-colors group-hover:text-indigo-700">
        {value}
      </span>
    </label>
  );

  return (
    <aside className="relative w-full overflow-hidden rounded-2xl border border-indigo-100/80 bg-gradient-to-br from-white via-[#faf9ff] to-[#f1edff] shadow-[0_12px_40px_rgba(79,70,229,0.10)] transition-shadow duration-300 hover:shadow-[0_16px_45px_rgba(79,70,229,0.14)]">

      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-800 px-5 py-5">
        <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10 blur-xl" />
        <div className="absolute -bottom-12 left-10 h-24 w-24 rounded-full bg-pink-400/20 blur-2xl" />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur">
              <HiOutlineAdjustmentsHorizontal className="text-xl" />
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-white">
                Filters
              </h3>

              <p className="text-xs text-indigo-100">
                Refine your style
              </p>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-indigo-700 shadow-md">
              {activeFilters.length} Active
            </span>
          )}
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-5">

        {/* Clear Filters */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-400">
            {activeFilters.length} filters applied
          </span>

          <button
            type="button"
            onClick={clearFilters}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-bold text-indigo-600 transition-all hover:bg-indigo-100 hover:text-purple-700"
          >
            <HiOutlineXMark className="text-sm" />
            Clear All
          </button>
        </div>

        {/* Category */}
        <section className="rounded-xl border border-white bg-white/65 p-3 shadow-sm">
          <SectionHeading>Category</SectionHeading>

          <div className="space-y-1">
            {categories.map((category) => (
              <Option
                key={category}
                name="category"
                value={category}
                type="radio"
                checked={filter.category === category}
              />
            ))}
          </div>
        </section>

        {/* Gender */}
        <section className="rounded-xl border border-white bg-white/65 p-3 shadow-sm">
          <SectionHeading>Gender</SectionHeading>

          <div className="space-y-1">
            {genders.map((gender) => (
              <Option
                key={gender}
                name="gender"
                value={gender}
                type="radio"
                checked={filter.gender === gender}
              />
            ))}
          </div>
        </section>

        {/* Color */}
        <section className="rounded-xl border border-white bg-white/65 p-3 shadow-sm">
          <SectionHeading>Color</SectionHeading>

          <div className="flex flex-wrap gap-3">
            {colors.map((color) => {
              const selected = filter.color === color;

              return (
                <button
                  key={color}
                  type="button"
                  name="color"
                  value={color}
                  title={color}
                  aria-label={color}
                  onClick={() =>
                    handleFilterChange({
                      target: {
                        name: "color",
                        value: color,
                        type: "radio",
                      },
                    })
                  }
                  className={`group relative flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 hover:scale-110 ${
                    selected
                      ? "ring-2 ring-indigo-600 ring-offset-2"
                      : "ring-1 ring-gray-200"
                  }`}
                  style={{
                    backgroundColor:
                      colorMap[color] || color.toLowerCase(),
                  }}
                >
                  {selected && (
                    <HiOutlineCheck
                      className={`text-base ${
                        ["White", "Yellow", "Beige"].includes(color)
                          ? "text-gray-900"
                          : "text-white"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-xs font-medium text-gray-400">
            {filter.color || "Select a color"}
          </p>
        </section>

        {/* Size */}
        <section className="rounded-xl border border-white bg-white/65 p-3 shadow-sm">
          <SectionHeading>Size</SectionHeading>

          <div className="grid grid-cols-4 gap-2">
            {sizes.map((size) => {
              const selected = filter.size.includes(size);

              return (
                <label key={size} className="cursor-pointer">
                  <input
                    type="checkbox"
                    name="size"
                    value={size}
                    checked={selected}
                    onChange={handleFilterChange}
                    className="peer sr-only"
                  />

                  <span className="flex h-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-600 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50 peer-checked:border-indigo-600 peer-checked:bg-gradient-to-r peer-checked:from-indigo-600 peer-checked:to-violet-600 peer-checked:text-white peer-checked:shadow-md peer-checked:shadow-indigo-200">
                    {size}
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        {/* Material */}
        <section className="rounded-xl border border-white bg-white/65 p-3 shadow-sm">
          <SectionHeading>Material</SectionHeading>

          <div className="space-y-1">
            {materials.map((material) => (
              <Option
                key={material}
                name="material"
                value={material}
                checked={filter.material.includes(material)}
              />
            ))}
          </div>
        </section>

        {/* Brand */}
        <section className="rounded-xl border border-white bg-white/65 p-3 shadow-sm">
          <SectionHeading>Brand</SectionHeading>

          <div className="space-y-1">
            {brands.map((brand) => (
              <Option
                key={brand}
                name="brand"
                value={brand}
                checked={filter.brand.includes(brand)}
              />
            ))}
          </div>
        </section>

        {/* Price Range */}
        <section className="rounded-xl border border-white bg-white/65 p-3 shadow-sm">
          <SectionHeading>Price Range</SectionHeading>

          <div className="mb-4 rounded-xl border border-indigo-100/70 bg-gradient-to-br from-indigo-50 via-violet-50 to-purple-50 p-3">
            <p className="text-xs font-semibold text-gray-500">
              Maximum price
            </p>

            <p className="mt-1 text-xl font-extrabold text-indigo-700">
              {currencySymbol}
              {priceRange[1].toLocaleString(
                currency === "INR" ? "en-IN" : "en-US"
              )}
            </p>
          </div>

          <input
            type="range"
            name="priceRange"
            min={0}
            max={maxLimit}
            step={1000}
            value={priceRange[1]}
            onChange={handlePriceChange}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gradient-to-r from-indigo-200 to-purple-200 accent-indigo-600"
          />

          <div className="mt-3 flex justify-between text-xs font-semibold text-gray-500">
            <span>{currencySymbol}0</span>

            <span>
              {currencySymbol}
              {maxLimit.toLocaleString(
                currency === "INR" ? "en-IN" : "en-US"
              )}
            </span>
          </div>
        </section>

        {/* Bottom Info */}
        <div className="rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-violet-50 to-purple-50 p-3">
          <p className="text-center text-xs font-medium leading-relaxed text-indigo-700">
            Find the perfect style with filters tailored to your preferences.
          </p>
        </div>

      </div>
    </aside>
  );
};

export default FilterSidebar;