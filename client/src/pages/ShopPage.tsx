import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api, getToken } from "../api/http";
import ProductImage from "../components/ProductImage";
import { useShopT } from "../i18n/shopText";
import { addToCart, fetchCart } from "../store/cartSlice";
import { fetchWishlist, toggleWishlist } from "../store/wishlistSlice";
import { useAppDispatch, useAppSelector } from "../store/typedHooks";
import type { Product } from "../types/shop";

export default function ShopPage() {
  const { t, money, lang } = useShopT();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const wishlist = useAppSelector((s) => s.wishlist.items);
  const [products, setProducts] = useState<Product[]>([]);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const loggedIn = Boolean(getToken());

  useEffect(() => {
    api<{ items: Product[] }>("/api/products")
      .then((d) => setProducts(d.items))
      .catch(() => setMessage(t("errorGeneric")));

    if (loggedIn) {
      dispatch(fetchWishlist());
      dispatch(fetchCart());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loggedIn, dispatch]);

  // الشراء والمفضلة تتطلب تسجيل الدخول
  const requireLogin = () => {
    navigate("/login", { state: { from: location.pathname } });
  };

  const handleAdd = async (p: Product) => {
    if (!loggedIn) return requireLogin();
    const size = sizes[p.id];
    if (!size) return setMessage(t("selectSize"));
    setMessage("");
    try {
      await dispatch(addToCart({ productId: p.id, size })).unwrap();
    } catch {
      setMessage(t("errorGeneric"));
    }
  };

  const handleWish = (p: Product) => {
    if (!loggedIn) return requireLogin();
    const inList = wishlist.some((w) => w.id === p.id);
    dispatch(toggleWishlist({ productId: p.id, add: !inList }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">{t("shop")}</h1>

      {!loggedIn && (
        <p className="mb-4 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
          {t("loginRequired")}
        </p>
      )}
      {message && <p className="mb-4 text-sm text-red-600">{message}</p>}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => {
          const liked = wishlist.some((w) => w.id === p.id);
          return (
            <article key={p.id} className="overflow-hidden rounded-xl border">
              <div className="relative">
                <ProductImage
                  imageKey={p.id}
                  alt={lang === "de" ? p.nameDe : p.name}
                  className="h-64 w-full"
                />
                <button
                  onClick={() => handleWish(p)}
                  aria-label={t("wishlist")}
                  className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-lg shadow"
                >
                  {liked ? "♥" : "♡"}
                </button>
              </div>

              <div className="space-y-3 p-4">
                <h2 className="font-semibold">
                  {lang === "de" ? p.nameDe : p.name}
                </h2>
                <p className="text-sm text-gray-500">
                  {lang === "de" ? p.descriptionDe : p.description}
                </p>
                <p className="font-bold">{money(p.price)}</p>

                <div className="flex flex-wrap gap-2">
                  {p.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() =>
                        setSizes((prev) => ({ ...prev, [p.id]: s }))
                      }
                      className={`rounded border px-3 py-1 text-sm ${
                        sizes[p.id] === s
                          ? "border-black bg-black text-white"
                          : ""
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <button
                  disabled={!p.inStock}
                  onClick={() => handleAdd(p)}
                  className="w-full rounded-lg bg-black py-2 text-white disabled:bg-gray-300"
                >
                  {p.inStock ? t("addToCart") : t("outOfStock")}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
