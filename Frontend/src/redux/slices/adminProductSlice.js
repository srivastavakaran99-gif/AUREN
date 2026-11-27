// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// const API_URL = import.meta.env.VITE_BACKEND_URL;

// // Get token whenever an API request is made
// const getAuthHeaders = () => {
//   const token = localStorage.getItem("userToken");

//   return {
//     Authorization: `Bearer ${token}`,
//   };
// };

// // FETCH ADMIN PRODUCTS
// // FETCH ADMIN PRODUCTS
// export const fetchAdminProducts = createAsyncThunk(
//   "adminProducts/fetchProducts",
//   async ({ page = 1, limit = 15, search = "" } = {}) => {
//     const response = await axios.get(
//       `${API_URL}/api/admin/products`,
//       {
//         params: {
//           page,
//           limit,
//           search,
//         },
//         headers: getAuthHeaders(),
//       }
//     );

//     return response.data;
//   }
// );

// // CREATE PRODUCT
// export const createAdminProduct = createAsyncThunk(
//   "adminProducts/createProduct",
//   async (productData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(
//         `${API_URL}/api/admin/products`,
//         productData,
//         {
//           headers: getAuthHeaders(),
//         }
//       );

//       return response.data;

//     } catch (error) {
//       console.log("BACKEND ERROR:", error.response?.data);
//       console.log("STATUS:", error.response?.status);
//       console.log("SENT DATA:", productData);

//       return rejectWithValue(
//         error.response?.data?.message || "Product creation failed"
//       );
//     }
//   }
// );

// // UPDATE PRODUCT
// export const updateAdminProduct = createAsyncThunk(
//   "adminProducts/updateProduct",
//   async ({ id, productData }) => {
//     const response = await axios.put(
//       `${API_URL}/api/admin/products/${id}`,
//       productData,
//       {
//         headers: getAuthHeaders(),
//       }
//     );

//     return response.data;
//   }
// );

// // DELETE PRODUCT
// export const deleteProduct = createAsyncThunk(
//   "adminProducts/deleteProduct",
//   async (id) => {
//     await axios.delete(
//       `${API_URL}/api/admin/products/${id}`,
//       {
//         headers: getAuthHeaders(),
//       }
//     );

//     return id;
//   }
// );

// const adminProductSlice = createSlice({
//   name: "adminProducts",

//   initialState: {
//     products: [],
//     loading: false,
//     error: null,
//     currentPage: 1,
//     totalPages: 1,
//     totalProducts: 0,
//   },

//   reducers: {},

//   extraReducers: (builder) => {
//     builder

//       // FETCH PRODUCTS
//       .addCase(fetchAdminProducts.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })

//       .addCase(fetchAdminProducts.fulfilled, (state, action) => {
//         state.loading = false;

//         state.products = action.payload.products || [];
//         state.currentPage = action.payload.currentPage || 1;
//         state.totalPages = action.payload.totalPages || 1;

//         // Total products across the complete database
//         state.totalProducts = action.payload.totalProducts || 0;
//       })

//       .addCase(fetchAdminProducts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.error.message || "Failed to fetch products";
//       })

//       // CREATE PRODUCT
//       .addCase(createAdminProduct.fulfilled, (state, action) => {
//         const newProduct = action.payload.product;

//         if (newProduct) {
//           state.products.unshift(newProduct);
//           state.totalProducts += 1;
//         }
//       })

//       // UPDATE PRODUCT
//       .addCase(updateAdminProduct.fulfilled, (state, action) => {
//         const updatedProduct =
//           action.payload.product || action.payload;

//         const index = state.products.findIndex(
//           (product) => product._id === updatedProduct._id
//         );

//         if (index !== -1) {
//           state.products[index] = updatedProduct;
//         }
//       })

//       // DELETE PRODUCT
//       .addCase(deleteProduct.fulfilled, (state, action) => {
//         state.products = state.products.filter(
//           (product) => product._id !== action.payload
//         );

//         state.totalProducts = Math.max(
//           0,
//           state.totalProducts - 1
//         );
//       });
//   },
// });

// export default adminProductSlice.reducer;


//============================== ALPHA 1 


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_URL;

// ============================================
// AUTH HEADERS
// ============================================

const getAuthHeaders = () => {
  const token = localStorage.getItem("userToken");

  return {
    Authorization: `Bearer ${token}`,
  };
};

// ============================================
// FETCH ADMIN PRODUCTS
// ============================================

