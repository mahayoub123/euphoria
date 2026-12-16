import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api/http";
import { useShopT } from "../../i18n/shopText";
import type { Order } from "../../types/shop";

export default function MyOrdersPage() {
  const { t, money, date } = useShopT();
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    api<{ items: Order[] }>("/api/orders").then((d) => setOrders(d.items));
  }, []);

  if (!orders) return <p>{t("loading")}</p>;
  if (orders.length === 0) return <p>{t("noOrders")}</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{t("myOrders")}</h2>
      {orders.map((o) => (
        <div
          key={o.id}
          className="flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="text-sm">
            <p className="font-semibold">{o.number}</p>
            <p className="text-gray-500">{date(o.createdAt)}</p>
          </div>
          <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs">
            {t(o.status)}
          </span>
          <p className="font-semibold">{money(o.total)}</p>
          <Link to={`/account/orders/${o.id}`} className="text-sm underline">
            {t("viewDetails")}
          </Link>
        </div>
      ))}
    </div>
  );
}
