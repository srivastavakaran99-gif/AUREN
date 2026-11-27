// import express from "express";
// import Product from "../models/product.js";
// import Protect from "../middleware/authMiddleware.js";
// import { admin } from "../middleware/authMiddleware.js";
// import mongoose from "mongoose";
// const router = express.Router();

// router.get("/", Protect, admin, async (req, res) => {
//   try {
//     // Page and limit
//     const page = Math.max(1, Number(req.query.page) || 1);

//     const limit = Math.min(
//       50,
//       Math.max(1, Number(req.query.limit) || 15)
//     );

//     // Search value
//     const search = req.query.search?.trim();

//     // MongoDB search filter
//     let filter = {};

//     if (search) {
//       const searchConditions = [
//         {
//           sku: {
//             $regex: `^${search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
//             $options: "i",
//           },
//         },
//       ];

//       // Check whether search value is a valid MongoDB ObjectId
//       if (mongoose.Types.ObjectId.isValid(search)) {
//         searchConditions.push({
//           _id: search,
//         });
//       }

//       filter = {
//         $or: searchConditions,
//       };
//     }

//     // Calculate skip
//     const skip = (page - 1) * limit;

//     // Fetch matching products and count
//     const [products, totalProducts] = await Promise.all([
//       Product.find(filter)
//         .sort({ _id: -1 })
//         .skip(skip)
//         .limit(limit),

//       Product.countDocuments(filter),
//     ]);

//     // Calculate total pages
//     const totalPages = Math.ceil(totalProducts / limit);

//     res.status(200).json({
//       products,
//       currentPage: page,
//       totalPages,
//       totalProducts,
//     });
//   } catch (error) {
//     console.error("Admin products fetch error:", error);

//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// });


// router.post("/", Protect, admin, async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       price,
//       countInStock,
//       sku,
//       category,
//       brand,
//       sizes,
//       colors,
//       collections,
//       material,
//       gender,
//       images,
//     } = req.body;

//     // Required fields validation
//     if (
//       !name ||
//       !description ||
//       price === undefined ||
//       countInStock === undefined ||
//       !sku ||
//       !category ||
//       !collections
//     ) {
//       return res.status(400).json({
//         message: "Please provide all required product fields.",
//       });
//     }

//     // Create new product
//     const product = new Product({
//       name,
//       description,
//       price: Number(price),
//       countInStock: Number(countInStock),
//       sku,
//       category,
//       brand,
//       sizes: sizes || [],
//       colors: colors || [],
//       collections,
//       material,
//       gender,
//       images: images || [],
//       user: req.user._id,
//     });

//     const createdProduct = await product.save();

//     res.status(201).json({
//       message: "Product created successfully",
//       product: createdProduct,
//     });

//   } catch (error) {
//     console.error("Create product error:", error);

//     if (error.name === "ValidationError") {
//       return res.status(400).json({
//         message: error.message,
//       });
//     }

//     if (error.code === 11000) {
//       return res.status(409).json({
//         message: "A product with this unique value already exists.",
//       });
//     }

//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// });

// // ============================================
// // UPDATE PRODUCT
// // @route   PUT /api/admin/products/:id
// // @access  Private/Admin
// // ============================================

// router.put("/:id", Protect, admin, async (req, res) => {
//   try {
//     const updatedProduct = await Product.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!updatedProduct) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     res.status(200).json({
//       message: "Product updated successfully",
//       product: updatedProduct,
//     });

//   } catch (error) {
//     console.error("Update product error:", error);

//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// });

// // ============================================
// // DELETE PRODUCT
// // @route   DELETE /api/admin/products/:id
// // @access  Private/Admin
// // ============================================

// router.delete("/:id", Protect, admin, async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);

//     // Check product exists
//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     // Delete product
//     await Product.findByIdAndDelete(req.params.id);

//     res.status(200).json({
//       message: "Product deleted successfully",
//       productId: req.params.id,
//     });

//   } catch (error) {
//     console.error("Delete product error:", error);

//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// });



// export default router;


// ================================APLHA 1

import express from "express";
import Product from "../models/product.js";
import Protect, { admin } from "../middleware/authMiddleware.js";
import mongoose from "mongoose";

const router = express.Router();

// ============================================
// CSV FIELD ESCAPER
// ============================================

const escapeCSVField = (value) => {
  const stringValue = String(value ?? "");

  return `"${stringValue.replace(/"/g, '""')}"`;
};

// ============================================
// GET ALL ADMIN PRODUCTS
// @route GET /api/admin/products
// @access Private/Admin
// ============================================