export const fetchAdminProducts = createAsyncThunk(
  "adminProducts/fetchProducts",
  async ({ page = 1, limit = 15, search = "" } = {}) => {
    const response = await axios.get(
      `${API_URL}/api/admin/products`,
      {
        params: { page, limit, search },
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  }
);

// ============================================
// CREATE ADMIN PRODUCT
// ============================================

export const createAdminProduct = createAsyncThunk(
  "adminProducts/createProduct",
  async (productData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/admin/products`,
        productData,
        {
          headers: getAuthHeaders(),
        }
      );

      return response.data;
    } catch (error) {
      console.log("PRODUCT CREATION ERROR:", error.response?.data);

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Product creation failed"
      );
    }
  }
);

// ============================================
// UPDATE ADMIN PRODUCT
// ============================================

export const updateAdminProduct = createAsyncThunk(
  "adminProducts/updateProduct",
  async ({ id, productData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/api/admin/products/${id}`,
        productData,
        {
          headers: getAuthHeaders(),
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Product update failed"
      );
    }
  }
);

// ============================================
// DELETE PRODUCT
// ============================================

export const deleteProduct = createAsyncThunk(
  "adminProducts/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(
        `${API_URL}/api/admin/products/${id}`,
        {
          headers: getAuthHeaders(),
        }
      );

      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Product deletion failed"
      );
    }
  }
);

// ============================================
// BULK UPDATE PURCHASE PRICES
// ============================================

export const bulkUpdatePurchasePrices = createAsyncThunk(
  "adminProducts/bulkUpdatePurchasePrices",
  async (products, { rejectWithValue }) => {
    try {
      if (!Array.isArray(products) || products.length === 0) {
        return rejectWithValue("No products provided.");
      }

      const response = await axios.post(
        `${API_URL}/api/admin/products/bulk-purchase-price`,
        {
          products,
        },
        {
          headers: getAuthHeaders(),
          timeout: 120000,
        }
      );

      const data = response.data;

      return {
        message: data.message || "Bulk update completed.",
        totalRows: Number(data.totalRows || products.length),
        validRows: Number(data.validRows || 0),
        matchedCount: Number(data.matchedCount || 0),
        updatedCount: Number(data.updatedCount || 0),
        unchangedCount: Number(data.unchangedCount || 0),
        failedCount: Number(data.failedCount || 0),
        failedProducts: Array.isArray(data.failedProducts)
          ? data.failedProducts
          : [],
      };
    } catch (error) {
      console.error(
        "BULK UPDATE ERROR:",
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Purchase price update failed"
      );
    }
  }
);

// ============================================
// INITIAL STATE
// ============================================

const initialState = {
  products: [],

  loading: false,
  error: null,

  currentPage: 1,
  totalPages: 1,
  totalProducts: 0,

  bulkUpdating: false,
  bulkUpdateResult: null,
  bulkUpdateError: null,
};

// ============================================
// ADMIN PRODUCT SLICE
// ============================================

const adminProductSlice = createSlice({
  name: "adminProducts",

  initialState,

  reducers: {
    clearBulkUpdateResult: (state) => {
      state.bulkUpdateResult = null;
      state.bulkUpdateError = null;
    },

    setBulkUpdateResult: (state, action) => {
      state.bulkUpdateResult = action.payload;
      state.bulkUpdateError = null;
      state.bulkUpdating = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // ======================================
      // FETCH PRODUCTS
      // ======================================

      .addCase(fetchAdminProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAdminProducts.fulfilled, (state, action) => {
        state.loading = false;

        state.products = action.payload.products || [];
        state.currentPage = action.payload.currentPage || 1;
        state.totalPages = action.payload.totalPages || 1;
        state.totalProducts = action.payload.totalProducts || 0;
      })

      .addCase(fetchAdminProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message || "Failed to fetch products";
      })

      // ======================================
      // CREATE PRODUCT
      // ======================================

      .addCase(createAdminProduct.fulfilled, (state, action) => {
        const newProduct = action.payload.product;

        if (newProduct) {
          state.products.unshift(newProduct);
          state.totalProducts += 1;
        }
      })

      // ======================================
      // UPDATE PRODUCT
      // ======================================

      .addCase(updateAdminProduct.fulfilled, (state, action) => {
        const updatedProduct =
          action.payload.product || action.payload;

        const index = state.products.findIndex(
          (product) => product._id === updatedProduct._id
        );

        if (index !== -1) {
          state.products[index] = updatedProduct;
        }
      })

      // ======================================
      // DELETE PRODUCT
      // ======================================

      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(
          (product) => product._id !== action.payload
        );

        state.totalProducts = Math.max(
          0,
          state.totalProducts - 1
        );
      })

      // ======================================
      // BULK UPDATE - PENDING
      // ======================================

      .addCase(bulkUpdatePurchasePrices.pending, (state) => {
        state.bulkUpdating = true;
        state.bulkUpdateError = null;
      })

      // ======================================
      // BULK UPDATE - FULFILLED
      // ======================================

      .addCase(bulkUpdatePurchasePrices.fulfilled, (state, action) => {
        state.bulkUpdating = false;
        state.bulkUpdateResult = action.payload;
      })

      // ======================================
      // BULK UPDATE - REJECTED
      // ======================================

      .addCase(bulkUpdatePurchasePrices.rejected, (state, action) => {
        state.bulkUpdating = false;

        state.bulkUpdateError =
          action.payload || "Purchase price update failed";
      });
  },
});

// ============================================
// EXPORT ACTIONS
// ============================================

export const {
  clearBulkUpdateResult,
  setBulkUpdateResult,
} = adminProductSlice.actions;

// ============================================
// EXPORT REDUCER
// ============================================

export default adminProductSlice.reducer;
