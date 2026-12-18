import { useT } from "../store";
import { GoogleIcon, TwitterIcon } from "./Icons";

export default function SocialButtons() {
  const { t } = useT();
  const cls =
    "flex h-11 w-full items-center justify-center gap-2 rounded-md border border-neutral-500 text-sm font-medium text-brand hover:bg-neutral-50";
  return (
    <>
      <div className="space-y-3">
        <button type="button" className={cls}>
          <GoogleIcon />
          {t("google")}
        </button>
        <button type="button" className={cls}>
          <TwitterIcon />
          {t("twitter")}
        </button>
      </div>
      <div className="my-6 flex items-center gap-4 text-xs text-neutral-500">
        <span className="h-px flex-1 bg-neutral-300" />
        {t("or")}
        <span className="h-px flex-1 bg-neutral-300" />
      </div>
    </>
  );
}