router.get("/", Protect, admin, async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);

    const limit = Math.min(
      50,
      Math.max(1, Number(req.query.limit) || 15)
    );

    const search = req.query.search?.trim();

    let filter = {};

    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const searchConditions = [
        {
          sku: {
            $regex: `^${escapedSearch}$`,
            $options: "i",
          },
        },
      ];

      if (mongoose.Types.ObjectId.isValid(search)) {
        searchConditions.push({
          _id: search,
        });
      }

      filter = {
        $or: searchConditions,
      };
    }

    const skip = (page - 1) * limit;

    const [products, totalProducts] = await Promise.all([
      Product.find(filter)
        .sort({ _id: -1 })
        .skip(skip)
        .limit(limit),

      Product.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalProducts / limit);

    res.status(200).json({
      products,
      currentPage: page,
      totalPages,
      totalProducts,
    });
  } catch (error) {
    console.error("Admin products fetch error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ============================================
// EXPORT ALL PRODUCTS AS CSV
// @route GET /api/admin/products/export-csv
// @access Private/Admin
// ============================================

router.get("/export-csv", Protect, admin, async (req, res) => {
  let cursor;

  try {
    // CSV response headers

    res.setHeader(
      "Content-Type",
      "text/csv; charset=utf-8"
    );

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="AUREN_Purchase_Price_Template.csv"'
    );

    res.setHeader(
      "Cache-Control",
      "no-store"
    );

    // CSV header row with UTF-8 BOM for Excel

    const csvHeader = [
      "Product ID",
      "Product Name",
      "Purchase Price",
    ]
      .map(escapeCSVField)
      .join(",");

    res.write("\uFEFF" + csvHeader + "\r\n");

    // Fetch products using MongoDB cursor.
    // Only required fields are selected.

    cursor = Product.find({})
      .select("_id name")
      .sort({ _id: -1 })
      .lean()
      .cursor();

    // Stream products one by one

    for await (const product of cursor) {
      const csvRow = [
        product._id,
        product.name,
        "",
      ]
        .map(escapeCSVField)
        .join(",");

      const canContinue = res.write(csvRow + "\r\n");

      // Handle response backpressure

      if (!canContinue) {
        await new Promise((resolve, reject) => {
          res.once("drain", resolve);
          res.once("error", reject);
        });
      }
    }

    // Finish CSV response

    res.end();
  } catch (error) {
    console.error("Product CSV export error:", error);

    if (cursor) {
      await cursor.close().catch(() => {});
    }

    if (!res.headersSent) {
      res.status(500).json({
        message: "Unable to export products CSV.",
      });
    } else {
      res.destroy(error);
    }
  }
});

// ============================================
// CREATE PRODUCT
// @route POST /api/admin/products
// @access Private/Admin
// ============================================

router.post("/", Protect, admin, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      purchasePrice,
      countInStock,
      sku,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
    } = req.body;

    if (
      !name ||
      !description ||
      price === undefined ||
      purchasePrice === undefined ||
      purchasePrice === null ||
      purchasePrice === "" ||
      countInStock === undefined ||
      !sku ||
      !category ||
      !collections
    ) {
      return res.status(400).json({
        message: "Please provide all required product fields.",
      });
    }

    if (
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        message: "Please provide a valid selling price.",
      });
    }

    if (
      !Number.isFinite(Number(purchasePrice)) ||
      Number(purchasePrice) < 0
    ) {
      return res.status(400).json({
        message: "Please provide a valid purchase price.",
      });
    }

    if (
      !Number.isInteger(Number(countInStock)) ||
      Number(countInStock) < 0
    ) {
      return res.status(400).json({
        message: "Please provide a valid stock quantity.",
      });
    }

    const product = new Product({
      name,
      description,
      price: Number(price),
      purchasePrice: Number(purchasePrice),
      countInStock: Number(countInStock),
      sku,
      category,
      brand,
      sizes: sizes || [],
      colors: colors || [],
      collections,
      material,
      gender,
      images: images || [],
      user: req.user._id,
    });

    const createdProduct = await product.save();

    res.status(201).json({
      message: "Product created successfully",
      product: createdProduct,
    });
  } catch (error) {
    console.error("Create product error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        message: "A product with this unique value already exists.",
      });
    }

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ============================================
// BULK UPDATE PURCHASE PRICES
// @route POST /api/admin/products/bulk-purchase-price
// @access Private/Admin
// ============================================

