// Descarga las imágenes de la biblioteca de medios de WordPress a public/wp/
// Uso: node scripts/descargar-media.mjs
import { mkdir, writeFile } from "node:fs/promises";

const API = "https://carnavaldela44.org/wp-json/wp/v2/media?media_type=image&per_page=100";
await mkdir("public/wp", { recursive: true });

for (let page = 1; ; page++) {
  const res = await fetch(`${API}&page=${page}`);
  if (!res.ok) {
    if (page === 1) console.error(`La API respondió ${res.status}`);
    break;
  }
  const items = await res.json();
  for (const item of items) {
    const name = `${item.id}-${decodeURIComponent(item.source_url.split("/").pop())}`.replace(/[\/\\]/g, "_");
    const file = await fetch(item.source_url);
    if (!file.ok) continue;
    await writeFile(`public/wp/${name}`, Buffer.from(await file.arrayBuffer()));
    console.log(name, item.media_details?.width, item.media_details?.height);
  }
  if (page >= Number(res.headers.get("x-wp-totalpages"))) break;
}
