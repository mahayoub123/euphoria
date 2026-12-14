import { FormEvent, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import restImg from "../assets/reset.png";
import type { TranslationKey } from "../i18n/translations";
import { useAppDispatch, useAppSelector, useT } from "../store";
import { clearPasswordState, resetPassword } from "../store/passwordSlice";
import resetHero from "../assets/reset.png";

interface Errors {
  password?: string;
  confirm?: string;
}

export default function ResetPasswordPage() {
  const { t } = useT();
  const dispatch = useAppDispatch();
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const { status, error: serverError } = useAppSelector((s) => s.password);

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    dispatch(clearPasswordState());
  }, [dispatch]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (password.length < 8) next.password = t("err.weak_password_8");
    if (confirm !== password) next.confirm = t("err.password_mismatch");
    setErrors(next);
    if (Object.keys(next).length) return;
    dispatch(resetPassword({ token, password }));
  };

  const generalError = !token
    ? t("err.invalid_token")
    : status === "failed" && serverError
      ? t(`err.${serverError}` as TranslationKey)
      : undefined;

  return (
    <AuthLayout image={resetHero}>
      <h1 className="text-2xl font-semibold">{t("resetTitle")}</h1>
      <p className="mb-6 mt-1 text-xs text-neutral-500">{t("resetSubtitle")}</p>

      {status === "succeeded" ? (
        <div className="space-y-4">
          <p role="status" className="text-sm text-green-600">
            {t("resetSuccess")}
          </p>
          <Link
            to="/login"
            className="inline-block rounded-md bg-brand px-8 py-3 text-sm font-medium text-white hover:bg-brand-dark"
          >
            {t("login")}
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <PasswordField
            id="new-password"
            label={t("password")}
            value={password}
            autoComplete="new-password"
            hint={t("passwordMin")}
            error={errors.password}
            onChange={setPassword}
          />
          <PasswordField
            id="confirm-password"
            label={t("confirmPassword")}
            value={confirm}
            autoComplete="new-password"
            error={errors.confirm}
            onChange={setConfirm}
          />

          {generalError && (
            <p role="alert" className="text-sm text-red-600">
              {generalError}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading" || !token}
            className="h-11 w-full rounded-md bg-brand text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-60 sm:w-40"
          >
            {status === "loading" ? t("loading") : t("resetButton")}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
