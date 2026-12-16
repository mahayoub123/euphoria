import { useEffect } from "react";
import { Link } from "react-router-dom";
import ProductImage from "../../components/ProductImage";
import { useShopT } from "../../i18n/shopText";
import { fetchWishlist, toggleWishlist } from "../../store/wishlistSlice";
import { useAppDispatch, useAppSelector } from "../../store/typedHooks";

export default function WishlistPage() {
  const { t, money, lang } = useShopT();
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.wishlist);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  if (loading && items.length === 0) return <p>{t("loading")}</p>;

  if (items.length === 0) {
    return (
      <div className="space-y-3">
        <p>{t("noWishlist")}</p>
        <Link to="/shop" className="underline">
          {t("continueShopping")}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{t("wishlist")}</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-xl border">
            <ProductImage
              imageKey={p.id}
              alt={lang === "de" ? p.nameDe : p.name}
              className="h-48 w-full"
            />
            <div className="space-y-2 p-3">
              <p className="font-semibold">
                {lang === "de" ? p.nameDe : p.name}
              </p>
              <p>{money(p.price)}</p>
              <div className="flex gap-2 text-sm">
                <Link
                  to="/shop"
                  className="flex-1 rounded-lg bg-black py-2 text-center text-white"
                >
                  {t("addToCart")}
                </Link>
                <button
                  onClick={() =>
                    dispatch(toggleWishlist({ productId: p.id, add: false }))
                  }
                  className="rounded-lg border px-3 text-red-600"
                >
                  {t("remove")}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
