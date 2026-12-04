const photos = {
  culture: "https://images.unsplash.com/photo-1528360983277-13d401cdc186",
  coast: "https://images.unsplash.com/photo-1533105079780-92b9be482077",
  mountain: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  country: "https://images.unsplash.com/photo-1499002238440-d264edd596ec",
  city: "https://images.unsplash.com/photo-1518659526054-190340b32735",
  tropical: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325",
};

const destinationPhotos = {
  "KYOTO": "https://images.unsplash.com/photo-1578469645742-46cae010e5d4",
  "TOKYO": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
  "SEOUL": "https://images.unsplash.com/photo-1517154421773-0529f29ea451",
  "BANGKOK": "https://images.unsplash.com/photo-1508009603885-50cf7c579365",
  "CHIANG MAI": "https://images.unsplash.com/photo-1528181304800-259b08848526",
  "BALI": "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
  "SINGAPORE": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
  "HANOI": "https://images.unsplash.com/photo-1613131145282-9476375618e1",
  "MALDIVES": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",
  "DUBAI": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
  "CAPE TOWN": "https://images.unsplash.com/photo-1580060839134-75a5edca2e99",
  "MARRAKECH": "https://images.unsplash.com/photo-1597212618440-806262de4f6b",
  "NAIROBI & THE MAASAI MARA": "https://images.unsplash.com/photo-1516426122078-c23e76319801",
  "PARIS": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
  "PROVENCE": "/provence-hero-v2.jpg",
  "AMALFI COAST": "https://images.unsplash.com/photo-1583844056361-4418a8f2a985",
  "ROME": "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
  "FLORENCE": "https://images.unsplash.com/photo-1687817997684-c9335cce7c5c",
  "SANTORINI": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
  "LISBON": "https://images.unsplash.com/photo-1585208798174-6cedd86e019a",
  "BARCELONA": "https://images.unsplash.com/photo-1583422409516-2895a77efded",
  "ICELAND RING ROAD": "https://images.unsplash.com/photo-1504893524553-b855bce32c67",
  "LONDON": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
  "NEW YORK CITY": "https://images.unsplash.com/photo-1522083165195-3424ed129620",
  "MEXICO CITY": "https://images.unsplash.com/photo-1518659526054-190340b32735",
  "TULUM": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "COSTA RICA": "https://images.unsplash.com/photo-1705351978871-2b3316c25e6d",
  "RIO DE JANEIRO": "https://images.unsplash.com/photo-1483729558449-99ef09a8c325",
  "BUENOS AIRES": "https://images.unsplash.com/photo-1589909202802-8f4aadce1849",
  "PATAGONIA": "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  "BANFF": "https://images.unsplash.com/photo-1511525499366-bc3f823bacb7",
  "VANCOUVER": "https://images.unsplash.com/photo-1559511260-66a654ae982a",
  "MAUI": "https://images.unsplash.com/photo-1505852679233-d9fd70aff56d",
  "SYDNEY": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9",
  "NEW ZEALAND SOUTH ISLAND": "https://images.unsplash.com/photo-1469521669194-babb45599def",
  "TAHITI & MOOREA": "https://images.unsplash.com/photo-1563177682-a17cf7476571",
};

const recognitionLevels = {
  "TOKYO": 96, "PARIS": 100, "ROME": 96, "LONDON": 97, "NEW YORK CITY": 100, "DUBAI": 94, "BALI": 91,
  "BARCELONA": 92, "SANTORINI": 90, "AMALFI COAST": 89, "KYOTO": 86, "SYDNEY": 91, "RIO DE JANEIRO": 91,
  "MALDIVES": 92, "BANFF": 82, "SINGAPORE": 84, "BANGKOK": 88, "MARRAKECH": 83, "CAPE TOWN": 82,
  "LISBON": 80, "FLORENCE": 86, "MAUI": 87, "TULUM": 81, "SEOUL": 85, "COSTA RICA": 84,
  "BUENOS AIRES": 52, "VANCOUVER": 56, "MEXICO CITY": 72, "ICELAND RING ROAD": 68, "PATAGONIA": 38,
  "HANOI": 46, "CHIANG MAI": 40, "PROVENCE": 45, "NEW ZEALAND SOUTH ISLAND": 34,
  "NAIROBI & THE MAASAI MARA": 30, "TAHITI & MOOREA": 22,
};

