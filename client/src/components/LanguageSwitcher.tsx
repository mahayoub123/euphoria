import { useAppDispatch, useAppSelector } from "../store";
import { setLang } from "../store/langSlice";
import type { Lang } from "../i18n/translations";

export default function LanguageSwitcher() {
  const dispatch = useAppDispatch();
  const lang = useAppSelector((s) => s.lang.current);

  const onChange = (value: Lang) => {
    localStorage.setItem("lang", value);
    document.documentElement.lang = value;
    dispatch(setLang(value));
  };

  return (
    <select
      value={lang}
      onChange={(e) => onChange(e.target.value as Lang)}
      aria-label="Language"
      className="w-[4.5rem] cursor-pointer bg-transparent text-xs outline-none sm:w-auto sm:text-sm"
    >
      <option value="en">English (United States)</option>
      <option value="de">Deutsch (Deutschland)</option>
    </select>
  );
}
