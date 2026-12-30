import { sitio } from "@/data/carnival";

export default function Footer() {
  const { direccion, celular, whatsapp, email } = sitio.contacto;

  return (
    <footer id="contacto" className="scroll-mt-24 text-white">
      <div className="grid gap-10 bg-neutral-800 px-4 py-16 text-center md:grid-cols-2">
        <address className="not-italic">
          <h2 className="mb-2 text-2xl font-bold">Dirección</h2>
          {direccion.map((linea) => (
            <p key={linea}>{linea}</p>
          ))}
        </address>
        <div>
          <h2 className="mb-2 text-2xl font-bold">Celular / Email</h2>
          <p>
            Cel: <a href={whatsapp}>{celular}</a>
          </p>
          <p>
            Email: <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
      </div>
      <div className="bg-neutral-950 px-4 py-8 text-center text-sm text-neutral-400">
        <ul className="mb-6 flex flex-wrap justify-center gap-8 font-bold uppercase">
          {sitio.redes.map((red) => (
            <li key={red.label}>
              <a href={red.href} target="_blank" rel="noreferrer" className="hover:text-white">
                {red.label}
              </a>
            </li>
          ))}
        </ul>
        <p>
          © {new Date().getFullYear()} {sitio.nombre}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
