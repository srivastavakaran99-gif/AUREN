import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// Convert filter values into URL-friendly format
const appendQueryParam = (query, key, value) => {
  if (value === null || value === undefined || value === "") {
    return;
  }

  if (Array.isArray(value)) {
    if (value.length > 0) {
      query.append(key, value.join(","));
    }
    return;
  }

  query.append(key, String(value));
};

// Extract meaningful API error messages
const getErrorMessage = (error, fallbackMessage) => {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    fallbackMessage
  );
};

// Build query parameters
const buildProductsQuery = (filters = {}) => {
  const {
    collection,
    size,
    color,
    gender,
    minPrice,
    maxPrice,
    sortBy,
    search,
    category,
    material,
    brand,
    currency = "USD",
    limit = 12,
    page = 1,
    random = false,
  } = filters;

  const query = new URLSearchParams();

  appendQueryParam(query, "collection", collection);
  appendQueryParam(query, "size", size);
  appendQueryParam(query, "color", color);
  appendQueryParam(query, "gender", gender);
  appendQueryParam(query, "minPrice", minPrice);
  appendQueryParam(query, "maxPrice", maxPrice);
  appendQueryParam(query, "sortBy", sortBy);
  appendQueryParam(query, "material", material);
  appendQueryParam(query, "brands", brand);
  appendQueryParam(query, "category", category);
  appendQueryParam(query, "search", search);
  appendQueryParam(query, "currency", currency);
  appendQueryParam(query, "page", page);
  appendQueryParam(query, "limit", limit);
  appendQueryParam(query, "random", random);

  return query.toString();
};

// Fetch products using sidebar filters
export const fetchProductsByFilters = createAsyncThunk(
  "products/fetchByFilters",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const query = buildProductsQuery(filters);

      const response = await axios.get(
        `${BACKEND_URL}/api/products?${query}`
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to fetch filtered products.")
      );
    }
  }
);

// Fetch products using AI search
export const fetchProductsByAI = createAsyncThunk(
  "products/fetchByAI",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const query = buildProductsQuery(filters);

      const response = await axios.get(
        `${BACKEND_URL}/api/products/search?${query}`
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to search products using AI.")
      );
    }
  }
);

// Fetch a single product
export const fetchProductDetails = createAsyncThunk(
  "products/fetchProductDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${BACKEND_URL}/api/products/${id}`
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to fetch product details.")
      );
    }
  }
);

// Update a product
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, productData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${BACKEND_URL}/api/admin/products/${id}`,
        productData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to update product.")
      );
    }
  }
);

// Fetch similar products
export const fetchSimilarProducts = createAsyncThunk(
  "products/fetchSimilarProducts",
  async ({ id }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${BACKEND_URL}/api/products/similar/${id}`
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to fetch similar products.")
      );
    }
  }
);

const initialState = {
  products: [],
  selectedProduct: null,
  similarProducts: [],

  // Pagination
  currentPage: 1,
  totalPages: 1,
  totalProducts: 0,

  // Product list loading and error
  loading: false,
  error: null,
  currentRequestId: null,

  // Product details loading and error
  detailsLoading: false,
  detailsError: null,

  // Similar products loading and error
  similarLoading: false,
  similarError: null,

  // Update product loading and error
  updateLoading: false,
  updateError: null,

  // Filters
  filters: {
    category: "",
    size: "",
    color: "",
    gender: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    sortBy: "",
    search: "",
    material: "",
    collection: "",
  },
};

const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    setFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },

    clearFilters: (state) => {
      state.filters = {
        category: "",
        size: "",
        color: "",
        gender: "",
        brand: "",
        minPrice: "",
        maxPrice: "",
        sortBy: "",
        search: "",
        material: "",
        collection: "",
      };

      state.currentPage = 1;
    },
  },

  extraReducers: (builder) => {
    builder

      // Filter API - Pending
      .addCase(fetchProductsByFilters.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.currentRequestId = action.meta.requestId;
      })

      // AI API - Pending
      .addCase(fetchProductsByAI.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.currentRequestId = action.meta.requestId;
      })

      // Filter API - Fulfilled
      .addCase(fetchProductsByFilters.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.loading = false;
        state.currentRequestId = null;

        const data = action.payload;

        if (Array.isArray(data)) {
          state.products = data;
          state.currentPage = 1;
          state.totalPages = 1;
          state.totalProducts = data.length;
          return;
        }

        state.products = data?.products || [];
        state.currentPage = data?.currentPage ?? 1;
        state.totalPages = data?.totalPages ?? 1;
        state.totalProducts = data?.totalProducts ?? 0;
      })

      // AI API - Fulfilled
      .addCase(fetchProductsByAI.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.loading = false;
        state.currentRequestId = null;

        const data = action.payload;

        if (Array.isArray(data)) {
          state.products = data;
          state.currentPage = 1;
          state.totalPages = 1;
          state.totalProducts = data.length;
          return;
        }

        state.products = data?.products || [];
        state.currentPage = data?.currentPage ?? 1;
        state.totalPages = data?.totalPages ?? 1;
        state.totalProducts = data?.totalProducts ?? 0;
      })

      // Filter API - Rejected
      .addCase(fetchProductsByFilters.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.loading = false;
        state.currentRequestId = null;

        state.error =
          action.payload ||
          action.error.message ||
          "Failed to fetch products.";
      })

      // AI API - Rejected
      .addCase(fetchProductsByAI.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.loading = false;
        state.currentRequestId = null;

        state.error =
          action.payload ||
          action.error.message ||
          "Failed to search products.";
      })

      // Product details - Pending
      .addCase(fetchProductDetails.pending, (state) => {
        state.detailsLoading = true;
        state.detailsError = null;
        state.selectedProduct = null;
      })

      // Product details - Fulfilled
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.selectedProduct = action.payload;
      })

      // Product details - Rejected
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.detailsLoading = false;

        state.detailsError =
          action.payload ||
          action.error.message ||
          "Failed to fetch product details.";
      })

      // Update product - Pending
      .addCase(updateProduct.pending, (state) => {
        state.updateLoading = true;
        state.updateError = null;
      })

      // Update product - Fulfilled
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.updateLoading = false;

        const updatedProduct = action.payload;

        const index = state.products.findIndex(
          (product) => product._id === updatedProduct._id
        );

        if (index !== -1) {
          state.products[index] = updatedProduct;
        }

        if (state.selectedProduct?._id === updatedProduct._id) {
          state.selectedProduct = updatedProduct;
        }
      })

      // Update product - Rejected
      .addCase(updateProduct.rejected, (state, action) => {
        state.updateLoading = false;

        state.updateError =
          action.payload ||
          action.error.message ||
          "Failed to update product.";
      })

      // Similar products - Pending
      .addCase(fetchSimilarProducts.pending, (state) => {
        state.similarLoading = true;
        state.similarError = null;
      })

      // Similar products - Fulfilled
      .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
        state.similarLoading = false;

        state.similarProducts = Array.isArray(action.payload)
          ? action.payload
          : [];
      })

      // Similar products - Rejected
      .addCase(fetchSimilarProducts.rejected, (state, action) => {
        state.similarLoading = false;

        state.similarError =
          action.payload ||
          action.error.message ||
          "Failed to fetch similar products.";
      });
  },
});

export const { setFilters, clearFilters } = productsSlice.actions;

export default productsSlice.reducer;