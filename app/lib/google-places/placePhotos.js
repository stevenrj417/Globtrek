// Each place's own photo, for cards that name a specific restaurant or sight.
//
// Free only: photos come from the place's Wikipedia article on Wikimedia
// Commons, matched ahead of time by location and name
// (scripts/places/match-free-photos.mjs -> app/data/placePhotos.json). No paid
// API is called here. A place without a matched photo keeps imageUrl null and
// its card shows no picture rather than an unrelated one.
import placePhotos from "../../data/placePhotos.json" with { type: "json" };
import placeAbout from "../../data/placeAbout.json" with { type: "json" };

export function freePhotoFor(placeId) {
  const photo = placeId ? placePhotos.photos?.[placeId] : null;
  if (!photo?.url) return null;
  return {
    imageUrl: photo.url,
    imageSourceUrl: photo.page,
    imageCredit: `${photo.author}, ${photo.license}`,
    imageProvider: "wikimedia",
    // Pronunciation guides ("[hwâː lɔ̀]") read as noise on a travel page.
    about: String(placeAbout.about?.[photo.article] || "").replace(/\s*\[[^\]]*\],?/g, "").replace(/:\s*,/g, ":").replace(/\(\s*[;,]?\s*\)/g, "").replace(/ {2,}/g, " ") || null,
    aboutSourceUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(photo.article.replace(/ /g, "_"))}`,
  };
}

// Distinctive words of a name, accents folded ("Boathouse at Hendry's Beach" ->
// boathouse, hendry).
const GENERIC = new Set("the and at of de la le el del des du da di beach restaurant bar cafe grill kitchen house park museum city new old san santa saint st national".split(" "));
function nameWords(value) {
  return new Set((String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().match(/[a-z0-9]{4,}/g) || []).filter((word) => !GENERIC.has(word)));
}
export function articleNamesPlace(name, article) {
  const words = nameWords(article);
  return [...nameWords(name)].some((word) => words.has(word));
}

// options.strictName: only keep a photo whose Wikipedia article shares a
// distinctive word with the place's name. Used for restaurants, where a match
// by location alone tends to be the beach or station next door.
// (withPrice used to add Google's live price range and is now ignored.)
export async function withPlacePhotos(items, options = {}) {
  return items.map((item) => {
    if (item.imageUrl && !/googleusercontent\.com|googleapis\.com/.test(item.imageUrl)) return item;
    const photo = freePhotoFor(item.googlePlaceId);
    const article = photo ? placePhotos.photos?.[item.googlePlaceId]?.article : null;
    if (photo && options.strictName && !articleNamesPlace(item.name, article)) return { ...item, imageUrl: null };
    return photo ? { ...item, ...photo } : { ...item, imageUrl: null };
  });
}
