import { FormEvent, useEffect, useState } from "react";
import { api, ApiError } from "../../api/http";
import { useShopT } from "../../i18n/shopText";
import type { Address } from "../../types/shop";

const empty = {
  fullName: "",
  street: "",
  city: "",
  postalCode: "",
  country: "",
  phone: "",
};

export default function MyDetailsPage() {
  const { t } = useShopT();
  const [list, setList] = useState<Address[]>([]);
  const [form, setForm] = useState(empty);
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [pwMessage, setPwMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ items: Address[] }>("/api/account/addresses").then((d) =>
      setList(d.items),
    );
  }, []);

  const addAddress = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const d = await api<{ items: Address[] }>("/api/account/addresses", {
        method: "POST",
        body: form,
      });
      setList(d.items);
      setForm(empty);
    } catch (err) {
      setError(err instanceof ApiError ? err.code : t("errorGeneric"));
    }
  };

  const remove = async (id: string) => {
    const d = await api<{ items: Address[] }>(`/api/account/addresses/${id}`, {
      method: "DELETE",
    });
    setList(d.items);
  };

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPwMessage("");
    setError("");
    try {
      await api("/api/account/password", { method: "PUT", body: pw });
      setPw({ currentPassword: "", newPassword: "" });
      setPwMessage(t("saved"));
    } catch (err) {
      setError(err instanceof ApiError ? err.code : t("errorGeneric"));
    }
  };

  const keys: [keyof typeof empty, string][] = [
    ["fullName", t("fullName")],
    ["phone", t("phone")],
    ["street", t("street")],
    ["city", t("city")],
    ["postalCode", t("postalCode")],
    ["country", t("country")],
  ];

  return (
    <div className="max-w-2xl space-y-10">
      <section className="space-y-4">
        <h2 className="text-xl font-bold">{t("addresses")}</h2>

        {list.map((a) => (
          <div
            key={a.id}
            className="flex items-start justify-between rounded-lg border p-3 text-sm"
          >
            <span>
              {a.fullName}, {a.street}, {a.postalCode} {a.city}, {a.country}
            </span>
            <button onClick={() => remove(a.id)} className="text-red-600">
              {t("delete")}
            </button>
          </div>
        ))}

        <form onSubmit={addAddress} className="grid gap-3 sm:grid-cols-2">
          {keys.map(([k, label]) => (
            <label key={k} className="block text-sm">
              {label}
              <input
                className="mt-1 w-full rounded-lg border px-3 py-2"
                value={form[k]}
                required={k !== "phone"}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              />
            </label>
          ))}

          <button className="rounded-lg bg-black px-6 py-2 text-white sm:col-span-2">
            {t("addAddress")}
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">{t("changePassword")}</h2>
        <form onSubmit={changePassword} className="space-y-3">
          <input
            type="password"
            placeholder={t("currentPassword")}
            className="w-full rounded-lg border px-3 py-2"
            value={pw.currentPassword}
            onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder={t("newPassword")}
            className="w-full rounded-lg border px-3 py-2"
            value={pw.newPassword}
            onChange={(e) => setPw({ ...pw, newPassword: e.target.value })}
            required
          />
          {pwMessage && <p className="text-sm text-green-600">{pwMessage}</p>}
          <button className="rounded-lg bg-black px-6 py-2 text-white">
            {t("save")}
          </button>
        </form>
      </section>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