const catalog = [
  ["KYOTO", "JAPAN", "KIX", "culture", "Culture / Food / Slow mornings", "Spring or fall", ["Culture", "Slow mornings", "Balanced days", "Solo", "Couple", "Traditional inn", "Boutique hotel", "Food", "Premium", "One Week"]],
  ["TOKYO", "JAPAN", "HND", "city", "Design / Food / Electric nights", "March to May or October to November", ["Cities", "Packed schedule", "Solo", "Friends", "Design hotel", "Food", "Nightlife", "Shopping", "Premium", "One Week"]],
  ["SEOUL", "SOUTH KOREA", "ICN", "city", "Food / Design / Nightlife", "April to June or September to November", ["Cities", "Packed schedule", "Friends", "Solo", "Design hotel", "Food", "Nightlife", "Shopping", "Smart value"]],
  ["BANGKOK", "THAILAND", "BKK", "city", "Food / Temples / Rooftops", "November to February", ["Cities", "Food", "Nightlife", "Friends", "Solo", "Smart value", "Boutique hotel", "Adventure days"]],
  ["CHIANG MAI", "THAILAND", "CNX", "culture", "Temples / Markets / Mountains", "November to February", ["Culture", "Slow mornings", "Solo", "Couple", "Food", "Nature", "Smart value", "Boutique hotel"]],
  ["BALI", "INDONESIA", "DPS", "tropical", "Wellness / Beaches / Villas", "April to October", ["Ocean", "Mostly relaxing", "Couple", "Honeymoon", "Private villa", "Nature", "Food", "Premium"]],
  ["SINGAPORE", "SINGAPORE", "SIN", "city", "Architecture / Food / Ease", "February to April", ["Cities", "Food", "Design hotel", "Shopping", "Family", "Couple", "Premium", "Long Weekend"]],
  ["HANOI", "VIETNAM", "HAN", "culture", "Street food / History / Lakes", "October to April", ["Culture", "Food", "Solo", "Friends", "Smart value", "Boutique hotel", "Adventure days"]],
  ["MALDIVES", "MALDIVES", "MLE", "tropical", "Water / Privacy / Pure reset", "January to April", ["Ocean", "Mostly relaxing", "Couple", "Honeymoon", "Beach resort", "Blowout", "One Week"]],
  ["DUBAI", "UNITED ARAB EMIRATES", "DXB", "city", "Luxury / Desert / Big nights", "November to March", ["Cities", "Shopping", "Nightlife", "Beach resort", "Family", "Friends", "Blowout", "Five Nights"]],
  ["CAPE TOWN", "SOUTH AFRICA", "CPT", "coast", "Coast / Wine / Mountains", "November to March", ["Ocean", "Mountains", "Food", "Nature", "Adventure days", "Couple", "Friends", "Premium"]],
  ["MARRAKECH", "MOROCCO", "RAK", "culture", "Riads / Markets / Design", "March to May or September to November", ["Culture", "Shopping", "Food", "Couple", "Friends", "Boutique hotel", "Premium", "Five Nights"]],
  ["NAIROBI & THE MAASAI MARA", "KENYA", "NBO", "country", "Safari / Wildlife / Open skies", "July to October", ["Nature", "Adventure days", "Family", "Couple", "Blowout", "Two Weeks", "Surprise Me"]],
  ["PARIS", "FRANCE", "CDG", "city", "Art / Food / Romance", "April to June or September to October", ["Cities", "Culture", "Food", "Shopping", "Couple", "Honeymoon", "Boutique hotel", "Premium"]],
  ["PROVENCE", "FRANCE", "MRS", "country", "Scenic drives / Markets / Villa days", "June or September", ["Road Trips", "Slow mornings", "Couple", "Family", "Private villa", "Food", "Shopping", "Premium", "Ten Days"]],
  ["AMALFI COAST", "ITALY", "NAP", "coast", "Ocean / Romance / Long lunches", "May, June, or September", ["Ocean", "Mostly relaxing", "Couple", "Honeymoon", "Beach resort", "Private villa", "Food", "Premium", "Blowout"]],
  ["ROME", "ITALY", "FCO", "culture", "History / Food / Street life", "April to June or September to October", ["Cities", "Culture", "Food", "Couple", "Family", "Boutique hotel", "Premium"]],
  ["FLORENCE", "ITALY", "FLR", "culture", "Art / Wine / Renaissance", "April to June or September to October", ["Culture", "Food", "Couple", "Slow mornings", "Boutique hotel", "Premium"]],
  ["SANTORINI", "GREECE", "JTR", "coast", "Caldera / Romance / Sunsets", "May, June, or September", ["Ocean", "Couple", "Honeymoon", "Mostly relaxing", "Private villa", "Blowout"]],
  ["LISBON", "PORTUGAL", "LIS", "city", "Hills / Food / Atlantic light", "March to June or September to October", ["Cities", "Food", "Couple", "Friends", "Boutique hotel", "Smart value", "Nightlife"]],
  ["BARCELONA", "SPAIN", "BCN", "city", "Design / Beach / Late dinners", "April to June or September to October", ["Cities", "Ocean", "Food", "Nightlife", "Friends", "Couple", "Design hotel"]],
  ["ICELAND RING ROAD", "ICELAND", "KEF", "mountain", "Scenic drives / Waterfalls / Wild light", "June to September", ["Road Trips", "Nature", "Adventure days", "Friends", "Couple", "One Week", "Two Weeks"]],
  ["LONDON", "UNITED KINGDOM", "LHR", "city", "Culture / Theatre / Neighborhoods", "May to September", ["Cities", "Culture", "Food", "Shopping", "Solo", "Family", "Premium"]],
  ["NEW YORK CITY", "UNITED STATES", "JFK", "city", "Culture / Food / Momentum", "April to June or September to December", ["Cities", "Packed schedule", "Food", "Nightlife", "Shopping", "Solo", "Friends", "Premium"]],
  ["MEXICO CITY", "MEXICO", "MEX", "city", "Food / Art / Design", "October through April", ["Cities", "Packed schedule", "Friends", "Solo", "Design hotel", "Food", "Nightlife", "Shopping", "Smart value"]],
  ["TULUM", "MEXICO", "TQO", "tropical", "Caribbean / Wellness / Ruins", "November to April", ["Ocean", "Mostly relaxing", "Couple", "Friends", "Beach resort", "Nature", "Premium"]],
  ["COSTA RICA", "COSTA RICA", "SJO", "tropical", "Rainforest / Surf / Wildlife", "December to April", ["Nature", "Adventure days", "Ocean", "Family", "Friends", "Private villa", "One Week"]],
  ["RIO DE JANEIRO", "BRAZIL", "GIG", "tropical", "Beach / Music / Mountains", "May through September", ["Surprise Me", "Adventure days", "Friends", "Beach resort", "Nightlife", "Nature", "Mixed"]],
  ["BUENOS AIRES", "ARGENTINA", "EZE", "city", "Food / Architecture / Late nights", "March to May or September to November", ["Cities", "Food", "Nightlife", "Couple", "Friends", "Boutique hotel", "Smart value"]],
  ["PATAGONIA", "ARGENTINA & CHILE", "FTE", "mountain", "Hiking / Glaciers / Vast silence", "November to March", ["Mountains", "Nature", "Adventure days", "Solo", "Friends", "Two Weeks", "Blowout"]],
  ["BANFF", "CANADA", "YYC", "mountain", "Mountains / Lodge / Big views", "Late summer or early fall", ["Mountains", "Adventure days", "Family", "Friends", "Mountain lodge", "Nature", "Comfortable", "One Week"]],
  ["VANCOUVER", "CANADA", "YVR", "coast", "Ocean / Mountains / Food", "May to September", ["Cities", "Ocean", "Mountains", "Food", "Family", "Couple", "Nature"]],
  ["MAUI", "UNITED STATES", "OGG", "tropical", "Beach / Scenic drives / Soft adventure", "April to May or September to November", ["Ocean", "Mostly relaxing", "Couple", "Family", "Beach resort", "Road Trips", "Premium"]],
  ["SYDNEY", "AUSTRALIA", "SYD", "coast", "Harbor / Beaches / Food", "September to November or March to May", ["Cities", "Ocean", "Food", "Friends", "Couple", "Premium", "One Week"]],
  ["NEW ZEALAND SOUTH ISLAND", "NEW ZEALAND", "CHC", "mountain", "Scenic drives / Lakes / Adventure", "December to March", ["Road Trips", "Mountains", "Nature", "Adventure days", "Couple", "Friends", "Two Weeks"]],
  ["TAHITI & MOOREA", "FRENCH POLYNESIA", "PPT", "tropical", "Lagoons / Privacy / Island time", "May to October", ["Ocean", "Mostly relaxing", "Couple", "Honeymoon", "Beach resort", "Blowout"]],
];

