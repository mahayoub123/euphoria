import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import FormMessage from "../components/FormMessage";
import PasswordField from "../components/PasswordField";
import SocialButtons from "../components/SocialButtons";
import TextField from "../components/TextField";
import { useAppDispatch, useAppSelector, useT } from "../store";
import { clearError, login } from "../store/authSlice";
import signinHero from "../assets/signup.png";

export default function SignInPage() {
  const { t } = useT();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const status = useAppSelector((s) => s.auth.status);
  const user = useAppSelector((s) => s.auth.user);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (user) navigate("/home", { replace: true });
  }, [user, navigate]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(login({ identifier: identifier.trim(), password }));
  };

  return (
    <AuthLayout image={signinHero}>
      <h1 className="mb-8 text-2xl font-semibold">{t("signInTitle")}</h1>
      <SocialButtons />
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <TextField
          id="identifier"
          label={t("identifier")}
          value={identifier}
          autoComplete="username"
          onChange={setIdentifier}
        />
        <PasswordField
          value={password}
          autoComplete="current-password"
          onChange={setPassword}
        />
        <div className="text-right text-xs">
          <a href="#" className="underline">
            {t("forgot")}
          </a>
        </div>
        <FormMessage successKey="loginSuccess" />
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-11 w-full rounded-md bg-brand text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-60 sm:w-40"
        >
          {status === "loading" ? t("loading") : t("signIn")}
        </button>
        <p className="text-xs text-neutral-600">
          {t("noAccount")}{" "}
          <Link to="/signup" className="underline">
            {t("signUpLink")}
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
