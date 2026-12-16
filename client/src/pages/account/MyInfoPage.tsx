import { FormEvent, useEffect, useState } from "react";
import { api, ApiError } from "../../api/http";
import { useShopT } from "../../i18n/shopText";
import type { UserInfo } from "../../types/shop";

export default function MyInfoPage() {
  const { t } = useShopT();
  const [info, setInfo] = useState<UserInfo | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api<UserInfo>("/api/account/info")
      .then(setInfo)
      .catch(() => setError(t("errorGeneric")));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      setInfo(
        await api<UserInfo>("/api/account/info", { method: "PUT", body: info }),
      );
      setMessage(t("saved"));
    } catch (err) {
      setError(err instanceof ApiError ? err.code : t("errorGeneric"));
    }
  };

  if (!info) return <p>{t("loading")}</p>;

  const field = (key: keyof UserInfo, label: string, type = "text") => (
    <label className="block text-sm">
      {label}
      <input
        type={type}
        className="mt-1 w-full rounded-lg border px-3 py-2"
        value={info[key]}
        onChange={(e) => setInfo({ ...info, [key]: e.target.value })}
      />
    </label>
  );

  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <h2 className="text-xl font-bold">{t("myInfo")}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {field("firstName", t("firstName"))}
        {field("lastName", t("lastName"))}
        {field("username", t("username"))}
        {field("email", t("email"), "email")}
        {field("phone", t("phone"), "tel")}
        {field("birthDate", t("birthDate"), "date")}
      </div>
      {message && <p className="text-sm text-green-600">{message}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button className="rounded-lg bg-black px-6 py-2 text-white">
        {t("save")}
      </button>
    </form>
  );
}