function estimate(tags) {
  if (tags.includes("Blowout")) return "Luxury trip · compare live options";
  if (tags.includes("Smart value")) return "Smart-value trip · compare live options";
  return "Flexible trip · compare live options";
}

const legacyDestinations = catalog.map(([city, country, airport, photo, style, season, tags]) => ({
  id: airport,
  name: `${city}, ${country}`,
  city,
  country,
  airport,
  recognition: recognitionLevels[city] ?? 50,
  image: destinationPhotos[city] || photos[photo],
  price: estimate(tags),
  costs: ["Flights: check live fares", "Stay: check live rooms", "Dining: plan by neighborhood", "Experiences: check live options"],
  nights: tags.includes("Long Weekend") ? "3–4 nights" : tags.includes("Two Weeks") ? "10–14 nights" : "5–8 nights",
  style,
  season,
  tags,
  why: `${city} matches your mix of ${style.toLowerCase()}. It offers a strong base for a trip shaped around your pace, travel companions, and priorities without locking you into unverified prices or availability.`,
  itinerary: [
    `Day 1: Arrive in ${city} and settle in`,
    `Day 2: Signature sights and a neighborhood dinner`,
    `Day 3: A deeper culture, food, or nature day`,
    `Day 4: A flexible experience matched to your pace`,
    `Day 5: Local favorites and an unhurried evening`,
    `Final day: One last walk, meal, and departure`,
  ],
  dining: ["A destination-defining local meal", "A neighborhood favorite", "One memorable reservation-worthy dinner"],
  catalogStatus: "curated_runtime",
}));