router.post(
  "/bulk-purchase-price",
  Protect,
  admin,
  async (req, res) => {
    try {
      const { products } = req.body;

      if (!Array.isArray(products) || products.length === 0) {
        return res.status(400).json({
          message: "Please provide a valid products array.",
        });
      }

      if (products.length > 2000) {
        return res.status(400).json({
          message: "Maximum 2000 products can be updated at once.",
        });
      }

      const validProducts = [];
      const failedProducts = [];
      const seenIds = new Set();

      // ========================================
      // VALIDATE CSV RECORDS
      // ========================================

      for (let index = 0; index < products.length; index++) {
        const item = products[index];

        const productId = String(item?.productId || "").trim();
        const purchasePrice = item?.purchasePrice;

        if (!mongoose.Types.ObjectId.isValid(productId)) {
          failedProducts.push({
            row: index + 2,
            productId,
            reason: "Invalid Product ID",
          });

          continue;
        }

        const normalizedId = productId.toLowerCase();

        if (seenIds.has(normalizedId)) {
          failedProducts.push({
            row: index + 2,
            productId,
            reason: "Duplicate Product ID",
          });

          continue;
        }

        seenIds.add(normalizedId);

        if (
          purchasePrice === undefined ||
          purchasePrice === null ||
          String(purchasePrice).trim() === "" ||
          !Number.isFinite(Number(purchasePrice)) ||
          Number(purchasePrice) < 0
        ) {
          failedProducts.push({
            row: index + 2,
            productId,
            reason: "Invalid Purchase Price",
          });

          continue;
        }

        validProducts.push({
          productId: normalizedId,
          purchasePrice: Number(purchasePrice),
          row: index + 2,
        });
      }

      if (validProducts.length === 0) {
        return res.status(200).json({
          message: "No valid products found.",
          totalRows: products.length,
          validRows: 0,
          matchedCount: 0,
          updatedCount: 0,
          unchangedCount: 0,
          failedCount: failedProducts.length,
          failedProducts,
        });
      }

      // ========================================
      // CHECK EXISTING PRODUCTS
      // ========================================

      const existingProducts = await Product.find({
        _id: {
          $in: validProducts.map((item) => item.productId),
        },
      })
        .select("_id purchasePrice")
        .lean();

        

      const existingMap = new Map(
        existingProducts.map((product) => [
          product._id.toString(),
          product.purchasePrice,
        ])
      );

      const operations = [];

      // ========================================
      // PREPARE BULK OPERATIONS
      // ========================================

      for (const item of validProducts) {
        // Check whether product exists
        if (!existingMap.has(item.productId)) {
          failedProducts.push({
            row: item.row,
            productId: item.productId,
            reason: "Product not found",
          });

          continue;
        }

        // Update purchase price
        operations.push({
          updateOne: {
            filter: {
              _id: new mongoose.Types.ObjectId(item.productId),
            },
            update: {
              $set: {
                purchasePrice: item.purchasePrice,
              },
            },
          },
        });
      }

      // ========================================
      // EXECUTE BULK UPDATE
      // ========================================

      let matchedCount = 0;
      let updatedCount = 0;

      if (operations.length > 0) {
        const result = await Product.bulkWrite(operations, {
          ordered: false,
        });

        matchedCount = result.matchedCount;
        updatedCount = result.modifiedCount;
      }

      // ========================================
      // FINAL RESPONSE
      // ========================================

      const unchangedCount = matchedCount - updatedCount;

      return res.status(200).json({
        message: "Bulk purchase price update completed.",

        totalRows: products.length,

        validRows: validProducts.length,

        matchedCount,

        updatedCount,

        unchangedCount,

        failedCount: failedProducts.length,

        failedProducts,
      });

    } catch (error) {
      console.error("Bulk purchase price update error:", error);

      return res.status(500).json({
        message: "Failed to update purchase prices.",
        error: error.message,
      });
    }
  }
);

// ============================================
// UPDATE PRODUCT
// @route PUT /api/admin/products/:id
// @access Private/Admin
// ============================================

router.put("/:id", Protect, admin, async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.purchasePrice !== undefined) {
      const purchasePrice = Number(updateData.purchasePrice);

      if (
        updateData.purchasePrice === "" ||
        updateData.purchasePrice === null ||
        !Number.isFinite(purchasePrice) ||
        purchasePrice < 0
      ) {
        return res.status(400).json({
          message: "Please provide a valid purchase price.",
        });
      }

      updateData.purchasePrice = purchasePrice;
    }

    if (updateData.price !== undefined) {
      const price = Number(updateData.price);

      if (
        !Number.isFinite(price) ||
        price < 0
      ) {
        return res.status(400).json({
          message: "Please provide a valid selling price.",
        });
      }

      updateData.price = price;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Update product error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ============================================
// DELETE PRODUCT
// @route DELETE /api/admin/products/:id
// @access Private/Admin
// ============================================

router.delete("/:id", Protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Product deleted successfully",
      productId: req.params.id,
    });
  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

export default router;