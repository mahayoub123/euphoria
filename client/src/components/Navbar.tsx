import { Link } from "react-router-dom";
import { LOGO_IMAGE } from "../config/images";
import { useT } from "../store";
import LanguageSwitcher from "./LanguageSwitcher";
import { SearchIcon } from "./Icons";

export default function Navbar() {
  const { t } = useT();
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-3 px-4 sm:px-8">
        <Link to="/login" className="shrink-0">
          {LOGO_IMAGE ? (
            <img src={LOGO_IMAGE} alt="Euphoria" className="h-8 w-auto" />
          ) : (
            // مكان الشعار / logo placeholder
            <span className="font-serif text-2xl font-bold italic">
              Euphoria
            </span>
          )}
        </Link>

        <label className="ml-4 hidden h-9 w-56 items-center gap-2 rounded-md bg-neutral-100 px-4 text-sm text-neutral-500 md:flex lg:ml-16">
          <SearchIcon />
          <input
            placeholder={t("search")}
            className="w-full bg-transparent outline-none"
          />
        </label>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <LanguageSwitcher />
          <Link
            to="/login"
            className="rounded-md bg-brand px-3 py-2 text-xs font-medium text-white hover:bg-brand-dark sm:px-8 sm:text-sm"
          >
            {t("login")}
          </Link>
          <Link
            to="/signup"
            className="rounded-md border border-neutral-400 px-3 py-2 text-xs font-medium text-brand hover:bg-neutral-50 sm:px-8 sm:text-sm"
          >
            {t("signUp")}
          </Link>
        </div>
      </div>
    </header>
  );
}