// Catalog scores that badly undersell famous places (0 = unknown, 100 = world
// famous). Used for "Famous or hidden" matching and the "Less well-known" note.
const KNOWNNESS_FIX = {
  "PUERTO VALLARTA": 70, OSLO: 70, "REYKJAVÍK": 70, CAPRI: 70, TENERIFE: 70, CRETE: 70, CAPPADOCIA: 70, FRANKFURT: 65, LIVERPOOL: 65,
  HALLSTATT: 65, ZERMATT: 65, JOHANNESBURG: 65, "SAN JUAN": 65, INNSBRUCK: 60, PORTLAND: 60, SAVANNAH: 60, SEDONA: 60, "SANTA FE": 60,
  "PANAMA CITY": 60, "BOGOTÁ": 60, "ISLE OF SKYE": 60, ROTTERDAM: 55, "THE HAGUE": 55, CALGARY: 55, OTTAWA: 55, FUNCHAL: 55, MENORCA: 55,
  THESSALONIKI: 55, ZAGREB: 55, MUSCAT: 55, GUADALAJARA: 55,
};
function knownness(item) {
  const fixed = KNOWNNESS_FIX[String(item.name).toUpperCase()];
  return fixed ?? item.knownnessScore ?? item.recognitionScore ?? 50;
}

