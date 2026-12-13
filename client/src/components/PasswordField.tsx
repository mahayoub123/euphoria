import { useState } from "react";
import { useT } from "../store";
import { EyeOffIcon } from "./Icons";

interface Props {
  id?: string;
  label?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  hint?: string;
  error?: string;
}

export default function PasswordField({
  id = "password",
  label,
  value,
  onChange,
  autoComplete,
  hint,
  error,
}: Props) {
  const { t } = useT();
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs text-neutral-600">
        <label htmlFor={id}>{label ?? t("password")}</label>
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="flex items-center gap-1 text-neutral-500 hover:text-neutral-800"
        >
          <EyeOffIcon /> {visible ? t("hide") : t("show")}
        </button>
      </div>
      <input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-md border border-neutral-500 px-3 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
      />
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
      {hint && <p className="mt-2 text-xs text-neutral-500">{hint}</p>}
    </div>
  );
}
