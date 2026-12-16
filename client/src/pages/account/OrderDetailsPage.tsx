import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { api } from "../../api/http";
import { useShopT } from "../../i18n/shopText";
import type { Order } from "../../types/shop";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const { t, money, date, lang } = useShopT();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api<Order>(`/api/orders/${id}`)
      .then(setOrder)
      .catch(() => setError(true));
  }, [id]);

  if (error) return <p>{t("errorGeneric")}</p>;
  if (!order) return <p>{t("loading")}</p>;

  return (
    <div className="max-w-2xl space-y-6">
      {(location.state as { placed?: boolean } | null)?.placed && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {t("orderPlaced")}
        </p>
      )}

      <Link to="/account/orders" className="text-sm underline">
        ← {t("back")}
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">
          {t("order")} {order.number}
        </h2>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
          {t(order.status)}
        </span>
      </div>
      <p className="text-sm text-gray-500">{date(order.createdAt)}</p>

      <div className="divide-y rounded-xl border">
        {order.items.map((i, idx) => (
          <div key={idx} className="flex justify-between p-4 text-sm">
            <div>
              <p className="font-medium">{lang === "de" ? i.nameDe : i.name}</p>
              <p className="text-gray-500">
                {t("size")}: {i.size} · {t("qty")}: {i.quantity}
              </p>
            </div>
            <p>{money(i.unitPrice * i.quantity)}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2 rounded-xl border p-4 text-sm">
        <div className="flex justify-between">
          <span>{t("subtotal")}</span>
          <span>{money(order.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>{t("shipping")}</span>
          <span>
            {order.shipping === 0 ? t("free") : money(order.shipping)}
          </span>
        </div>
        <div className="flex justify-between border-t pt-2 font-bold">
          <span>{t("total")}</span>
          <span>{money(order.total)}</span>
        </div>
      </div>

      <div className="grid gap-4 text-sm sm:grid-cols-2">
        <div className="rounded-xl border p-4">
          <p className="mb-1 font-semibold">{t("shippingAddress")}</p>
          <p>{order.address.fullName}</p>
          <p>{order.address.street}</p>
          <p>
            {order.address.postalCode} {order.address.city}
          </p>
          <p>{order.address.country}</p>
        </div>
        <div className="rounded-xl border p-4">
          <p className="mb-1 font-semibold">{t("payment")}</p>
          <p>{t(order.paymentMethod)}</p>
        </div>
      </div>
    </div>
  );
}
