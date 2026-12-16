import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/http";
import type { Product } from "../types/shop";

// ملاحظة: المنتجات القادمة من الباك إند لا تحتوي على صورة.
// الصورة تُعرض في الفرونت عبر <ProductImage productId={product.id} />

interface WishlistState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: WishlistState = {
  items: [],
  loading: false,
  error: null,
};

interface WishlistResponse {
  items: Product[];
}

export const fetchWishlist = createAsyncThunk("wishlist/fetch", () =>
  api<WishlistResponse>("/api/wishlist"),
);

export const toggleWishlist = createAsyncThunk(
  "wishlist/toggle",
  (payload: { productId: string; add: boolean }) =>
    api<WishlistResponse>(`/api/wishlist/${payload.productId}`, {
      method: payload.add ? "POST" : "DELETE",
    }),
);

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    resetWishlist: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.loading = false;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "error";
      })
      // Toggle
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.error = null;
      })
      .addCase(toggleWishlist.rejected, (state, action) => {
        state.error = action.error.message ?? "error";
      });
  },
});

export const { resetWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
