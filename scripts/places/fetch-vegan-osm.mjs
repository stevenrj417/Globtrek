// Vegan and vegan-friendly places to eat near each destination, from
// OpenStreetMap (free, ODbL; no key). A place counts when OSM tags it
// diet:vegan=only (fully vegan) or diet:vegan=yes (clear vegan options).
// Writes app/data/veganPlaces.json; safe to stop and rerun (it resumes).
//   node scripts/places/fetch-vegan-osm.mjs
import { readFile, writeFile } from "node:fs/promises";
import { destinations } from "../../app/data/destinations.js";

const OUT = new URL("../../app/data/veganPlaces.json", import.meta.url);
const UA = "GlobTrekPhotoMatcher/1.1 (https://www.glob-trek.com)";
const SERVERS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function query(lat, lon, radius) {
  return `[out:json][timeout:60];nwr(around:${radius},${lat},${lon})["diet:vegan"~"^(only|yes)$"]["amenity"~"^(restaurant|cafe|fast_food)$"]["name"];out center tags 60;`;
}

async function overpass(q) {
  for (let attempt = 0; attempt < 7; attempt += 1) {
    const server = SERVERS[attempt % SERVERS.length];
    const response = await fetch(server, { method: "POST", headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" }, body: `data=${encodeURIComponent(q)}`, signal: AbortSignal.timeout(90_000) }).catch(() => null);
    if (response?.ok) {
      const json = await response.json().catch(() => null);
      if (json?.elements) return json.elements;
    }
    await sleep(Math.min(120, 5 * 2 ** attempt) * 1000);
  }
  return null;
}

function kmBetween(a, b, c, d) {
  const rad = Math.PI / 180;
  const x = Math.sin(((c - a) * rad) / 2) ** 2 + Math.cos(a * rad) * Math.cos(c * rad) * Math.sin(((d - b) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}

function place(element, lat, lon) {
  const tags = element.tags || {};
  const latitude = element.lat ?? element.center?.lat;
  const longitude = element.lon ?? element.center?.lon;
  const street = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
  return {
    id: `osm:${element.type}/${element.id}`,
    name: tags.name,
    vegan: tags["diet:vegan"] === "only" ? "only" : "options",
    kind: tags.amenity,
    cuisine: tags.cuisine ? String(tags.cuisine).split(";").map((item) => item.trim().replace(/_/g, " ")).slice(0, 3) : [],
    location: [street, tags["addr:city"]].filter(Boolean).join(", ") || null,
    latitude, longitude,
    km: Number(kmBetween(lat, lon, latitude, longitude).toFixed(2)),
    websiteUrl: /^https?:\/\//.test(tags.website || tags["contact:website"] || "") ? (tags.website || tags["contact:website"]) : null,
    osmUrl: `https://www.openstreetmap.org/${element.type}/${element.id}`,
  };
}

const existing = await readFile(OUT, "utf8").then(JSON.parse).catch(() => ({ places: {} }));
const out = { source: "OpenStreetMap contributors (ODbL), diet:vegan=only|yes", checkedAt: new Date().toISOString().slice(0, 10), places: existing.places || {} };
let done = 0;
for (const destination of destinations) {
  const key = destination.id || destination.airport;
  if (out.places[key] || !Number.isFinite(destination.latitude)) continue;
  let elements = await overpass(query(destination.latitude, destination.longitude, 4000));
  if (elements && elements.length < 4) elements = (await overpass(query(destination.latitude, destination.longitude, 12000))) || elements;
  if (!elements) { console.log("skip", key); continue; }
  const list = elements.map((element) => place(element, destination.latitude, destination.longitude)).filter((item) => item.name && Number.isFinite(item.latitude))
    // Fully vegan places first, then the nearest.
    .sort((a, b) => (a.vegan === b.vegan ? a.km - b.km : a.vegan === "only" ? -1 : 1));
  out.places[key] = list.slice(0, 12);
  done += 1;
  console.log(key, out.places[key].length);
  if (done % 10 === 0) await writeFile(OUT, `${JSON.stringify(out)}\n`);
  await sleep(2500);
}
await writeFile(OUT, `${JSON.stringify(out)}\n`);
console.log("done", Object.keys(out.places).length);
