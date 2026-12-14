import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector, useT } from "../store";
import { clearResults, searchProducts } from "../store/homeSlice";
import { setLang } from "../store/langSlice"; // تحقق من اسم الـ action (انظر الملاحظة أدناه)
import type { TranslationKey } from "../i18n/translations";

const links: { to: string; key: TranslationKey }[] = [
  { to: "/shop", key: "nav.shop" },
  { to: "/men", key: "nav.men" },
  { to: "/women", key: "nav.women" },
  { to: "/combos", key: "nav.combos" },
  { to: "/joggers", key: "nav.joggers" },
];

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

export default function Navbar() {
  const { t, lang } = useT();
  const dispatch = useAppDispatch();
  const results = useAppSelector((s) => s.home.results);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const onSearch = (value: string) => {
    setQ(value);
    if (value.trim().length < 2) {
      dispatch(clearResults());
      return;
    }
    dispatch(searchProducts({ q: value, lang }));
  };

  const switchLang = () => dispatch(setLang(lang === "de" ? "en" : "de"));

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link to="/home" className="shrink-0">
          {/* ضع شعار Euphoria في public/images/logo.png */}
          <img src="/images/logo.png" alt="Euphoria" className="h-8 w-auto" />
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm ${isActive ? "font-semibold text-black" : "text-gray-600 hover:text-black"}`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        {/* Search */}
        <div className="relative hidden flex-1 md:block md:max-w-xs">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon d="M21 21l-4.3-4.3M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
          </span>
          <input
            value={q}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={t("nav.search")}
            className="w-full rounded-md bg-gray-100 py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-sky-400"
          />
          {results.length > 0 && (
            <ul className="absolute mt-1 w-full rounded-md border bg-white shadow-lg">
              {results.map((r) => (
                <li key={r.id}>
                  <Link
                    to={`/${r.category}`}
                    onClick={() => {
                      setQ("");
                      dispatch(clearResults());
                    }}
                    className="block px-3 py-2 text-sm hover:bg-gray-50"
                  >
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={switchLang}
            className="rounded-md bg-gray-100 px-2.5 py-2 text-xs font-semibold uppercase hover:bg-gray-200"
            aria-label="Change language"
          >
            {lang === "de" ? "EN" : "DE"}
          </button>
          <Link
            to="/wishlist"
            className="rounded-md bg-gray-100 p-2.5 hover:bg-gray-200"
            aria-label={t("nav.wishlist")}
          >
            <Icon d="M12 21s-7-4.6-9.3-9A5.3 5.3 0 0112 6.5 5.3 5.3 0 0121.3 12C19 16.4 12 21 12 21z" />
          </Link>
          <Link
            to="/account"
            className="hidden rounded-md bg-gray-100 p-2.5 hover:bg-gray-200 sm:block"
            aria-label={t("nav.account")}
          >
            <Icon d="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0" />
          </Link>
          <Link
            to="/cart"
            className="rounded-md bg-gray-100 p-2.5 hover:bg-gray-200"
            aria-label={t("nav.cart")}
          >
            <Icon d="M3 4h2l2.4 11h10.2L20 7H6.5M9 20a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
          </Link>
          <button
            className="rounded-md bg-gray-100 p-2.5 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <Icon
              d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t bg-white px-4 pb-4 lg:hidden">
          <input
            value={q}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={t("nav.search")}
            className="my-3 w-full rounded-md bg-gray-100 px-3 py-2 text-sm outline-none md:hidden"
          />
          <nav className="flex flex-col">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-gray-100 py-3 text-sm text-gray-700"
              >
                {t(l.key)}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
