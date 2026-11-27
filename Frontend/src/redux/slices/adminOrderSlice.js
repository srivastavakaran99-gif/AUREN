import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders`;

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("userToken")}`,
  },
});

// Fetch all orders (Admin only)
export const fetchAllOrders = createAsyncThunk(
  "adminOrders/fetchAllOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL, getAuthConfig());

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch orders"
      );
    }
  }
);

// Update order delivery status
export const updateOrderStatus = createAsyncThunk(
  "adminOrders/updateOrderStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/${id}`,
        { status },
        getAuthConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update order status"
      );
    }
  }
);

// Delete an order
export const deleteOrder = createAsyncThunk(
  "adminOrders/deleteOrder",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`, getAuthConfig());

      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete order"
      );
    }
  }
);

const adminOrderSlice = createSlice({
  name: "adminOrders",

  initialState: {
    orders: [],
    totalOrders: 0,
    totalSales: 0,
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Fetch all orders
      .addCase(fetchAllOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        // Backend array ya { orders: [...] } return kar sakta hai.
        const orders = Array.isArray(action.payload)
          ? action.payload
          : action.payload?.orders;
        state.orders = Array.isArray(orders) ? orders : [];

        state.totalOrders = state.orders.length;

        // Calculate total sales
        state.totalSales = state.orders.reduce((total, order) => {
          const price = Number(order.totalPrice) || 0;
          return total + price;
        }, 0);
      })

      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          "Failed to fetch orders";
      })

      // Update order status :-
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const updatedOrder =
          action.payload?.order || action.payload;

        if (!updatedOrder?._id) return;

        const orderIndex = state.orders.findIndex(
          (order) => order._id === updatedOrder._id
        );

        if (orderIndex !== -1) {
          state.orders[orderIndex] = {
            ...state.orders[orderIndex],
            ...updatedOrder,
          };
        }

        state.totalSales = state.orders.reduce((total, order) => {
          return total + (Number(order.totalPrice) || 0);
        }, 0);
      })

      // Delete order
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter(
          (order) => order._id !== action.payload
        );

        state.totalOrders = state.orders.length;

        state.totalSales = state.orders.reduce((total, order) => {
          return total + (Number(order.totalPrice) || 0);
        }, 0);
      });
  },
});

export default adminOrderSlice.reducer;

