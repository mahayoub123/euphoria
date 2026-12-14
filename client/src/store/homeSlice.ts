import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { HomeData, SearchResult } from "../types/home";
import type { Lang } from "../i18n/translations";
const API = import.meta.env.VITE_API_URL ?? "";

export const fetchHome = createAsyncThunk<
  HomeData,
  string,
  { rejectValue: string }
>("home/fetchHome", async (lang, { rejectWithValue }) => {
  try {
    const res = await fetch(`${API}/api/home?lang=${lang}`);
    if (!res.ok) throw new Error("failed");
    return (await res.json()) as HomeData;
  } catch {
    return rejectWithValue("home.error");
  }
});

export const searchProducts = createAsyncThunk<
  SearchResult[],
  { q: string; lang: string },
  { rejectValue: string }
>("home/search", async ({ q, lang }, { rejectWithValue }) => {
  try {
    const res = await fetch(
      `${API}/api/search?q=${encodeURIComponent(q)}&lang=${lang}`,
    );
    if (!res.ok) throw new Error("failed");
    return (await res.json()) as SearchResult[];
  } catch {
    return rejectWithValue("home.error");
  }
});

interface HomeState {
  data: HomeData | null;
  loading: boolean;
  error: string | null;
  results: SearchResult[];
}

const initialState: HomeState = {
  data: null,
  loading: false,
  error: null,
  results: [],
};

const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {
    clearResults(state) {
      state.results = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHome.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchHome.fulfilled, (s, a) => {
        s.loading = false;
        s.data = a.payload;
      })
      .addCase(fetchHome.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload ?? "home.error";
      })
      .addCase(searchProducts.fulfilled, (s, a) => {
        s.results = a.payload;
      });
  },
});

export const { clearResults } = homeSlice.actions;
export default homeSlice.reducer;