function titleTag(value) { return String(value || "").replace(/(^|_)\w/g, (match) => match.replace("_", " ").toUpperCase()); }
const verifiedExpansion = [...(verifiedBatch01.records || verifiedBatch01), ...(verifiedBatch02.records || verifiedBatch02), ...(verifiedBatch03.records || verifiedBatch03), ...(verifiedBatch04.records || verifiedBatch04), ...verifiedBatch05.records, ...verifiedBatch06.records]
  .filter((item) => !(item.name === "Marrakesh" && item.country === "Morocco"))
  .map((item) => ({
  id: item.id,
  name: `${String(item.name).toUpperCase()}, ${String(item.country).toUpperCase()}`,
  city: String(item.name).toUpperCase(), country: String(item.country).toUpperCase(), region: item.region || null,
  airport: item.nearestAirport, recognition: knownness(item),
  latitude: item.latitude, longitude: item.longitude, knownnessScore: KNOWNNESS_FIX[String(item.name).toUpperCase()] ?? item.knownnessScore,
  unknownnessScore: KNOWNNESS_FIX[String(item.name).toUpperCase()] != null ? 100 - KNOWNNESS_FIX[String(item.name).toUpperCase()] : item.unknownnessScore, costLevel: item.costLevel,
  image: item.primaryImageUrl || item.images?.find((image) => image.isHero)?.imageUrl,
  price: "Destination verified · trip pricing estimated",
  costs: ["Flights: estimated by route", "Stay: catalog depth in progress", "Dining: estimated", "Experiences: verified where available"],
  nights: item.tripLengthFit ? `${item.tripLengthFit.minimumNights}–${item.tripLengthFit.maximumNights} nights` : "5–8 nights",
  style: [...(item.interestTags || []), ...(item.travelerTypeTags || [])].slice(0, 3).map(titleTag).join(" / ") || "A considered escape",
  season: "Seasonal guidance requires final editorial review",
  tags: [...(item.interestTags || []), ...(item.travelerTypeTags || [])].map(titleTag),
  aliases: [...(item.aliases || []), ...(item.searchTerms || []), item.region, item.wikiTitle].filter(Boolean),
  why: `${item.name} is a verified GlobTrek destination. Its identity, location, imagery, and baseline cost profile are grounded; hotel and activity depth remain subject to readiness gates.`,
  outcomeType: item.destinationType || null,
  itinerary: [], dining: [], costProfile: item.costProfile, seasonality: item.seasonality,
  climateProfile: item.climateProfile, tripLengthFit: item.tripLengthFit,
  accessibilityProfile: item.accessibilityProfile, imageLicenseMetadata: item.imageLicenseMetadata,
  recommendationReady: true, catalogStatus: "verified_destination", verificationSource: item.verificationSource,
}));

// Quiz tags the original records left out, set from what each place is:
// Provence's Roman towns and hill villages, the mountains around Lake Como,
// Iceland's glaciers and volcanoes and Palm Springs' San Jacinto range; the
// reefs, lagoons and Haleakalā behind the island resorts.
const EDITORIAL_TAGS = {
  MRS: ["Culture"],
  KEF: ["Mountains"],
  "lake-como-ad79e": ["Mountains"],
  "palm-springs-76868": ["Mountains"],
  MLE: ["Nature"],
  OGG: ["Nature"],
  PPT: ["Nature"],
  "bora-bora-40f39": ["Nature"],
  // Lagoons, canals and palm-lined backwaters: a nature trip, not a city or beach one.
  "kerala-backwaters-967ce": ["Wild"],
};
function withEditorialTags(destination) {
  const extra = (EDITORIAL_TAGS[destination.id] || []).filter((tag) => !destination.tags?.includes(tag));
  return extra.length ? { ...destination, tags: [...(destination.tags || []), ...extra] } : destination;
}

