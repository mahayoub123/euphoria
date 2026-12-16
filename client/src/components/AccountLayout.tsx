import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearToken } from "../api/http";
import { useShopT } from "../i18n/shopText";
import { useAppDispatch } from "../store/typedHooks";
import { resetCart } from "../store/cartSlice";
import { resetWishlist } from "../store/wishlistSlice";

export default function AccountLayout() {
  const { t } = useShopT();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const links = [
    { to: "/account/info", label: t("myInfo") },
    { to: "/account/details", label: t("myDetails") },
    { to: "/account/orders", label: t("myOrders") },
    { to: "/account/wishlist", label: t("wishlist") },
  ];

  const logout = () => {
    clearToken();
    dispatch(resetCart());
    dispatch(resetWishlist());
    navigate("/login");
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="md:w-56 md:shrink-0">
        <h1 className="mb-4 text-xl font-bold">{t("myAccount")}</h1>
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <button
            onClick={logout}
            className="whitespace-nowrap rounded-lg px-4 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
          >
            {t("logout")}
          </button>
        </nav>
      </aside>

      <section className="min-w-0 flex-1">
        <Outlet />
      </section>
    </div>
  );
}
