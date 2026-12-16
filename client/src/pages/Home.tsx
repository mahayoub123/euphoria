import { useEffect } from "react";
import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import PromoCards from "../components/PromoCards";
import { useAppDispatch, useAppSelector, useT } from "../store";
import { fetchHome } from "../store/homeSlice";
import Models from "../components/Models";
import Zone from "../components/Zone";
import type { TranslationKey } from "../i18n/translations";
import Men from "../components/Men";
import Women from "../components/Women";
import Footer from "../components/Footer";
import Feedback from "../components/Feedback";
export default function Home() {
  const { t, lang } = useT();
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((s) => s.home);

  useEffect(() => {
    dispatch(fetchHome(lang));
  }, [dispatch, lang]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {loading && !data && (
        <div className="flex h-96 items-center justify-center text-gray-500">
          {t("home.loading")}
        </div>
      )}

      {error && !data && (
        <div className="flex h-96 flex-col items-center justify-center gap-3">
          <p className="text-red-500">{t("home.error")}</p>
          <button
            onClick={() => dispatch(fetchHome(lang))}
            className="rounded-md bg-black px-5 py-2 text-sm text-white"
          >
            {t("home.retry")}
          </button>
        </div>
      )}

      {data && (
        <main>
          <HeroSlider slides={data.slides} />
          <PromoCards promos={data.promos} />
          <Models />
          <Zone />
          <Men />
          <Women />
          <Feedback />
          <Footer />
        </main>
      )}
    </div>
  );
}
