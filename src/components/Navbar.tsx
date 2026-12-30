"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { sitio } from "@/data/carnival";

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/">
          <Image {...sitio.logo} alt={sitio.logo.alt} priority className="h-auto w-64" />
        </Link>

        <button
          type="button"
          className="text-2xl text-brand lg:hidden"
          aria-label="Abrir menú"
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          ☰
        </button>

        <nav className={`${abierto ? "flex" : "hidden"} w-full flex-col gap-3 lg:flex lg:w-auto lg:flex-row lg:gap-7`}>
          {sitio.menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setAbierto(false)}
              className="font-bold text-brand hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
