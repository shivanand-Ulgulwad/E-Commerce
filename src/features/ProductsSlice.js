


import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch(`https://dummyjson.com/products`);
    return res.json();
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    data: null,
    status: "idle",
    error: null,
    count: Number(localStorage.getItem("count")) || 0,
    items: localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [],
  },
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += 1; 
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.count += 1;
      localStorage.setItem("cart", JSON.stringify(state.items));
      localStorage.setItem("count", state.count);
    },

    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
      state.count = Math.max(0, state.items.length);
      localStorage.setItem("cart", JSON.stringify(state.items));
      localStorage.setItem("count", state.count);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.quantity = Math.max(1, quantity); 
      }
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { addItem, removeItem, updateQuantity } = productsSlice.actions;
export default productsSlice.reducer;

