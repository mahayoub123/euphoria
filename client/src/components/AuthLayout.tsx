import { ReactNode } from "react";
import { AUTH_HERO_IMAGE } from "../config/images";
import Navbar from "./Navbar";

export default function AuthLayout({
  children,
  image = AUTH_HERO_IMAGE,
}: {
  children: ReactNode;
  image?: string;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="grid flex-1 md:grid-cols-2">
        <div className="relative hidden md:block">
          {image ? (
            <img
              src={image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-sky-200 to-purple-200" />
          )}
        </div>

        <section className="flex items-start justify-center px-6 py-10 sm:px-12 md:items-center lg:px-20">
          <div className="w-full max-w-md">{children}</div>
        </section>
      </main>
    </div>
  );
}
