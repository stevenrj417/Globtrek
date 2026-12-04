// Vegan places to eat for the restaurant section's "Vegan" switch.
//
// Sources, both free: OpenStreetMap places tagged diet:vegan=only (fully vegan)
// or diet:vegan=yes (clear vegan options), from scripts/places/fetch-vegan-osm.mjs
// -> app/data/veganPlaces.json; plus GlobTrek's own curated restaurants whose
// name or category says vegan or vegetarian. Fully vegan places come first.
import veganPlaces from "../../data/veganPlaces.json" with { type: "json" };
import { curatedRestaurants } from "./curated.js";

const VEG = /\bvegan|vegetarian|plant[- ]based|vegano|vegana|végétal|vegetarisch/i;
const KIND = { cafe: "cafe", fast_food: "quick bite", restaurant: "restaurant" };
const titleWords = (value) => String(value || "").replace(/(^|[\s(-])\p{L}/gu, (letter) => letter.toUpperCase());
const sameName = (a, b) => String(a).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") === String(b).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

function fromOsm(place) {
  const kind = KIND[place.kind] || "restaurant";
  const cuisine = (place.cuisine || []).filter((item) => !/^vegan|vegetarian$/i.test(item)).map(titleWords);
  return {
    id: place.id,
    name: place.name,
    category: place.vegan === "only" ? `Vegan ${kind}` : `${titleWords(kind)} with vegan options`,
    cuisine,
    vegan: place.vegan,
    description: cuisine.length ? `${place.vegan === "only" ? "Fully vegan" : "Vegan options"} · ${cuisine.join(", ")}` : place.vegan === "only" ? "Fully vegan menu." : "Has vegan dishes on the menu.",
    location: place.location,
    latitude: place.latitude,
    longitude: place.longitude,
    websiteUrl: place.websiteUrl,
    sourceUrl: place.osmUrl,
    provider: "openstreetmap",
  };
}

export function veganRestaurants(destinationId, limit = 9) {
  const curated = curatedRestaurants(destinationId)
    .filter((restaurant) => VEG.test(`${restaurant.name} ${restaurant.category || ""}`))
    .map((restaurant) => ({ ...restaurant, tier: undefined, vegan: /vegan|plant/i.test(`${restaurant.name} ${restaurant.category}`) ? "only" : "options" }));
  const osm = (veganPlaces.places?.[destinationId] || []).map(fromOsm).filter((place) => !curated.some((item) => sameName(item.name, place.name)));
  const all = [...curated, ...osm];
  return [...all.filter((item) => item.vegan === "only"), ...all.filter((item) => item.vegan !== "only")].slice(0, limit);
}
