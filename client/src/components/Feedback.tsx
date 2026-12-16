import React from "react";
import { useSelector } from "react-redux";
import { useT, type RootState } from "../store";
import type { Feedback as FeedbackType } from "../store/feedbackSlice";
import Rate from "../assets/Rate.png";
const Feedback: React.FC = () => {
  const feedback = useSelector((state: RootState) => state.feedback);
  const { t } = useT();

  return (
    <section className="bg-[#FFFFFF] text-white py-16 px-6 md:px-20">
      <div className="mb-12 text-center">
        <h2 className="font-roboto text-3xl md:text-4xl font-bold text-[#3C4242]">
          {t("feedback")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {feedback.map((fb) => (
          <div
            key={fb.id}
            className="bg-[#FFFFFF] p-[50px] rounded-xl hover:scale-105 transition"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="  text-[#3C4242] font-roboto text-lg font-semibold">
                  {fb.title}
                </h3>
              </div>

              <p className="text-gray-400 text-sm font-roboto">{fb.desc}</p>

              <div className="mt-4 flex items-center gap-2">
                <img
                  src={fb.img}
                  alt="btn"
                  className="w-[50px] h-[50px] rounded-[100px]"
                />
                <img src={Rate} alt="Rate" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feedback;
