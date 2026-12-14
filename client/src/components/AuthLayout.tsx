import { ReactNode } from "react";
import Navbar from "./Navbar";

interface AuthLayoutProps {
  children: ReactNode;
  image: string;
}

export default function AuthLayout({ children, image }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="grid flex-1 md:grid-cols-2">
        {/* Image Section */}
        <div className="relative hidden md:block">
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* Form Section */}
        <section className="flex items-start justify-center px-6 py-10 sm:px-12 md:items-center lg:px-20">
          <div className="w-full max-w-md">{children}</div>
        </section>
      </main>
    </div>
  );
}
