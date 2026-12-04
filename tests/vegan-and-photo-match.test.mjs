import test from "node:test";
import assert from "node:assert/strict";
import { veganRestaurants } from "../app/lib/places/vegan.js";
import { articleNamesPlace } from "../app/lib/google-places/placePhotos.js";

test("vegan list puts fully vegan places first and never repeats a name", () => {
  for (const id of ["BKK", "HAN", "KIX", "LIS"]) {
    const list = veganRestaurants(id);
    const firstOptions = list.findIndex((item) => item.vegan !== "only");
    if (firstOptions >= 0) assert.ok(list.slice(firstOptions).every((item) => item.vegan !== "only"), id);
    const names = list.map((item) => item.name.toLowerCase());
    assert.equal(new Set(names).size, names.length, id);
    assert.ok(list.length <= 9);
  }
});

test("curated vegetarian restaurants count for the vegan switch", () => {
  assert.ok(veganRestaurants("BKK").some((item) => /vegetarian/i.test(item.name)));
});

test("a restaurant photo must come from an article that names the restaurant", () => {
  assert.equal(articleNamesPlace("Boathouse at Hendry's Beach", "Arroyo Burro Beach"), false);
  assert.equal(articleNamesPlace("Restaurant Gleis 1 - Luzern Bahnhof", "Lucerne railway station"), false);
  assert.equal(articleNamesPlace("Café Sacher Wien", "Hotel Sacher"), true);
});

test("vegan places only get plant-based example photos", async () => {
  const { withCuisinePhotos } = await import("../app/lib/places/cuisinePhotos.js");
  const items = Array.from({ length: 9 }, (_, index) => ({ id: `v${index}`, name: `Vegan place ${index}`, category: "thai restaurant", vegan: "only" }));
  const photos = withCuisinePhotos(items, { country: "Thailand" });
  for (const item of photos) if (item.imageUrl) assert.match(item.exampleDish, /^(Falafel|Vegetable soup|Buddha bowl|Hummus|Baba ghanoush|Tabbouleh)$/);
});
