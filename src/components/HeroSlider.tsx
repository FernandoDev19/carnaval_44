"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/data/carnival";

type HeroSliderProps = {
  slides: Img[];
  intervalMs?: number;
};

/** Carrusel hero a ancho completo con navegación por flechas, indicadores y teclado. */
export default function HeroSlider({ slides, intervalMs = 5000 }: HeroSliderProps) {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);

  const total = slides.length;

  const irA = useCallback(
    (nuevoIndice: number) => {
      if (total <= 1) return;
      setIndice((nuevoIndice + total) % total);
    },
    [total],
  );

  const anterior = useCallback(() => irA(indice - 1), [indice, irA]);
  const siguiente = useCallback(() => irA(indice + 1), [indice, irA]);

  useEffect(() => {
    if (total <= 1 || pausado) return;
    const id = setInterval(() => {
      setIndice((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => clearInterval(id);
  }, [total, pausado, intervalMs]);

  if (total === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Destacados"
      className="relative w-full overflow-hidden bg-neutral-900"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") anterior();
        if (e.key === "ArrowRight") siguiente();
      }}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${indice * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={`${slide.src}-${i}`}
            className="w-full shrink-0"
            aria-hidden={i !== indice}
          >
            <Image
              {...slide}
              alt={slide.alt}
              priority={i === 0}
              sizes="100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={anterior}
            aria-label="Slide anterior"
            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-lg font-bold text-white transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-white"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={siguiente}
            aria-label="Siguiente slide"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-lg font-bold text-white transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-white"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((slide, i) => (
              <button
                key={`${slide.src}-dot-${i}`}
                type="button"
                onClick={() => irA(i)}
                aria-label={`Ir al slide ${i + 1}`}
                aria-current={i === indice ? "true" : undefined}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === indice ? "scale-110 bg-brand" : "bg-white/65 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
