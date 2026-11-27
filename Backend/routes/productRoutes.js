import express from "express";
import Product from "../models/product.js";
import protect from "../middleware/authMiddleware.js";
import { admin } from "../middleware/authMiddleware.js";
const router = express.Router();
import searchAnalyzer from "../utils/searchAnalyzer.js";

//@route POST /api/products
//@desc Create a new Product
//@access Private/Admin
router.post("/", protect, admin, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight,
      sku,
      currency = "USD",
    } = req.body;
    const product = new Product({
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight,
      sku,
      user: req.user._id, //Reference to the admin user who creayed it
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

// @route   GET /api/products
// @desc    Get products using manual filters only
// @access  Public

router.get("/", async (req, res) => {
  try {
    // =========================================
    // 1. QUERY PARAMETERS
    // =========================================

    let {
      collection,
      size,
      gender,
      minPrice,
      maxPrice,
      sortBy,
      category,
      material,
      brands,
      color,
      sort,
      currency = "USD",
      page = 1,
      limit = 12,
    } = req.query;

    console.log("\n========== PRODUCT SEARCH ==========");
    console.log("RECEIVED QUERY:", req.query);

    // =========================================
    // 2. VALIDATION AND PAGINATION
    // =========================================

    currency = String(currency).toUpperCase();

    if (!["INR", "USD"].includes(currency)) {
      return res.status(400).json({
        success: false,
        message: "Invalid currency. Use INR or USD.",
      });
    }

    page = Math.max(1, Number(page) || 1);
    limit = Math.min(50, Math.max(1, Number(limit) || 12));

    const skip = (page - 1) * limit;

    // =========================================
    // 3. CONSTANTS
    // =========================================

    const EXCHANGE_RATE = 90;

    // All searchable text fields for Brand filter
    const BRAND_SEARCH_FIELDS = [
      "name",
      "description",
      "brand",
      "category",
      "masterCategory",
      "subCategory",
      "articleType",
      "gender",
      "material",
      "colors",
      "collections",
      "tags",
      "sku",
      "season",
      "usage",
    ];

    const CATEGORY_FIELDS = [
      "category",
      "masterCategory",
      "subCategory",
      "articleType",
      "name",
    ];

    const CATEGORY_MAPPING = {
      "Top Wear": ["Top Wear", "Topwear", "Tshirts", "Shirts"],

      "Bottom Wear": ["Bottom Wear", "Bottomwear", "Jeans", "Trousers"],
    };

    const CATEGORY_ALIASES = {
      shoes: [
        "shoes",
        "shoe",
        "footwear",
        "sneakers",
        "sneaker",
        "boots",
        "boot",
        "sandals",
        "sandal",
        "slippers",
        "slipper",
      ],
    };

    // =========================================
    // 4. HELPER FUNCTIONS
    // =========================================

    const escapeRegex = (value) => {
      return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    };

    const createRegex = (value, exact = false) => {
      const escapedValue = escapeRegex(value);

      return new RegExp(
        exact ? `^${escapedValue}$` : escapedValue,
        "i"
      );
    };

    const splitValues = (value) => {
      return String(value)
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    };

    const createCategoryCondition = (categoryValue) => {
      const mappedCategories = CATEGORY_MAPPING[categoryValue];

      if (mappedCategories) {
        return {
          $or: mappedCategories.map((item) => ({
            category: createRegex(item),
          })),
        };
      }

      return {
        $or: CATEGORY_FIELDS.map((field) => ({
          [field]: createRegex(categoryValue),
        })),
      };
    };

    const createPriceCondition = (value, operator) => {
      const price = Number(value);

      if (!Number.isFinite(price) || price < 0) {
        return null;
      }

      const convertedPrice =
        currency === "INR" ? price / EXCHANGE_RATE : price;

      return {
        [operator]: convertedPrice,
      };
    };

    // =========================================
    // 5. BRAND SEARCH HELPER
    // =========================================

    const createBrandSearchCondition = (brandValues) => {
      const brandList = splitValues(brandValues);

      if (!brandList.length) {
        return null;
      }

      // Each selected brand can match any searchable field.
      const brandConditions = brandList.flatMap((brand) => {
        const regex = createRegex(brand);

        return BRAND_SEARCH_FIELDS.map((field) => ({
          [field]: regex,
        }));
      });

      return {
        $or: brandConditions,
      };
    };

    // =========================================
    // 6. INITIALIZE CONDITIONS
    // =========================================

    const manualConditions = [];

    // =========================================
    // 7. COLLECTION FILTER
    // =========================================

    if (collection && collection !== "all") {
      manualConditions.push({
        collections: collection,
      });
    }

    // =========================================
    // 8. CATEGORY FILTER
    // =========================================

    if (category && category.toLowerCase() !== "all") {
      manualConditions.push(createCategoryCondition(category));
    }

    // =========================================
    // 9. MATERIAL FILTER
    // =========================================

    if (material) {
      const materialList = splitValues(material);

      if (materialList.length) {
        manualConditions.push({
          material: {
            $in: materialList.map((item) => createRegex(item, true)),
          },
        });
      }
    }

    // =========================================
    // 10. BRAND FILTER
    // =========================================

    if (brands) {
      const brandCondition = createBrandSearchCondition(brands);

      if (brandCondition) {
        manualConditions.push(brandCondition);
      }
    }

    // =========================================
    // 11. SIZE FILTER
    // =========================================

    if (size) {
      const sizeList = splitValues(size);

      if (sizeList.length) {
        manualConditions.push({
          sizes: {
            $in: sizeList,
          },
        });
      }
    }

    // =========================================
    // 12. COLOR FILTER
    // =========================================

    if (color) {
      manualConditions.push({
        colors: createRegex(color),
      });
    }

    // =========================================
    // 13. GENDER FILTER
    // =========================================

    if (gender) {
      manualConditions.push({
        gender: createRegex(gender, true),
      });
    }

    // =========================================
    // 14. PRICE FILTER
    // =========================================

    const priceFilter = {};

    if (minPrice !== undefined && minPrice !== "") {
      const minCondition = createPriceCondition(minPrice, "$gte");

      if (!minCondition) {
        return res.status(400).json({
          success: false,
          message: "Invalid minimum price.",
        });
      }

      Object.assign(priceFilter, minCondition);
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      const maxCondition = createPriceCondition(maxPrice, "$lte");

      if (!maxCondition) {
        return res.status(400).json({
          success: false,
          message: "Invalid maximum price.",
        });
      }

      Object.assign(priceFilter, maxCondition);
    }

    if (Object.keys(priceFilter).length > 0) {
      manualConditions.push({
        price: priceFilter,
      });
    }

    // =========================================
    // 15. BUILD FINAL QUERY
    // =========================================

    const buildQuery = () => {
      return manualConditions.length > 0
        ? { $and: manualConditions }
        : {};
    };

    const query = buildQuery();

    console.log("FINAL SEARCH QUERY:");
    console.dir(query, { depth: null });

    // =========================================
    // 16. COUNT PRODUCTS
    // =========================================

    const totalProducts = await Product.countDocuments(query);

    // =========================================
    // 17. SORTING
    // =========================================

    let sortOptions = {
      createdAt: -1,
    };

    if (sortBy === "priceAsc") {
      sortOptions = {
        price: 1,
      };
    } else if (sortBy === "priceDesc") {
      sortOptions = {
        price: -1,
      };
    } else if (sortBy === "rating") {
      sortOptions = {
        rating: -1,
      };
    } else if (sort === "newest") {
      sortOptions = {
        createdAt: -1,
      };
    } else if (sort === "oldest") {
      sortOptions = {
        createdAt: 1,
      };
    }

    // =========================================
    // 18. FETCH PRODUCTS
    // =========================================

    // const products = await Product.find(query)
    //   .sort(sortOptions)
    //   .skip(skip)
    //   .limit(limit);
    const random = req.query.random === "true";

let products;

if (random) {
  products = await Product.aggregate([
    { $match: query },
    { $sample: { size: limit } },
  ]);
} else {
  products = await Product.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);
}

    // =========================================
    // 19. RESPONSE
    // =========================================

    const totalPages = Math.ceil(totalProducts / limit);

    return res.status(200).json({
      success: true,
      products,
      currentPage: page,
      totalPages,
      totalProducts,
    });
  } catch (error) {
    console.error("PRODUCT API ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});



// @route   GET /api/products/search
// @desc    Search products using Gemini AI with optional filters
// @access  Public

// router.get("/search", async (req, res) => {
//   try {
//     // =========================================
//     // 1. QUERY PARAMETERS
//     // =========================================

//     let {
//       collection,
//       size,
//       gender,
//       minPrice,
//       maxPrice,
//       sortBy,
//       search,
//       category,
//       material,
//       brands,
//       color,
//       sort,
//       currency = "USD",
//       page = 1,
//       limit = 12,
//     } = req.query;

//     console.log("\n========== PRODUCT SEARCH ==========");
//     console.log("RECEIVED QUERY:", req.query);

//     // =========================================
//     // 2. VALIDATION AND PAGINATION
//     // =========================================

//     currency = String(currency).toUpperCase();

//     if (!["INR", "USD"].includes(currency)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid currency. Use INR or USD.",
//       });
//     }

//     page = Math.max(1, Number(page) || 1);
//     limit = Math.min(50, Math.max(1, Number(limit) || 12));

//     const skip = (page - 1) * limit;

//     // =========================================
//     // 3. CONSTANTS
//     // =========================================

//     const EXCHANGE_RATE = 90;

//     const SEARCH_FIELDS = [
//       "name",
//       "description",
//       "brand",
//       "category",
//       "masterCategory",
//       "subCategory",
//       "articleType",
//       "gender",
//       "material",
//       "colors",
//       "collections",
//     ];

//     const CATEGORY_FIELDS = [
//       "category",
//       "masterCategory",
//       "subCategory",
//       "articleType",
//       "name",
//     ];

//     const CATEGORY_MAPPING = {
//       "Top Wear": [
//         "Top Wear",
//         "Topwear",
//         "Tshirts",
//         "Shirts",
//       ],

//       "Bottom Wear": [
//         "Bottom Wear",
//         "Bottomwear",
//         "Jeans",
//         "Trousers",
//       ],
//     };

//     const CATEGORY_ALIASES = {
//       shoes: [
//         "shoes",
//         "shoe",
//         "footwear",
//         "sneakers",
//         "sneaker",
//         "boots",
//         "boot",
//         "sandals",
//         "sandal",
//         "slippers",
//         "slipper",
//       ],
//     };

//     // =========================================
//     // 4. HELPER FUNCTIONS
//     // =========================================

//     const escapeRegex = (value) => {
//       return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
//     };

//     const createRegex = (value, exact = false) => {
//       const escapedValue = escapeRegex(value);

//       return new RegExp(
//         exact ? `^${escapedValue}$` : escapedValue,
//         "i"
//       );
//     };

//     const splitValues = (value) => {
//       return String(value)
//         .split(",")
//         .map((item) => item.trim())
//         .filter(Boolean);
//     };

//     const createCategoryCondition = (categoryValue) => {
//       const mappedCategories = CATEGORY_MAPPING[categoryValue];

//       if (mappedCategories) {
//         return {
//           $or: mappedCategories.map((item) => ({
//             category: createRegex(item),
//           })),
//         };
//       }

//       return {
//         $or: CATEGORY_FIELDS.map((field) => ({
//           [field]: createRegex(categoryValue),
//         })),
//       };
//     };

//     const createPriceCondition = (value, operator) => {
//       const price = Number(value);

//       if (!Number.isFinite(price) || price < 0) {
//         return null;
//       }

//       const convertedPrice =
//         currency === "INR"
//           ? price / EXCHANGE_RATE
//           : price;

//       return {
//         [operator]: convertedPrice,
//       };
//     };

//     // =========================================
//     // 5. INITIALIZE CONDITIONS
//     // =========================================

//     const manualConditions = [];
//     const aiConditions = [];

//     let aiResult = null;

//     // =========================================
//     // 6. COLLECTION FILTER
//     // =========================================

//     if (collection && collection !== "all") {
//       manualConditions.push({
//         collections: collection,
//       });
//     }

//     // =========================================
//     // 7. MANUAL FILTERS
//     // =========================================

//     // Category

//     if (category) {
//       manualConditions.push(
//         createCategoryCondition(category)
//       );
//     }

//     // Material

//     if (material) {
//       const materialList = splitValues(material);

//       if (materialList.length) {
//         manualConditions.push({
//           material: {
//             $in: materialList.map((item) =>
//               createRegex(item, true)
//             ),
//           },
//         });
//       }
//     }

//     // Brand

//     if (brands) {
//       const brandList = splitValues(brands);

//       if (brandList.length) {
//         manualConditions.push({
//           brand: {
//             $in: brandList.map((item) =>
//               createRegex(item, true)
//             ),
//           },
//         });
//       }
//     }

//     // Size

//     if (size) {
//       const sizeList = splitValues(size);

//       if (sizeList.length) {
//         manualConditions.push({
//           sizes: {
//             $in: sizeList,
//           },
//         });
//       }
//     }

//     // Color
//     // Database field is "colors", not "color".

//     if (color) {
//       manualConditions.push({
//         colors: createRegex(color),
//       });
//     }

//     // Gender

//     if (gender) {
//       manualConditions.push({
//         gender: createRegex(gender, true),
//       });
//     }

//     // =========================================
//     // 8. GEMINI AI SEARCH
//     // =========================================

//     if (search && search.trim()) {
//       aiResult = await searchAnalyzer(search);

//       console.log("Gemini Search Analysis:", aiResult);

//       // -----------------------------------------
//       // AI KEYWORDS
//       // -----------------------------------------

//       if (
//         Array.isArray(aiResult?.keywords) &&
//         aiResult.keywords.length > 0
//       ) {
//         const keywordConditions = aiResult.keywords.map(
//           (keyword) => ({
//             $or: SEARCH_FIELDS.map((field) => ({
//               [field]: createRegex(keyword),
//             })),
//           })
//         );

//         aiConditions.push(...keywordConditions);
//       }

//       // -----------------------------------------
//       // AI GENDER
//       // -----------------------------------------

//       if (aiResult?.gender) {
//         aiConditions.push({
//           gender: createRegex(aiResult.gender, true),
//         });
//       }

//       // -----------------------------------------
//       // AI CATEGORY
//       // -----------------------------------------

//       if (aiResult?.category) {
//         const normalizedCategory = String(
//           aiResult.category
//         )
//           .toLowerCase()
//           .trim();

//         const categoryTerms =
//           CATEGORY_ALIASES[normalizedCategory] || [
//             aiResult.category,
//           ];

//         const categoryConditions = categoryTerms.flatMap(
//           (term) =>
//             CATEGORY_FIELDS.map((field) => ({
//               [field]: createRegex(term),
//             }))
//         );

//         aiConditions.push({
//           $or: categoryConditions,
//         });
//       }

//       // -----------------------------------------
//       // AI BRAND
//       // -----------------------------------------

//       if (aiResult?.brand) {
//         aiConditions.push({
//           brand: createRegex(aiResult.brand),
//         });
//       }

//       // -----------------------------------------
//       // AI MATERIAL
//       // -----------------------------------------

//       if (aiResult?.material) {
//         aiConditions.push({
//           material: createRegex(aiResult.material),
//         });
//       }

//       // -----------------------------------------
//       // AI COLOR
//       // -----------------------------------------

//       if (aiResult?.color) {
//         aiConditions.push({
//           colors: createRegex(aiResult.color),
//         });
//       }

//       // -----------------------------------------
//       // AI SIZES
//       // -----------------------------------------

//       if (
//         Array.isArray(aiResult?.sizes) &&
//         aiResult.sizes.length > 0
//       ) {
//         aiConditions.push({
//           sizes: {
//             $in: aiResult.sizes,
//           },
//         });
//       }

//       // -----------------------------------------
//       // AI OCCASION
//       // -----------------------------------------

//       if (
//         Array.isArray(aiResult?.occasion) &&
//         aiResult.occasion.length > 0
//       ) {
//         const occasionConditions = aiResult.occasion.map(
//           (occasion) => ({
//             $or: SEARCH_FIELDS.map((field) => ({
//               [field]: createRegex(occasion),
//             })),
//           })
//         );

//         aiConditions.push(...occasionConditions);
//       }

//       // -----------------------------------------
//       // AI PRICE EXTRACTION
//       // -----------------------------------------

//       if (
//         minPrice === undefined &&
//         maxPrice === undefined
//       ) {
//         const aiMinPrice = aiResult?.minPrice;
//         const aiMaxPrice = aiResult?.maxPrice;

//         if (
//           aiMinPrice !== null &&
//           aiMinPrice !== undefined &&
//           aiMinPrice !== "" &&
//           Number.isFinite(Number(aiMinPrice)) &&
//           Number(aiMinPrice) >= 0
//         ) {
//           minPrice = String(aiMinPrice);
//         }

//         if (
//           aiMaxPrice !== null &&
//           aiMaxPrice !== undefined &&
//           aiMaxPrice !== "" &&
//           Number.isFinite(Number(aiMaxPrice)) &&
//           Number(aiMaxPrice) >= 0
//         ) {
//           maxPrice = String(aiMaxPrice);
//         }
//       }
//     }

//     // =========================================
//     // 9. PRICE FILTER
//     // =========================================

//     const priceFilter = {};

//     if (
//       minPrice !== undefined &&
//       minPrice !== ""
//     ) {
//       const minCondition = createPriceCondition(
//         minPrice,
//         "$gte"
//       );

//       if (!minCondition) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid minimum price.",
//         });
//       }

//       Object.assign(priceFilter, minCondition);
//     }

//     if (
//       maxPrice !== undefined &&
//       maxPrice !== ""
//     ) {
//       const maxCondition = createPriceCondition(
//         maxPrice,
//         "$lte"
//       );

//       if (!maxCondition) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid maximum price.",
//         });
//       }

//       Object.assign(priceFilter, maxCondition);
//     }

//     if (Object.keys(priceFilter).length > 0) {
//       manualConditions.push({
//         price: priceFilter,
//       });
//     }

//     // =========================================
//     // 10. BUILD QUERY HELPER
//     // =========================================

//     const buildQuery = (aiFilters = []) => {
//       const allConditions = [
//         ...manualConditions,
//         ...aiFilters,
//       ];

//       return allConditions.length > 0
//         ? { $and: allConditions }
//         : {};
//     };

//     // =========================================
//     // 11. CROSS-FIELD FALLBACK HELPER
//     // =========================================

//     const createCrossFieldCondition = (ai) => {
//       const values = [
//         ...(Array.isArray(ai?.keywords)
//           ? ai.keywords
//           : []),

//         ai?.gender,
//         ai?.category,
//         ai?.brand,
//         ai?.color,
//         ai?.material,

//         ...(Array.isArray(ai?.sizes)
//           ? ai.sizes
//           : []),

//         ...(Array.isArray(ai?.occasion)
//           ? ai.occasion
//           : []),
//       ];

//       // Extract individual words from all AI values.

//       const searchTerms = [
//         ...new Set(
//           values
//             .filter(
//               (value) =>
//                 value !== null &&
//                 value !== undefined &&
//                 String(value).trim() !== ""
//             )
//             .flatMap((value) =>
//               String(value)
//                 .trim()
//                 .split(/\s+/)
//                 .filter(Boolean)
//             )
//             .map((word) => word.toLowerCase())
//         ),
//       ];

//       if (searchTerms.length === 0) {
//         // If Gemini could not extract anything useful,
//         // use the original search words.

//         return null;
//       }

//       // Every word must match at least one searchable field.
//       // Different words can match different fields.

//       return {
//         $and: searchTerms.map((term) => ({
//           $or: SEARCH_FIELDS.map((field) => ({
//             [field]: createRegex(term),
//           })),
//         })),
//       };
//     };

//     // =========================================
//     // 12. EXACT SEARCH
//     // =========================================

//     let query = buildQuery(aiConditions);

//     console.log("EXACT SEARCH QUERY:");
//     console.dir(query, { depth: null });

//     let totalProducts =
//       await Product.countDocuments(query);

//     // =========================================
//     // 13. CROSS-FIELD FALLBACK SEARCH
//     // =========================================

//     if (
//       totalProducts === 0 &&
//       search &&
//       search.trim()
//     ) {
//       console.log(
//         "Exact search returned 0 products. Starting cross-field fallback..."
//       );

//       let fallbackCondition =
//         createCrossFieldCondition(aiResult);

//       // If Gemini returned no usable search values,
//       // fall back to the original user search words.

//       if (!fallbackCondition) {
//         fallbackCondition = createCrossFieldCondition({
//           keywords: search.trim().split(/\s+/),
//         });
//       }

//       if (fallbackCondition) {
//         query = buildQuery([
//           fallbackCondition,
//         ]);

//         console.log("FALLBACK SEARCH QUERY:");
//         console.dir(query, { depth: null });

//         totalProducts =
//           await Product.countDocuments(query);

//         console.log(
//           "FALLBACK MATCH COUNT:",
//           totalProducts
//         );
//       }
//     }

//     // =========================================
//     // 14. SORTING
//     // =========================================

//     let sortOptions = {
//       createdAt: -1,
//     };

//     if (sortBy === "priceAsc") {
//       sortOptions = {
//         price: 1,
//       };
//     } else if (sortBy === "priceDesc") {
//       sortOptions = {
//         price: -1,
//       };
//     } else if (sortBy === "rating") {
//       sortOptions = {
//         rating: -1,
//       };
//     } else if (sort === "newest") {
//       sortOptions = {
//         createdAt: -1,
//       };
//     } else if (sort === "oldest") {
//       sortOptions = {
//         createdAt: 1,
//       };
//     }

//     // =========================================
//     // 15. FETCH PRODUCTS
//     // =========================================

//     const products = await Product.find(query)
//       .sort(sortOptions)
//       .skip(skip)
//       .limit(limit);

//     // =========================================
//     // 16. SEND RESPONSE
//     // =========================================

//     const totalPages = Math.ceil(
//       totalProducts / limit
//     );

//     return res.status(200).json({
//       success: true,
//       products,
//       currentPage: page,
//       totalPages,
//       totalProducts,
//       aiAnalysis: aiResult,
//     });

//   } catch (error) {
//     console.error("PRODUCT API ERROR:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// });
// @route   GET /api/products/search
// @desc    AI-powered product search with filters
// @access  Public

router.get("/search", async (req, res) => {
try {
// =========================================
// 1. QUERY PARAMETERS
// =========================================


let {
  collection,
  size,
  gender,
  minPrice,
  maxPrice,
  sortBy,
  search,
  category,
  material,
  brand,
  color,
  sort,
  currency = "USD",
  page = 1,
  limit = 12,
} = req.query;

console.log("\n========== AI PRODUCT SEARCH ==========");
console.log("RECEIVED QUERY:", req.query);

// =========================================
// 2. VALIDATION AND PAGINATION
// =========================================

currency = String(currency).toUpperCase();

if (!["INR", "USD"].includes(currency)) {
  return res.status(400).json({
    success: false,
    message: "Invalid currency. Use INR or USD.",
  });
}

page = Math.max(1, Number(page) || 1);
limit = Math.min(50, Math.max(1, Number(limit) || 12));

const skip = (page - 1) * limit;

// =========================================
// 3. CONSTANTS
// =========================================

const EXCHANGE_RATE = 90;

const SEARCH_FIELDS = [
  "name",
  "description",
  "brand",
  "category",
  "gender",
  "material",
  "colors",
  "collections",
  "sizes",
  "tags",
  "sku",
  "metaTitle",
  "metaDescription",
  "metaKeywords",
];

const CATEGORY_MAPPING = {
  "Top Wear": [
    "Top Wear",
    "Topwear",
    "Tshirts",
    "Shirts",
  ],

  "Bottom Wear": [
    "Bottom Wear",
    "Bottomwear",
    "Jeans",
    "Trousers",
  ],
};

const CATEGORY_ALIASES = {
  shoes: [
    "shoes",
    "shoe",
    "footwear",
    "sneakers",
    "sneaker",
    "boots",
    "boot",
    "sandals",
    "sandal",
    "slippers",
    "slipper",
  ],

  bags: [
    "bag",
    "bags",
    "handbag",
    "handbags",
    "backpack",
    "backpacks",
    "school bag",
    "school bags",
  ],

  wallets: [
    "wallet",
    "wallets",
    "purse",
  ],
};

const CATEGORY_FIELDS = [
  "category",
  "name",
  "description",
  "tags",
  "collections",
  "metaTitle",
  "metaDescription",
  "metaKeywords",
];

// =========================================
// 4. HELPER FUNCTIONS
// =========================================

const escapeRegex = (value) => {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const createRegex = (value, exact = false) => {
  const escapedValue = escapeRegex(value);

  return new RegExp(
    exact ? `^${escapedValue}$` : escapedValue,
    "i"
  );
};

const splitValues = (value) => {
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const createCategoryCondition = (categoryValue) => {
  const normalizedCategory = String(categoryValue)
    .trim()
    .toLowerCase();

  const mappedKey = Object.keys(CATEGORY_MAPPING).find(
    (key) => key.toLowerCase() === normalizedCategory
  );

  if (mappedKey) {
    return {
      $or: CATEGORY_MAPPING[mappedKey].map((item) => ({
        category: createRegex(item),
      })),
    };
  }

  const aliases = CATEGORY_ALIASES[normalizedCategory] || [
    categoryValue,
  ];

  return {
    $or: CATEGORY_FIELDS.map((field) => ({
      [field]: {
        $in: aliases.map((item) => createRegex(item)),
      },
    })),
  };
};

const createKeywordCondition = (keywords) => {
  const uniqueKeywords = [
    ...new Set(
      keywords
        .filter(
          (keyword) =>
            keyword !== null &&
            keyword !== undefined &&
            String(keyword).trim() !== ""
        )
        .map((keyword) => String(keyword).trim())
    ),
  ];

  if (uniqueKeywords.length === 0) {
    return null;
  }

  // IMPORTANT:
  // Any keyword can match any searchable field.
  // All keywords are NOT required to match.

  return {
    $or: uniqueKeywords.flatMap((keyword) =>
      SEARCH_FIELDS.map((field) => ({
        [field]: createRegex(keyword),
      }))
    ),
  };
};

const createPriceCondition = (value, operator, priceCurrency = currency) => {
  const price = Number(value);

  if (!Number.isFinite(price) || price < 0) {
    return null;
  }

  const convertedPrice =
    priceCurrency === "INR"
      ? price / EXCHANGE_RATE
      : price;

  return {
    [operator]: convertedPrice,
  };
};

// =========================================
// 5. INITIALIZE CONDITIONS
// =========================================

const manualConditions = [];
const aiConditions = [];

let aiResult = null;
let aiPriceUsed = false;

// =========================================
// 6. COLLECTION FILTER
// =========================================

if (collection && collection !== "all") {
  manualConditions.push({
    collections: createRegex(collection, true),
  });
}

// =========================================
// 7. MANUAL FILTERS
// =========================================

// Category
if (category) {
  manualConditions.push(
    createCategoryCondition(category)
  );
}

// Material
if (material) {
  const materialList = splitValues(material);

  if (materialList.length > 0) {
    manualConditions.push({
      material: {
        $in: materialList.map((item) =>
          createRegex(item, true)
        ),
      },
    });
  }
}

// Brand
if (brand) {
  const brandList = splitValues(brand);

  if (brandList.length > 0) {
    manualConditions.push({
      brand: {
        $in: brandList.map((item) =>
          createRegex(item, true)
        ),
      },
    });
  }
}

// Size
if (size) {
  const sizeList = splitValues(size);

  if (sizeList.length > 0) {
    manualConditions.push({
      sizes: {
        $in: sizeList,
      },
    });
  }
}

// Color
if (color) {
  manualConditions.push({
    colors: createRegex(color),
  });
}

// Gender
if (gender) {
  manualConditions.push({
    gender: createRegex(gender, true),
  });
}

// =========================================
// 8. GEMINI AI SEARCH
// =========================================

if (search && search.trim()) {
  aiResult = await searchAnalyzer(search.trim());

  console.log("Gemini Search Analysis:", aiResult);

  // -----------------------------------------
  // AI KEYWORDS
  // -----------------------------------------

  const keywordCondition = createKeywordCondition(
    Array.isArray(aiResult?.keywords)
      ? aiResult.keywords
      : []
  );

  if (keywordCondition) {
    aiConditions.push(keywordCondition);
  }

  // -----------------------------------------
  // AI GENDER
  // -----------------------------------------

  const validGenders = ["Men", "Women", "Unisex"];

  if (
    aiResult?.gender &&
    validGenders.includes(aiResult.gender)
  ) {
    aiConditions.push({
      gender: createRegex(aiResult.gender, true),
    });
  }

  // -----------------------------------------
  // AI CATEGORY
  // -----------------------------------------

  if (aiResult?.category) {
    aiConditions.push(
      createCategoryCondition(aiResult.category)
    );
  }

  // -----------------------------------------
  // AI BRAND
  // -----------------------------------------

  if (aiResult?.brand) {
    aiConditions.push({
      brand: createRegex(aiResult.brand),
    });
  }

  // -----------------------------------------
  // AI MATERIAL
  // -----------------------------------------

  if (aiResult?.material) {
    aiConditions.push({
      material: createRegex(aiResult.material),
    });
  }

  // -----------------------------------------
  // AI COLOR
  // -----------------------------------------

  if (aiResult?.color) {
    aiConditions.push({
      colors: createRegex(aiResult.color),
    });
  }

  // -----------------------------------------
  // AI SIZES
  // -----------------------------------------

  if (
    Array.isArray(aiResult?.sizes) &&
    aiResult.sizes.length > 0
  ) {
    aiConditions.push({
      sizes: {
        $in: aiResult.sizes,
      },
    });
  }

  // -----------------------------------------
  // AI OCCASION
  // -----------------------------------------

  if (
    Array.isArray(aiResult?.occasion) &&
    aiResult.occasion.length > 0
  ) {
    const occasionCondition = createKeywordCondition(
      aiResult.occasion
    );

    if (occasionCondition) {
      aiConditions.push(occasionCondition);
    }
  }

  // -----------------------------------------
  // AI PRICE EXTRACTION
  // -----------------------------------------

  if (
    (minPrice === undefined || minPrice === "") &&
    (maxPrice === undefined || maxPrice === "")
  ) {
    const aiMinPrice = aiResult?.minPrice;
    const aiMaxPrice = aiResult?.maxPrice;

    if (
      aiMinPrice !== null &&
      aiMinPrice !== undefined &&
      aiMinPrice !== "" &&
      Number.isFinite(Number(aiMinPrice)) &&
      Number(aiMinPrice) >= 0
    ) {
      minPrice = String(aiMinPrice);
      aiPriceUsed = true;
    }

    if (
      aiMaxPrice !== null &&
      aiMaxPrice !== undefined &&
      aiMaxPrice !== "" &&
      Number.isFinite(Number(aiMaxPrice)) &&
      Number(aiMaxPrice) >= 0
    ) {
      maxPrice = String(aiMaxPrice);
      aiPriceUsed = true;
    }
  }
}

// =========================================
// 9. PRICE FILTER
// =========================================

const priceFilter = {};

// AI extracted prices are interpreted as INR.
// Manual prices retain the existing currency behavior.

const priceCurrency = aiPriceUsed ? "INR" : currency;

if (minPrice !== undefined && minPrice !== "") {
  const minCondition = createPriceCondition(
    minPrice,
    "$gte",
    priceCurrency
  );

  if (!minCondition) {
    return res.status(400).json({
      success: false,
      message: "Invalid minimum price.",
    });
  }

  Object.assign(priceFilter, minCondition);
}

if (maxPrice !== undefined && maxPrice !== "") {
  const maxCondition = createPriceCondition(
    maxPrice,
    "$lte",
    priceCurrency
  );

  if (!maxCondition) {
    return res.status(400).json({
      success: false,
      message: "Invalid maximum price.",
    });
  }

  Object.assign(priceFilter, maxCondition);
}

if (Object.keys(priceFilter).length > 0) {
  manualConditions.push({
    price: priceFilter,
  });
}

// =========================================
// 10. BUILD QUERY
// =========================================

const buildQuery = (aiFilters = []) => {
  const allConditions = [
    ...manualConditions,
    ...aiFilters,
  ];

  return allConditions.length > 0
    ? { $and: allConditions }
    : {};
};

// =========================================
// 11. EXACT SEARCH
// =========================================

let query = buildQuery(aiConditions);

console.log("EXACT SEARCH QUERY:");
console.dir(query, { depth: null });

let totalProducts = await Product.countDocuments(query);

// =========================================
// 12. FALLBACK SEARCH
// =========================================

if (
  totalProducts === 0 &&
  search &&
  search.trim()
) {
  console.log("Starting fallback search...");

  // First preference: Gemini keywords.
  // Otherwise: original user query.

  const fallbackTerms =
    Array.isArray(aiResult?.keywords) &&
    aiResult.keywords.length > 0
      ? aiResult.keywords
      : search.trim().split(/\s+/);

  const fallbackCondition = createKeywordCondition(
    fallbackTerms
  );

  if (fallbackCondition) {
    // Retain manual filters.
    // Relax AI gender/category/brand/material constraints.

    query = buildQuery([fallbackCondition]);

    console.log("FALLBACK SEARCH QUERY:");
    console.dir(query, { depth: null });

    totalProducts = await Product.countDocuments(query);

    console.log("FALLBACK MATCH COUNT:", totalProducts);
  }
}

// =========================================
// 13. SORTING
// =========================================

let sortOptions = {
  createdAt: -1,
};

if (sortBy === "priceAsc") {
  sortOptions = {
    price: 1,
  };
} else if (sortBy === "priceDesc") {
  sortOptions = {
    price: -1,
  };
} else if (
  sortBy === "rating" ||
  sortBy === "popularity"
) {
  sortOptions = {
    rating: -1,
  };
} else if (sort === "newest") {
  sortOptions = {
    createdAt: -1,
  };
} else if (sort === "oldest") {
  sortOptions = {
    createdAt: 1,
  };
}

// =========================================
// 14. FETCH PRODUCTS
// =========================================

const products = await Product.find(query)
  .sort(sortOptions)
  .skip(skip)
  .limit(limit);

// =========================================
// 15. RESPONSE
// =========================================

const totalPages = Math.ceil(totalProducts / limit);

return res.status(200).json({
  success: true,
  products,
  currentPage: page,
  totalPages,
  totalProducts,
  aiAnalysis: aiResult,
});


} catch (error) {
console.error("AI PRODUCT SEARCH ERROR:", error);


return res.status(500).json({
  success: false,
  message: "Server error",
  error: error.message,
});


}
});


//@route Delete /api/product/:id
//@desc Delete a product by Id
//@access private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    //Find the product by ID
    const product = await Product.findById(req.params.id);
    if (product) {
      //Remove the product from DB
      await product.deleteOne();
      res.json({
        message: "product removed",
      });
    } else {
      res.status(404).json({
        message: "Product not found",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
});

//@route GET /api/products/best-seller
//@desc Retrieve the product with highest rating
//@access Public
router.get("/best-seller", async (req, res) => {
  try {
    const bestSeller = await Product.findOne().sort({ rating: -1 });
    if (bestSeller) {
      res.json(bestSeller);
    } else {
      res.status(404).json({
        message: "No best seller found",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
});

//@route GET /api/products/new-arrivals
//@desc Rtrieve latest 8 products - Creation date
//@access public
router.get("/new-arrivals", async (req, res) => {
  try {
    //Find latest 8 product
    const newArrivals = await Product.find().sort({ createdAt: -1 }).limit(8);
    res.json(newArrivals);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});
//@route GET /api/products/:id
//@desc get a single product by ID
//@access public
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({
        message: "Product Not Found",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

//@route GET /api/products/similar/:id
//@desc Retrieve similar products based on the current products's gender and category
//@access Public
router.get("/similar/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    const similarProducts = await Product.find({
      _id: {
        $ne: id,
      }, // Exclude the current product ID
      gender: product.gender,
      category: product.category,
    }).limit(4);

    res.json(similarProducts);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

export default router;
