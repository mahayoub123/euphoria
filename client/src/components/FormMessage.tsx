import { useAppSelector, useT } from "../store";
import type { TranslationKey } from "../i18n/translations";

export default function FormMessage({ successKey }: { successKey: TranslationKey }) {
  const { t } = useT();
  const { status, error } = useAppSelector((s) => s.auth);
  if (status === "failed" && error)
    return <p role="alert" className="text-sm text-red-600">{t(`err.${error}` as TranslationKey) ?? t("err.server_error")}</p>;
  if (status === "succeeded")
    return <p role="status" className="text-sm text-green-600">{t(successKey)}</p>;
  return null;
}
