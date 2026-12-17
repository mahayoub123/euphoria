import React from "react";
import G1 from "../assets/G1.svg";
import G2 from "../assets/G2.svg";
import G3 from "../assets/G3.svg";
import G4 from "../assets/G4.svg";
import logo from "../assets/Logo.png";
import { useT } from "../store";
const Footer: React.FC = () => {
  const { t } = useT();
  return (
    <footer className="bg-[#3C4242] text-gray-300">
      <div className="border-t border-gray-700 py-10">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col items-center gap-8">
          <div className="text-center">
            <img
              className="text-lime-400 text-2xl font-bold"
              src={logo}
              alt="logo"
            />
          </div>

          <ul className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
            <li className="font-lexend hover:text-lime-400 transition cursor-pointer">
              <a href="shop">{t("Shop")}</a>
            </li>
            <li className="font-lexend hover:text-lime-400 transition cursor-pointer">
              <a href="men">{t("Men")} </a>
            </li>
            <li className="font-lexend hover:text-lime-400 transition cursor-pointer">
              <a href="women">{t("Women")}</a>
            </li>
          </ul>

          <div className="flex flex-col md:flex-row items-center gap-6 text-gray-400 text-sm">
            <p className="font-lexend">{t("footerEmail")}</p>
            <p className="font-lexend">{t("footerPhone")}</p>
            <p className="font-lexend">{t("footerAddress")}</p>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#151515] hover:bg-lime-400 hover:text-black transition"
            >
              <img src={G1} alt="icon" />
            </a>
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#151515] hover:bg-lime-400 hover:text-black transition"
            >
              <img src={G2} alt="icon" />
            </a>

            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#151515] hover:bg-lime-400 hover:text-black transition"
            >
              <img src={G3} alt="icon" />
            </a>
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#151515] hover:bg-lime-400 hover:text-black transition"
            >
              <img src={G4} alt="icon" />
            </a>
          </div>

          <div className=" font-lexend flex flex-col md:flex-row justify-between items-center w-full text-xs text-gray-500 border-t border-gray-800 pt-6 gap-4">
            <p>{t("footerCopyright")}</p>
            <div className="flex gap-4">
              <a href="#" className="font-lexend hover:text-lime-400">
                {t("footerPrivacy")}
              </a>
              <a href="#" className="font-lexend hover:text-lime-400">
                {t("footerTerms")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
