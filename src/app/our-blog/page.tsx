import type { Metadata } from "next";
import Image from "next/image";
import { franja, noticias, type Noticia } from "@/data/carnival";

export const metadata: Metadata = { title: "Noticias" };

function Fotos({ noticia }: { noticia: Noticia }) {
  if (noticia.imagenes.length === 0) {
    return (
      <div className="flex aspect-video w-full items-center justify-center self-start bg-neutral-100 text-sm text-neutral-400">
        Foto pendiente
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {noticia.imagenes.map((foto) => (
        <Image key={foto.src} {...foto} alt={foto.alt} sizes="(min-width: 768px) 900px, 100vw" className="h-auto w-full" />
      ))}
    </div>
  );
}

function Articulo({ noticia }: { noticia: Noticia }) {
  const centrado = noticia.diseno === "centrado";
  const [primero, ...resto] = noticia.parrafos;

  const titulo = (
    <header className={centrado ? "text-center" : ""}>
      <h2 className="text-3xl font-bold text-neutral-800">{noticia.titulo}</h2>
      {noticia.subtitulo && <p className="mt-1 text-lg">{noticia.subtitulo}</p>}
    </header>
  );

  const texto = (
    <div className="space-y-5 text-sm leading-7 text-neutral-700">
      {noticia.entradilla && <p>{noticia.entradilla}</p>}
      <p>
        {noticia.lugarFecha && <strong>{noticia.lugarFecha} </strong>}
        {primero}
      </p>
      {resto.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );

  const pie = noticia.pieDeFoto && <p className="text-center text-sm italic text-neutral-600">{noticia.pieDeFoto}</p>;

  if (centrado) {
    return (
      <article id={noticia.slug} className="scroll-mt-24 space-y-6">
        {titulo}
        <div className="mx-auto max-w-4xl">
          <Fotos noticia={noticia} />
        </div>
        {pie}
        {texto}
      </article>
    );
  }

  return (
    <article id={noticia.slug} className="grid scroll-mt-24 gap-8 md:grid-cols-2">
      <div className="space-y-5">
        {titulo}
        {texto}
      </div>
      <div className={`space-y-3 ${noticia.diseno === "invertido" ? "md:order-first" : ""}`}>
        <Fotos noticia={noticia} />
        {pie}
      </div>
    </article>
  );
}

export default function Noticias() {
  return (
    <>
      <h1 className="bg-neutral-100 py-8 text-center text-4xl font-bold">Noticias</h1>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Image {...franja} alt="" className="mb-8 h-auto w-full" />
        <div className="space-y-20">
          {noticias.map((n) => (
            <Articulo key={n.slug} noticia={n} />
          ))}
        </div>
        <Image {...franja} alt="" className="mt-10 h-auto w-full" />
      </div>
    </>
  );
}
