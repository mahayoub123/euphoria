import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/index";
import type { Models } from "../store/modelsSlice";
import { useT } from "../store";

const Models: React.FC = () => {
  const models = useSelector((state: RootState) => state.models);
  const { t } = useT();

  return (
    <section className="bg-[#EDEDED] text-[#3C4242] py-16 px-6 md:px-20">
      <div className="mb-12 text-center">
        <h2 className="font-lexend text-3xl md:text-4xl font-bold text-[#3C4242]">
          {t("section")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {models.map((model: Models) => (
          <div key={model.id} className="bg-[#EDEDED] transition">
            <img
              src={model.image}
              alt="Model image"
              className="w-full h-auto rounded-lg"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Models;
