import { BUDGET_MAX, BUDGET_MIN, DEFAULT_BRIEF, DEFAULT_PLACES, placeLabel, type City, INTERESTS, MAX_ADULTS, MAX_CHILDREN, MONTHS, NIGHTS_MAX, NIGHTS_MIN, ORIGINS, type Brief, type Interest } from "./data";

// Lightweight natural-language reading of a search, standing in for the shared AI layer.
const DESTS: Record<string, string> = {
  japan: "Japan", tokyo: "Japan", kyoto: "Japan", osaka: "Japan", hakone: "Japan", hokkaido: "Japan", niseko: "Japan", sapporo: "Japan", furano: "Japan",
  okinawa: "Japan", kerama: "Japan", hiroshima: "Japan", miyajima: "Japan", kobe: "Japan",
  fiji: "Fiji", bali: "Bali", italy: "Italy", maldives: "Maldives", "french polynesia": "French Polynesia",
  "new zealand": "New Zealand", norway: "Norway", finland: "Finland", greece: "Greece", france: "France",
};
const WORDS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fourteen: 14 };
const OCCASIONS: [RegExp, string][] = [
  [/anniversar/i, "Anniversary"], [/honeymoon/i, "Honeymoon"], [/birthday/i, "Birthday"], [/retire/i, "Retirement"], [/proposal|propose/i, "Proposal"],
];
const INTEREST_WORDS: [RegExp, Interest][] = [
  [/food|foodie|eat|sushi|dining|restaurant|culinary/i, "Food"], [/design|architect/i, "Design"], [/culture|temple|history|tradition/i, "Culture"],
  [/nature|hik|garden|outdoor|mountain/i, "Nature"], [/onsen|ryokan|hot spring/i, "Onsen"], [/\bart\b|museum|gallery/i, "Art"], [/shop/i, "Shopping"],
];

export type Facet = { label: string; value: string };
export type Reading = { brief: Brief; destination: string | null; isPlanning: boolean; facets: Facet[]; known: boolean };

const num = (s: string) => (/^\d+$/.test(s) ? +s : WORDS[s.toLowerCase()] ?? 0);

/** A budget in free text, per person: "$15k each", "budget of $20,000", "around 30k". Amounts need a $ or a k.
    "in total" / "all up" divides by the number of travellers. Returns null if there's no budget. */
export function parseBudget(text: string, travellers: number, min = BUDGET_MIN): number | null {
  const t = text.toLowerCase();
  const m = t.match(/\$\s?(\d[\d,]*(?:\.\d+)?)\s?(k|m)?\b|\b(\d+(?:\.\d+)?)\s?(k|m)\b/);
  if (!m) return null;
  const n = parseFloat((m[1] ?? m[3]).replace(/,/g, ""));
  const unit = m[2] ?? m[4];
  let v = unit === "k" ? n * 1000 : unit === "m" ? n * 1000000 : n;
  if (/in total|all up|total budget|altogether|for (all|everyone|us all)/.test(t) && travellers > 1) v = v / travellers;
  return Math.min(BUDGET_MAX, Math.max(min, Math.round(v / 1000) * 1000));
}

