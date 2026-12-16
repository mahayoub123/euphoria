import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, ApiError } from "../api/http";
import { useShopT } from "../i18n/shopText";
import { fetchCart, resetCart } from "../store/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/typedHooks";
import type { Address, Order } from "../types/shop";

const emptyAddress = {
  fullName: "",
  street: "",
  city: "",
  postalCode: "",
  country: "",
  phone: "",
};

export default function CheckoutPage() {
  const { t, money } = useShopT();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cart = useAppSelector((s) => s.cart);

  const [saved, setSaved] = useState<Address[]>([]);
  const [addressId, setAddressId] = useState<string>("");
  const [address, setAddress] = useState(emptyAddress);
  const [payment, setPayment] = useState<"cod" | "card">("cod");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dispatch(fetchCart());
    api<{ items: Address[] }>("/api/account/addresses").then((d) => {
      setSaved(d.items);
      if (d.items[0]) setAddressId(d.items[0].id);
    });
  }, [dispatch]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const order = await api<Order>("/api/checkout", {
        method: "POST",
        body: {
          paymentMethod: payment,
          ...(addressId ? { addressId } : { address }),
        },
      });
      dispatch(resetCart());
      navigate(`/account/orders/${order.id}`, { state: { placed: true } });
    } catch (err) {
      setError(err instanceof ApiError ? err.code : t("errorGeneric"));
    } finally {
      setBusy(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="mb-4">{t("cartEmpty")}</p>
        <Link to="/shop" className="underline">
          {t("continueShopping")}
        </Link>
      </div>
    );
  }

  const field = (key: keyof typeof emptyAddress, label: string) => (
    <label className="block text-sm">
      {label}
      <input
        className="mt-1 w-full rounded-lg border px-3 py-2"
        value={address[key]}
        onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
        required={key !== "phone"}
      />
    </label>
  );

  return (
    <form
      onSubmit={submit}
      className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-3"
    >
      <div className="space-y-6 lg:col-span-2">
        <h1 className="text-2xl font-bold">{t("checkout")}</h1>

        <section className="space-y-3 rounded-xl border p-5">
          <h2 className="font-semibold">{t("shippingAddress")}</h2>

          {saved.map((a) => (
            <label
              key={a.id}
              className="flex items-start gap-3 rounded-lg border p-3 text-sm"
            >
              <input
                type="radio"
                name="address"
                checked={addressId === a.id}
                onChange={() => setAddressId(a.id)}
              />
              <span>
                {a.fullName}, {a.street}, {a.postalCode} {a.city}, {a.country}
              </span>
            </label>
          ))}

          <label className="flex items-center gap-3 text-sm">
            <input
              type="radio"
              name="address"
              checked={addressId === ""}
              onChange={() => setAddressId("")}
            />
            {t("newAddress")}
          </label>

          {addressId === "" && (
            <div className="grid gap-3 sm:grid-cols-2">
              {field("fullName", t("fullName"))}
              {field("phone", t("phone"))}
              {field("street", t("street"))}
              {field("city", t("city"))}
              {field("postalCode", t("postalCode"))}
              {field("country", t("country"))}
            </div>
          )}
        </section>

        <section className="space-y-3 rounded-xl border p-5">
          <h2 className="font-semibold">{t("payment")}</h2>
          {(["cod", "card"] as const).map((m) => (
            <label key={m} className="flex items-center gap-3 text-sm">
              <input
                type="radio"
                name="payment"
                checked={payment === m}
                onChange={() => setPayment(m)}
              />
              {t(m)}
            </label>
          ))}
        </section>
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
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          disabled={busy}
          className="w-full rounded-lg bg-black py-3 text-white disabled:bg-gray-400"
        >
          {t("placeOrder")}
        </button>
      </aside>
    </form>
  );
}
