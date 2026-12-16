import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProductImage from "../components/ProductImage";
import { useShopT } from "../i18n/shopText";
import { fetchCart, removeCartItem, updateCartItem } from "../store/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/typedHooks";

export default function CartPage() {
  const { t, money, lang } = useShopT();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cart = useAppSelector((s) => s.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  if (cart.loading && cart.items.length === 0) {
    return <p className="p-8 text-center">{t("loading")}</p>;
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="mb-4 text-lg">{t("cartEmpty")}</p>
        <Link to="/shop" className="rounded-lg bg-black px-6 py-2 text-white">
          {t("continueShopping")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <h1 className="text-2xl font-bold">{t("cart")}</h1>

        {cart.items.map((item) => (
          <div key={item.id} className="flex gap-4 rounded-xl border p-3">
            <ProductImage
              imageKey={item.product.id}
              alt={item.product.name}
              className="h-24 w-24 shrink-0 rounded-lg"
            />
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <p className="font-semibold">
                  {lang === "de" ? item.product.nameDe : item.product.name}
                </p>
                <p className="text-sm text-gray-500">
                  {t("size")}: {item.size}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    className="h-8 w-8 rounded border"
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      dispatch(
                        updateCartItem({
                          itemId: item.id,
                          quantity: item.quantity - 1,
                        }),
                      )
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="h-8 w-8 rounded border"
                    disabled={item.quantity >= 10}
                    onClick={() =>
                      dispatch(
                        updateCartItem({
                          itemId: item.id,
                          quantity: item.quantity + 1,
                        }),
                      )
                    }
                  >
                    +
                  </button>
                </div>
                <p className="font-semibold">
                  {money(item.product.price * item.quantity)}
                </p>
              </div>
            </div>
            <button
              onClick={() => dispatch(removeCartItem(item.id))}
              className="self-start text-sm text-red-600"
            >
              {t("remove")}
            </button>
          </div>
        ))}
      </div>

      <aside className="h-fit space-y-3 rounded-xl border p-5">
        <div className="flex justify-between">
          <span>{t("subtotal")}</span>
          <span>{money(cart.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>{t("shipping")}</span>
          <span>{cart.shipping === 0 ? t("free") : money(cart.shipping)}</span>
        </div>
        <div className="flex justify-between border-t pt-3 text-lg font-bold">
          <span>{t("total")}</span>
          <span>{money(cart.total)}</span>
        </div>
        <button
          onClick={() => navigate("/checkout")}
          className="w-full rounded-lg bg-black py-3 text-white"
        >
          {t("checkout")}
        </button>
      </aside>
    </div>
  );
}
