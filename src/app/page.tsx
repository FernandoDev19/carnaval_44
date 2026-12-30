import Image from "next/image";
import HeroSlider from "@/components/HeroSlider";
import { inicio, monarquia } from "@/data/carnival";

export default function Home() {
  return (
    <>
      <HeroSlider slides={inicio.slides} />

      <section id="nosotros" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div className="space-y-4 text-neutral-600">
          <Image {...inicio.marca} alt={inicio.marca.alt} className="mx-auto h-auto w-60" />
          {inicio.nosotros.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <a
            href={inicio.videoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-brand px-6 py-2 font-bold text-white"
          >
            IR A: <span className="rounded-md bg-white px-3 text-brand">▶</span>
          </a>
        </div>
        <Image {...inicio.fotoDesfile} alt={inicio.fotoDesfile.alt} className="h-auto w-full rounded-2xl" />
      </section>

      <section id="monarquia" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10">
        <h2 className="mb-8 text-center text-4xl font-bold">Reyes del Carnaval de la 44</h2>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {monarquia.map((m) => (
            <article key={m.nombre}>
              <Image {...m.foto} alt={m.foto.alt} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
              <div className="mt-6 space-y-4 px-2 text-sm leading-7 text-neutral-700">
                <header>
                  <h3 className="text-lg font-bold text-brand">{m.nombre}</h3>
                  <p className="font-bold">{m.titulo}</p>
                </header>
                {m.biografia.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 text-center">
        <h2 className="text-4xl font-bold">Galería C44</h2>
        <p className="mb-6 text-neutral-500">Salvaguarda y tradición lo que nos hace diferentes.</p>
        <div className="grid grid-cols-2 gap-1 md:grid-cols-3">
          {inicio.galeria.length > 0
            ? inicio.galeria.map((foto) => (
                <Image key={foto.src} {...foto} alt={foto.alt} className="aspect-[3/2] w-full object-cover" />
              ))
            : Array.from({ length: 11 }, (_, i) => <div key={i} className="aspect-[3/2] bg-neutral-100" />)}
        </div>
      </section>

      <section id="taxonomia" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16">
        <a href="https://wa.me/573016400233" target="_blank" rel="noreferrer">
          <Image {...inicio.taxonomia} alt={inicio.taxonomia.alt} sizes="(min-width: 1152px) 1152px, 100vw" className="h-auto w-full" />
        </a>
      </section>

      <section className="px-4 pb-10 text-center">
        <h2 className="mb-4 text-2xl font-bold">Apoyan</h2>
        <ul className="flex flex-wrap items-center justify-center gap-12">
          {inicio.apoyan.map((logo) => (
            <li key={logo.src}>
              <Image {...logo} alt={logo.alt} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
