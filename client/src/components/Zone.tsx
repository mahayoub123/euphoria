import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/index";
import type { Zone } from "../store/zoneSlice";
import { useT } from "../store";

const Zone: React.FC = () => {
  const zones = useSelector((state: RootState) => state.zone);
  const { t } = useT();

  return (
    <section className="bg-[#EDEDED] text-[#3C4242] py-16 px-6 md:px-20">
      <div className="mb-12 text-center">
        <h2 className="font-lexend text-3xl md:text-4xl font-bold text-[#3C4242]">
          {t("zone")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {zones.map((zone: Zone) => (
          <div key={zone.id} className="bg-[#EDEDED] transition">
            <img
              src={zone.image}
              alt="Zone image"
              className="w-full h-auto rounded-lg"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Zone;