// Sourced facts (scripts/destinations/build-destination-facts.mjs) fill gaps
// only: editorial coordinates, seasons, tags and alt text always win.
function withFacts(destination) {
  const fact = destinationFacts.facts?.[destination.id];
  if (!fact) return destination;
  const unreviewedSeason = !destination.season || /requires .*review/i.test(destination.season);
  return {
    ...destination,
    latitude: destination.latitude ?? fact.latitude ?? null,
    longitude: destination.longitude ?? fact.longitude ?? null,
    tags: [...(destination.tags || []), ...(fact.addTags || [])],
    season: unreviewedSeason && fact.climate ? fact.climate.season : destination.season,
    seasonSource: unreviewedSeason && fact.climate ? "nasa_power_climate" : destination.seasonSource || "editorial",
    avoidMonths: destination.avoidMonths?.length ? destination.avoidMonths : fact.climate?.avoidMonths || [],
    factSource: fact.factSource || null,
    dataCheckedAt: fact.checkedAt || null,
    facts: { imageAlt: fact.imageAlt },
  };
}

// Master destination list (scripts/destinations/import-master-list.mjs): the
// Outcome ID is the permanent key and Exact Match the quiz-result string.
// "Nature & wildlife" quiz setting: parks, deserts, safaris, rainforests,
// waterfalls and lakes, from the catalog's own type and tags.
const WILD_TAGS = new Set(["Wildlife", "Safari", "Desert", "Rainforest", "Jungle", "Waterfalls", "Lakes", "National Parks"]);
const WILD_OUTCOME_TYPES = new Set(["National park", "Natural landmark", "Desert region", "Forest region", "Wetland region", "Reef region", "Lake region", "Trekking region"]);
function withWildTag(destination) {
  if (destination.tags?.includes("Wild")) return destination;
  const wild = destination.destinationType === "nature_area" || WILD_OUTCOME_TYPES.has(destination.outcomeType) || (destination.tags || []).some((tag) => WILD_TAGS.has(tag));
  return wild ? { ...destination, tags: [...(destination.tags || []), "Wild"] } : destination;
}

function outcomeFields(id) {
  const entry = OUTCOME_INDEX[id];
  if (!entry) return {};
  const [outcomeId, exactMatch, outcomeType, scope] = entry;
  return { outcomeId, exactMatch, outcomeType, outcomeScope: scope };
}

const legacyNames = new Set(legacyDestinations.map((item) => `${item.city}|${item.country}`));
export const destinations = [...legacyDestinations, ...verifiedExpansion.filter((item) => !legacyNames.has(`${item.city}|${item.country}`)), ...MOUNTAIN_BASE].map(applyBudgetEditorial).map(enrichDestinationIntelligence).map(withFacts).map(withEditorialTags).map((destination) => ({
  ...destination,
  imageAlt: destination.imageAlt || IMAGE_ALTS[destination.id] || destination.facts?.imageAlt || null,
  ...outcomeFields(destination.id),
  // Launch cities priced from hand-checked lodging and food (see cheapStays.js).
  dataReviewed: destination.dataReviewed || (LAUNCH_SET.includes(destination.id) ? CHEAP_STAYS_CHECKED : null),
})).map(withWildTag);

export function scoreDestination(destination, answers) {
  const weights = { alive: 9, duration: 7, memory: 6, luxury: 6, hotel: 5, escape: 4, self: 3 };
  const tagScore = Object.entries(answers || {}).filter(([key]) => key !== "discovery").reduce(
    (score, [key, answer]) => score + (destination.tags.includes(answer) ? (weights[key] || 2) : 0),
    0,
  );
  const desiredUnknownness = Number(answers?.discovery);
  const desiredRecognition = Number.isFinite(desiredUnknownness) ? 100 - desiredUnknownness : Number.NaN;
  const discoveryScore = Number.isFinite(desiredRecognition) ? Math.max(0, 14 - Math.abs(destination.recognition - desiredRecognition) / 5) : 0;
  return tagScore + discoveryScore;
}