export function read(q: string): Reading {
  const text = q.toLowerCase();
  const destKey = Object.keys(DESTS).find((k) => text.includes(k));
  const destination = destKey ? DESTS[destKey] : null;
  const facets: Facet[] = [];
  const brief: Brief = { ...DEFAULT_BRIEF, raw: q, interests: [], musts: [...DEFAULT_BRIEF.musts] };
  if (destination) { brief.destination = destination; facets.push({ label: "Where", value: destination }); }

  const month = MONTHS.find((m) => text.includes(m.toLowerCase()) || new RegExp(`\\b${m.slice(0, 3).toLowerCase()}\\b`).test(text));
  const season = /christmas|xmas|new year/.test(text) ? "December" : /easter/.test(text) ? "April" : /golden week/.test(text) ? "May" : /cherry blossom|blossom|spring/.test(text) ? "April" : /autumn|fall|foliage/.test(text) ? "November" : /winter|ski|snow/.test(text) ? "January" : null;
  if (month || season) { brief.month = month ?? season!; facets.push({ label: "When", value: brief.month }); }

  const dur = text.match(/(\d+|[a-z]+)[\s-]*(nights?|days?|weeks?)/);
  if (dur && num(dur[1])) {
    const n = num(dur[1]);
    brief.nights = Math.min(NIGHTS_MAX, Math.max(NIGHTS_MIN, /week/.test(dur[2]) ? n * 7 - 1 : /day/.test(dur[2]) ? n - 1 : n));
    facets.push({ label: "Length", value: `${brief.nights} nights` });
  }

  const occasion = OCCASIONS.find(([re]) => re.test(text));
  if (occasion) { brief.occasion = occasion[1]; facets.push({ label: "Occasion", value: occasion[1] }); }

  // Who's travelling. Only what the search actually says: anything unclear is left for the planner to ask.
  const kids = text.match(/(\d+|[a-z]+)\s+(kids|children|teenagers|teens|sons|daughters)/);
  if (kids && num(kids[1])) { brief.children = Math.min(MAX_CHILDREN, num(kids[1])); }
  else if (/family|kids|children|teen/.test(text)) brief.children = 2;
  const solo = /\bsolo\b|by myself|on my own|just me\b/.test(text);
  const couple = /couple|partner|wife|husband|boyfriend|girlfriend|fianc|honeymoon|anniversar|propos/.test(text);
  const relative = text.match(/\b(mum|mom|mother|dad|father|parents|sister|brother|grandma|grandmother|grandpa|grandfather|nan|nana|aunt|uncle|cousin|best friend)\b/);
  const friends = !relative && /\bfriends\b|\bmates\b|girls'? trip|boys'? trip|\blads\b|\bgroup\b/.test(text);
  if (solo) brief.adults = 1;
  else if (relative) brief.adults = relative[1] === "parents" ? 3 : 2;

  // Party size, e.g. "trip for 2" or "family ski trip for 5" (but not "for 10 nights").
  const partyMatch = text.match(/\bfor\s+(\d+|[a-z]+)\b(?!\s*(?:nights?|days?|weeks?))/);
  const party = partyMatch ? num(partyMatch[1]) : 0;
  if (party >= 1 && party <= MAX_ADULTS + MAX_CHILDREN) {
    if (kids && num(kids[1])) brief.adults = Math.min(MAX_ADULTS, Math.max(1, party - brief.children));
    else if (brief.children) { brief.adults = party >= 3 ? 2 : 1; brief.children = Math.min(MAX_CHILDREN, Math.max(1, party - brief.adults)); }
    else brief.adults = Math.min(MAX_ADULTS, party);
  }

  const adultsLabel = `${brief.adults} adult${brief.adults === 1 ? "" : "s"}`;
  let who: string | null = null;
  if (brief.children) who = `${adultsLabel}, ${brief.children} ${/teen/.test(text) ? "teens" : "children"}`;
  else if (solo || (party === 1)) who = "Solo";
  else if (friends && !party) who = "Friends"; // how many isn't known yet, so the planner still asks
  else if (party > 2 || (friends && party)) who = `Group of ${brief.adults}`;
  else if (couple && brief.adults === 2) who = "Couple";
  else if (relative || party === 2) who = adultsLabel;
  if (who) facets.push({ label: "Who", value: who });

  const from = ORIGINS.find((o) => text.includes(`from ${o.toLowerCase()}`));
  if (from) { brief.from = from; facets.push({ label: "From", value: from }); }

  // Places in Japan. Naming somewhere beyond the classic route adds it. A ski trip is just Tokyo and Hokkaido,
  // and naming only places beyond the classic route (e.g. "Osaka and Hiroshima") plans just those.
  const EXTRA: [RegExp, City][] = [[/\b(osaka|kobe|universal studios|usj)\b/, "Osaka"], [/\b(hiroshima|miyajima)\b/, "Hiroshima"], [/\b(hokkaido|niseko|sapporo|furano)\b/, "Hokkaido"], [/\b(okinawa|kerama)\b/, "Okinawa"]];
  const extras = EXTRA.filter(([re]) => re.test(text)).map(([, c]) => c);
  const ski = /\b(ski|skiing|snowboard\w*|powder)\b/.test(text);
  if (ski) brief.ski = true;
  if (ski && !extras.includes("Hokkaido")) extras.push("Hokkaido");
  if (extras.length) {
    const classicNamed = (["Hakone", "Kyoto"] as City[]).filter((c) => new RegExp(`\\b${c.toLowerCase()}\\b`).test(text));
    const tokyoNamed = /\btokyo\b/.test(text);
    brief.places = ski && !classicNamed.length ? extras : classicNamed.length ? [...classicNamed, ...extras] : extras.length >= 2 || tokyoNamed ? extras : [...DEFAULT_PLACES, ...extras];
    if (ski && !month && !season) { brief.month = "January"; if (!facets.some((f) => f.label === "When")) facets.push({ label: "When", value: "January" }); }
    facets.push({ label: "Places", value: ["Tokyo", ...brief.places.map(placeLabel)].join(", ") });
  }

  const budget = parseBudget(text, brief.adults + brief.children);
  if (budget !== null) { brief.budget = budget; facets.push({ label: "Budget", value: `$${budget.toLocaleString("en-AU")}${budget >= BUDGET_MAX ? "+" : ""} pp` }); }

  for (const [re, i] of INTEREST_WORDS) if (re.test(text) && !brief.interests.includes(i)) brief.interests.push(i);
  if (brief.interests.length) facets.push({ label: "Loves", value: brief.interests.join(", ") });
  else brief.interests = brief.children ? ["Nature", "Culture"] : ["Food", "Culture"];

  if (/slow|relax|unhurried|easy/.test(text)) { brief.pace = "Relaxed"; facets.push({ label: "Pace", value: "Relaxed" }); }
  else if (/packed|action|see everything|busy/.test(text)) { brief.pace = "Full"; facets.push({ label: "Pace", value: "Full" }); }
  if (/ryokan/.test(text)) brief.musts = [["must", "Ryokan stays"], ...brief.musts.filter(([, m]) => m !== "Private guides")];
  if (/first class/.test(text)) brief.cabin = "First";

  // A trip idea is a destination plus at least one planning detail, or explicit planning words.
  const details = facets.filter((f) => f.label !== "Where").length;
  const planningWords = /\b(plan|trip|itinerary|holiday|getaway|escape|visit|travel)\b/.test(text);
  const isPlanning = !!destination && (details >= 1 || planningWords);
  const known = !!destination || /cruise|tour|stay|flight|holiday|luxury|honeymoon|family/.test(text);
  return { brief, destination, isPlanning, facets, known };
}

export const allInterests = INTERESTS;
