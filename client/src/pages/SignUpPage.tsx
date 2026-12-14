import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import FormMessage from "../components/FormMessage";
import PasswordField from "../components/PasswordField";
import SocialButtons from "../components/SocialButtons";
import TextField from "../components/TextField";
import { useAppDispatch, useAppSelector, useT } from "../store";
import { clearError, register } from "../store/authSlice";
import authHero from "../assets/girls.png";

export default function SignUpPage() {
  const { t } = useT();
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.auth.status);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(
      register({ username: username.trim(), email: email.trim(), password }),
    );
  };

  return (
    <AuthLayout image={authHero}>
      <h1 className="mb-8 text-2xl font-semibold">{t("signUpTitle")}</h1>
      <SocialButtons />
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <TextField
          id="username"
          label={t("username")}
          value={username}
          autoComplete="username"
          onChange={setUsername}
        />
        <TextField
          id="email"
          type="email"
          label={t("email")}
          value={email}
          autoComplete="email"
          onChange={setEmail}
        />
        <PasswordField
          value={password}
          autoComplete="new-password"
          onChange={setPassword}
        />
        <FormMessage successKey="registerSuccess" />
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-11 w-full rounded-md bg-brand text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-60 sm:w-48"
        >
          {status === "loading" ? t("loading") : t("createAccount")}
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
