import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import SocialButtons from "../components/SocialButtons";
import TextField from "../components/TextField";
import { REGISTER_HERO_IMAGE } from "../config/images";
import type { TranslationKey } from "../i18n/translations";
import { useAppDispatch, useAppSelector, useT } from "../store";
import { clearError, register } from "../store/authSlice";

interface Errors {
  email?: string;
  password?: string;
  agree?: string;
}

export default function RegisterPage() {
  const { t } = useT();
  const dispatch = useAppDispatch();
  const { status, error: serverError } = useAppSelector((s) => s.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      next.email = t("err.invalid_email");
    if (password.length < 8) next.password = t("err.weak_password_8");
    if (!agree) next.agree = t("err.terms_required");
    setErrors(next);
    if (Object.keys(next).length) return;
    dispatch(register({ email: email.trim(), password, newsletter }));
  };

  // أخطاء الباك إند الخاصة بالإيميل تظهر تحت الحقل
  const emailServerError =
    serverError === "user_exists" || serverError === "invalid_email"
      ? t(`err.${serverError}` as TranslationKey)
      : undefined;

  const checkbox = "h-3.5 w-3.5 shrink-0 accent-brand";

  return (
    <AuthLayout image={REGISTER_HERO_IMAGE}>
      <h1 className="text-2xl font-semibold">{t("signUp")}</h1>
      <p className="mb-6 mt-1 text-xs text-neutral-500">
        {t("signUpSubtitle")}
      </p>

      <SocialButtons />

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <TextField
          id="email"
          type="email"
          label={t("email")}
          value={email}
          placeholder={t("emailPlaceholder")}
          autoComplete="email"
          error={errors.email ?? emailServerError}
          onChange={setEmail}
        />

        <PasswordField
          value={password}
          autoComplete="new-password"
          hint={t("passwordHint")}
          error={errors.password}
          onChange={setPassword}
        />

        <div className="space-y-2 text-xs text-neutral-700">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className={checkbox}
            />
            <span>
              {t("agreePrefix")}{" "}
              <a href="#" className="underline">
                {t("terms")}
              </a>{" "}
              {t("agreeAnd")}{" "}
              <a href="#" className="underline">
                {t("privacy")}
              </a>{" "}
              {t("agreeSuffix")}
            </span>
          </label>
          {errors.agree && (
            <p role="alert" className="text-red-600">
              {errors.agree}
            </p>
          )}

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={newsletter}
              onChange={(e) => setNewsletter(e.target.checked)}
              className={checkbox}
            />
            <span>{t("newsletter")}</span>
          </label>
        </div>

        {status === "succeeded" && (
          <p role="status" className="text-sm text-green-600">
            {t("registerSuccess")}
          </p>
        )}
        {status === "failed" && serverError && !emailServerError && (
          <p role="alert" className="text-sm text-red-600">
            {t(`err.${serverError}` as TranslationKey)}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="h-11 w-full rounded-md bg-brand text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-60 sm:w-40"
        >
          {status === "loading" ? t("loading") : t("signUp")}
        </button>

        <p className="text-xs text-neutral-600">
          {t("haveAccount")}{" "}
          <Link to="/login" className="underline">
            {t("signInLink")}
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
