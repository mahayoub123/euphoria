import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Slide } from "../types/home";

import heroImage1 from "../assets/Home.png";
import heroImage2 from "../assets/High.png";
import heroImage3 from "../assets/Hero.png";

// الصور المحلية الخاصة بكل شريحة
const slideImages: Record<string, string> = {
  "1": heroImage1,
  "2": heroImage2,
  "3": heroImage3,
};

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  useEffect(() => {
    setIndex(0);
  }, [count]);

  useEffect(() => {
    if (count < 2) return;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 5000);

    return () => clearInterval(id);
  }, [count]);

  if (!count) return null;

  const s = slides[index];

  const prev = () => {
    setIndex((i) => (i - 1 + count) % count);
  };

  const next = () => {
    setIndex((i) => (i + 1) % count);
  };

  const image = slideImages[String(s.id)];

  return (
    <section
      className="relative overflow-hidden text-white transition-colors duration-500"
      style={{ backgroundColor: s.bg }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-12 py-10 sm:px-16 md:min-h-[460px] md:grid-cols-2 md:py-0">
        <div className="order-2 md:order-1">
          <p className="text-sm font-medium sm:text-base">{s.category}</p>

          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {s.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg">{s.subtitle}</p>

          <Link
            to={s.link}
            className="mt-8 inline-block rounded-md bg-white px-8 py-3 text-sm font-semibold text-black hover:bg-gray-100"
          >
            {s.cta}
          </Link>
        </div>

        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          {image && (
            <img
              src={image}
              alt={s.title}
              className="h-64 w-auto object-contain sm:h-80 md:h-[440px]"
            />
          )}
        </div>
      </div>

      {count > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-2xl sm:left-4"
          >
            ‹
          </button>

          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-2xl sm:right-4"
          >
            ›
          </button>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((sl, i) => (
              <button
                key={sl.id}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1 rounded-full transition-all ${
                  i === index ? "w-10 bg-white" : "w-5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