export const bookingLinks = CJ_LINKS;

const trackedUrl = cjTracked;

function travelerCount(trip) {
  const count = Number.parseInt(trip?.guestCount, 10);
  return Number.isFinite(count) && count > 0 ? Math.min(count, 30) : 1;
}

export function bookingStayUrl(destination, trip = {}) {
  const params = new URLSearchParams({ ss: `${destination.city}, ${destination.country}` });
  if (!trip?.isFlexible && trip?.tripStart && trip?.tripEnd) {
    params.set("checkin", trip.tripStart);
    params.set("checkout", trip.tripEnd);
  }
  params.set("group_adults", String(travelerCount(trip)));
  const rooms = Number.parseInt(trip?.roomCount, 10);
  params.set("no_rooms", String(Number.isFinite(rooms) && rooms > 0 ? Math.min(rooms, 30) : 1));
  params.set("group_children", "0");
  const target = `https://www.booking.com/searchresults.html?${params.toString()}`;
  return `${bookingLinks.stays}?url=${encodeURIComponent(target)}`;
}

export function bookingHotelUrl(destination, hotelName, trip = {}) {
  const params = new URLSearchParams({ ss: `${hotelName}, ${destination.city}, ${destination.country}` });
  if (!trip?.isFlexible && trip?.tripStart && trip?.tripEnd) {
    params.set("checkin", trip.tripStart);
    params.set("checkout", trip.tripEnd);
  }
  params.set("group_adults", String(travelerCount(trip)));
  params.set("no_rooms", "1");
  params.set("group_children", "0");
  return trackedUrl(bookingLinks.stays, `https://www.booking.com/searchresults.html?${params.toString()}`);
}

export function bookingPropertyUrl(hotel, trip = {}) {
  if (!hotel?.bookingUrl) return null;
  let target;
  try { target = new URL(hotel.bookingUrl); }
  catch { return null; }
  if (target.protocol !== "https:" || !(target.hostname === "booking.com" || target.hostname.endsWith(".booking.com"))) return null;
  if (!trip?.isFlexible && trip?.tripStart && trip?.tripEnd) {
    target.searchParams.set("checkin", trip.tripStart);
    target.searchParams.set("checkout", trip.tripEnd);
  }
  target.searchParams.set("group_adults", String(travelerCount(trip)));
  const rooms = Number.parseInt(trip?.roomCount, 10);
  target.searchParams.set("no_rooms", String(Number.isFinite(rooms) && rooms > 0 ? Math.min(rooms, 30) : 1));
  target.searchParams.set("group_children", "0");
  const currency = String(trip?.currency || hotel.currency || "").toUpperCase();
  if (/^[A-Z]{3}$/.test(currency)) target.searchParams.set("selected_currency", currency);
  let clickUrl = bookingLinks.stays;
  try {
    const candidate = new URL(hotel.cjTrackingBaseUrl || bookingLinks.stays);
    if (candidate.protocol === "https:" && CJ_HOSTS.some((host) => candidate.hostname === host || candidate.hostname.endsWith(`.${host}`))) clickUrl = candidate.toString().replace(/\/$/, "");
  } catch {}
  return trackedUrl(clickUrl, target.toString());
}

