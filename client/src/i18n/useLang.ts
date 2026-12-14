import { useSyncExternalStore } from "react";
import { translations, type Lang, type TranslationKey } from "./translations";

const KEY = "lang";
let current: Lang = localStorage.getItem(KEY) === "de" ? "de" : "en";
const listeners = new Set<() => void>();

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export function setLang(l: Lang) {
  current = l;
  localStorage.setItem(KEY, l);
  listeners.forEach((cb) => cb());
}

export function useLang() {
  const lang = useSyncExternalStore(subscribe, () => current);
  const t = (key: TranslationKey) => translations[lang][key];
  return { lang, setLang, t };
}
