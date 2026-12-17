import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../store/index";
import { useT } from "../store";
import type { Women as WomenType } from "../store/womenSlice";

const Women: React.FC = () => {
  const models = useSelector((state: RootState) => state.women);
  const { t } = useT();
  const navigate = useNavigate();

  const handleViewProduct = (id: number | string) => {
    navigate(`/product/women/${id}`);
  };
  return (
    <section className="bg-[#EDEDED] text-[#3C4242] py-16 px-6 md:px-20">
      <div className="mb-12 text-center">
        <h2 className="font-lexend text-3xl md:text-4xl font-bold text-[#3C4242]">
          {t("women")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {models.map((model: WomenType) => (
          <div
            key={model.id}
            className="group relative overflow-hidden rounded-lg bg-[#EDEDED]"
          >
            <img
              src={model.image}
              alt="Model image"
              className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-105"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/40">
              <button
                onClick={() => handleViewProduct(model.id)}
                className="translate-y-4 rounded-md bg-white px-8 py-3 text-sm font-semibold text-[#3C4242] opacity-0 shadow-lg transition-all duration-300 hover:bg-[#3C4242] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
              >
                View Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Women;
