import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import auth from "./authSlice";
import lang from "./langSlice";
import { translations, TranslationKey } from "../i18n/translations";
import password from "./passwordSlice";
import homeReducer from "./homeSlice";
import modelsReducer from "./modelsSlice";
import zoneReducer from "./zoneSlice";
import menReducer from "./menSlice";
import womenReducer from "./womenSlice";
import feedbackSlice from "./feedbackSlice";
import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";

export const store = configureStore({
  reducer: {
    auth,
    lang,
    password,
    home: homeReducer,
    models: modelsReducer,
    zone: zoneReducer,
    men: menReducer,
    women: womenReducer,
    feedback: feedbackSlice,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/** Translation hook: const { t, lang } = useT(); t("signIn") */
export function useT() {
  const lang = useAppSelector((s) => s.lang.current);
  const t = (key: TranslationKey) => translations[lang][key];
  return { t, lang };
}
