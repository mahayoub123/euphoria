import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Lang } from "../i18n/translations";

const saved = localStorage.getItem("lang");
const initial: Lang = saved === "de" ? "de" : "en";

const langSlice = createSlice({
  name: "lang",
  initialState: { current: initial },
  reducers: {
    setLang(state, action: PayloadAction<Lang>) {
      state.current = action.payload;
    },
  },
});

export const { setLang } = langSlice.actions;
export default langSlice.reducer;