export function bookingFlightUrl(destination, trip = {}) {
  const requestedChildren = Number.parseInt(trip?.children, 10);
  const children = Number.isFinite(requestedChildren) ? Math.min(20, Math.max(0, requestedChildren)) : 0;
  const requestedAdults = Number.parseInt(trip?.adults, 10);
  const adults = Number.isFinite(requestedAdults) ? Math.min(30, Math.max(1, requestedAdults)) : Math.max(1, travelerCount(trip) - children);
  const params = new URLSearchParams({
    type: "ROUNDTRIP",
    cabinClass: ["ECONOMY", "PREMIUM_ECONOMY", "BUSINESS", "FIRST"].includes(trip?.cabinClass) ? trip.cabinClass : "ECONOMY",
    children: String(children),
    adults: String(adults),
    to: `${destination.airport}.AIRPORT`,
  });
  const origin = String(trip?.originAirport || "").trim().toUpperCase();
  if (/^[A-Z]{3}$/.test(origin)) params.set("from", `${origin}.AIRPORT`);
  if (!trip?.isFlexible && trip?.tripStart && trip?.tripEnd) {
    params.set("depart", trip.tripStart);
    params.set("return", trip.tripEnd);
  }
  const route = origin && /^[A-Z]{3}$/.test(origin)
    ? `${origin}.AIRPORT-${destination.airport}.AIRPORT/`
    : "index.html";
  return trackedUrl(bookingLinks.flights, `https://flights.booking.com/flights/${route}?${params.toString()}`);
}

export function bookingActivityUrl(destination) {
  const params = new URLSearchParams({ query: `${destination.city}, ${destination.country}` });
  return trackedUrl(bookingLinks.activities, `https://www.booking.com/attractions/searchresults.html?${params.toString()}`);
}

export function diningSearchUrl(destination) {
  return `https://www.google.com/maps/search/${encodeURIComponent(`restaurants in ${destination.city}, ${destination.country}`)}`;
}

// Keep outbound place providers behind one boundary so future restaurant and
// activity partners can be introduced without changing the results UI.
export function placeProviderUrl(place, destination) {
  if (place?.bookingUrl) return place.bookingUrl;
  if (place?.detailsUrl) return place.detailsUrl;
  if (place?.providerUrl) return place.providerUrl;
  return `https://www.google.com/maps/search/${encodeURIComponent(`${place?.name || ""}, ${destination.city}, ${destination.country}`)}`;
}
import verifiedBatch01 from "../../scripts/destinations/verified-batch-01.json" with { type: "json" };
import verifiedBatch02 from "../../scripts/destinations/verified-batch-02.json" with { type: "json" };
import verifiedBatch03 from "../../scripts/destinations/verified-batch-03.json" with { type: "json" };
import verifiedBatch04 from "../../scripts/destinations/verified-batch-04.json" with { type: "json" };
import verifiedBatch05 from "../../scripts/destinations/verified-batch-05.json" with { type: "json" };
import verifiedBatch06 from "../../scripts/destinations/verified-batch-06.json" with { type: "json" };
import OUTCOME_INDEX from "./destinationOutcomeIndex.json" with { type: "json" };
import { enrichDestinationIntelligence } from "./destinationIntelligence.js";
import { applyBudgetEditorial } from "./budgetDestinations.js";
import { MOUNTAIN_BASE } from "./mountainDestinations.js";
import { IMAGE_ALTS } from "./imageAlts.js";
import destinationFacts from "./destinationFacts.json" with { type: "json" };
import { LAUNCH_SET } from "./launchSet.js";
import { CHEAP_STAYS_CHECKED } from "./cheapStays.js";
import { CJ_HOSTS, CJ_LINKS, cjTracked } from "../lib/booking/cj.js";

// Exact lookups for the master list. No trimming, case folding or fuzzy
// matching: a quiz result string either is an Exact Match or it isn't.
const BY_EXACT_MATCH = new Map(destinations.filter((item) => item.exactMatch).map((item) => [item.exactMatch, item]));
const BY_OUTCOME_ID = new Map(destinations.filter((item) => item.outcomeId).map((item) => [item.outcomeId, item]));
export function destinationByExactMatch(value) { return BY_EXACT_MATCH.get(value) || null; }
export function destinationByOutcomeId(outcomeId) { return BY_OUTCOME_ID.get(outcomeId) || null; }
