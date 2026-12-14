import { Link } from "react-router-dom";
import type { Promo } from "../types/home";

export default function PromoCards({ promos }: { promos: Promo[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {promos.map((p) => (
          <article
            key={p.id}
            className="relative flex min-h-[220px] items-center overflow-hidden rounded-lg p-6 text-white shadow-md sm:min-h-[250px] sm:p-8"
            style={{ background: p.bg }}
          >
            <div className="relative z-10 max-w-[55%]">
              <p className="text-xs font-medium sm:text-sm">{p.label}</p>
              <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
                {p.title}
              </h2>
              <p className="mt-2 text-[10px] sm:text-xs">{p.discount}</p>
              <Link
                to={p.link}
                className="mt-6 inline-block text-sm font-semibold underline underline-offset-4"
              >
                {p.cta}
              </Link>
            </div>
            {/* ضع صورة الكرت هنا (تأتي من الباك إند) */}
            <img
              src={p.image}
              alt={p.title}
              className="absolute bottom-0 right-0 h-full max-h-[260px] w-auto object-contain object-bottom"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
