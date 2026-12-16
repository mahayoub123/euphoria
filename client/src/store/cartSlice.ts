import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/http";
import type { Cart } from "../types/shop";

const empty: Cart = { items: [], count: 0, subtotal: 0, shipping: 0, total: 0 };

interface CartState extends Cart {
  loading: boolean;
  error: string | null;
}

const initialState: CartState = { ...empty, loading: false, error: null };

export const fetchCart = createAsyncThunk("cart/fetch", () =>
  api<Cart>("/api/cart"),
);

export const addToCart = createAsyncThunk(
  "cart/add",
  (p: { productId: string; size: string; quantity?: number }) =>
    api<Cart>("/api/cart", { method: "POST", body: p }),
);

export const updateCartItem = createAsyncThunk(
  "cart/update",
  (p: { itemId: string; quantity: number }) =>
    api<Cart>(`/api/cart/${p.itemId}`, {
      method: "PATCH",
      body: { quantity: p.quantity },
    }),
);

export const removeCartItem = createAsyncThunk(
  "cart/remove",
  (itemId: string) => api<Cart>(`/api/cart/${itemId}`, { method: "DELETE" }),
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    resetCart: () => initialState,
  },
  extraReducers: (builder) => {
    const apply = (state: CartState, action: { payload: Cart }) => {
      Object.assign(state, action.payload, { loading: false, error: null });
    };
    builder
      .addCase(fetchCart.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchCart.fulfilled, apply)
      .addCase(addToCart.fulfilled, apply)
      .addCase(updateCartItem.fulfilled, apply)
      .addCase(removeCartItem.fulfilled, apply)
      .addCase(fetchCart.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? "error";
      });
  },
});

export const { resetCart } = cartSlice.actions;
export default cartSlice.reducer;
