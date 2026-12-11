import { ADVISOR, MONTHS, placeLabel, travellersLabel, type Brief } from "./data";
import type { Facet } from "./intent";

// The planner asks one thing at a time. Each question brings its own answer UI, and questions
// appear, disappear or change wording based on earlier answers.
export type Q = "confirm" | "when" | "where" | "who" | "ages" | "surprise" | "flights" | "stays" | "bath" | "interests" | "pace" | "budget" | "musts" | "review";
export const ORDER: Q[] = ["confirm", "when", "where", "who", "ages", "surprise", "flights", "stays", "bath", "interests", "pace", "budget", "musts", "review"];

const SURPRISE_OCCASIONS = ["Anniversary", "Birthday", "Proposal"];

export function applies(q: Q, b: Brief) {
  if (q === "ages") return b.children > 0;
  if (q === "surprise") return !!b.occasion && SURPRISE_OCCASIONS.includes(b.occasion);
  if (q === "bath") return b.stayStyle.includes("Ryokans & onsens");
  return true;
}

export function nextQ(b: Brief, answered: Set<Q>): Q | null {
  return ORDER.find((q) => applies(q, b) && !answered.has(q)) ?? null;
}

/** Questions already answered by the search itself. */
export function knownFrom(facets: Facet[]): Q[] {
  const has = (l: string) => facets.some((f) => f.label === l);
  const out: Q[] = [];
  if (has("When") && has("Length")) out.push("when");
  if (facets.some((f) => f.label === "Who" && f.value !== "Friends")) out.push("who");
  if (has("Loves")) out.push("interests");
  if (has("Pace")) out.push("pace");
  if (has("Budget")) out.push("budget");
  if (has("Places")) out.push("where");
  return out;
}

export function ask(q: Q, b: Brief): string {
  switch (q) {
    case "confirm": return "Here's what I picked up from your search. Is this right?";
    case "when": return b.month && b.raw.toLowerCase().includes(b.month.toLowerCase()) ? `${b.month} it is. How long would you like to go for?` : "When would you like to go, and for how long?";
    case "where": return "Where in Japan would you like to go? Every trip starts in Tokyo. Choose as many places as you like.";
    case "who": return b.occasion ? `Who's coming along for the ${b.occasion.toLowerCase()}?` : "Who's coming along?";
    case "ages": return `How old ${b.children === 1 ? "is your child" : "are the children"}? It helps me choose the right rooms and tours.`;
    case "surprise": return `Is the ${b.occasion!.toLowerCase()} trip a surprise?`;
    case "flights": return "Where are you flying from, and how would you like to fly?";
    case "stays": return b.occasion === "Anniversary" || b.occasion === "Honeymoon" ? "What kind of places do you love to stay? Choose as many as you like." : "What kind of places do you like to stay? Choose as many as you like.";
    case "bath": return "Would you like a private open-air onsen bath in your room?";
    case "interests": return b.children ? "What would the family love to do?" : "What would you love to spend your days doing?";
    case "pace": return "How full would you like each day to be?";
    case "budget": return b.ownFlights ? "Roughly what would you like to spend per person, not including flights?" : "Roughly what would you like to spend per person, including flights?";
    case "musts": return "Is there anything that's a must-have or a deal-breaker?";
    case "review": return "Here's your brief. Change anything you like, or I'll build your itinerary.";
  }
}

export const money0 = (n: number) => `$${Math.round(n / 1000)}k`;

export function summary(q: Q, b: Brief): string {
  switch (q) {
    case "confirm": return "That's right";
    case "when": return `${b.month} · ${b.nights} nights${b.flexible ? " · flexible" : ""}`;
    case "where": return ["Tokyo", ...b.places.map(placeLabel)].join(", ");
    case "who": return `${travellersLabel(b)}${b.occasion ? ` · ${b.occasion.toLowerCase()}` : ""}`;
    case "ages": return b.childAges.join(", ") || "Prefer not to say";
    case "surprise": return b.surprise ? "Yes, it's a surprise" : "No, we're planning it together";
    case "flights": return b.ownFlights ? "I'll book my own flights" : `${b.cabin} from ${b.from}`;
    case "stays": return b.stayStyle.join(", ") || "Surprise me";
    case "bath": return b.bath ? "Yes, a private onsen" : "Not needed";
    case "interests": return b.interests.join(", ") || "A bit of everything";
    case "pace": return b.pace;
    case "budget": return b.budget ? `Around $${b.budget.toLocaleString("en-AU")}${b.budget >= 200000 ? "+" : ""} pp` : "Not sure yet, guide me";
    case "musts": return b.musts.length ? b.musts.map(([t, l]) => `${t === "must" ? "✓" : "✕"} ${l}`).join(", ") : "Nothing else";
    case "review": return "Build my itinerary";
  }
}

/** A short reply that shows the answer was understood, and how it changes the plan. */
export function ack(q: Q, b: Brief): string | null {
  switch (q) {
    case "when":
      if (b.month === "April" || b.month === "March") return "Lovely timing. That's cherry blossom season, so I'll book stays that fill early.";
      if (b.month === "November" || b.month === "October") return "Autumn is beautiful, with maple colours in Kyoto and crisp, clear days.";
      if (b.month === "January" || b.month === "February") return b.places.includes("Hokkaido") ? "Winter means deep powder in Hokkaido and quieter temples. I'll keep that in mind." : b.places.includes("Hakone") ? "Winter means snow in Hakone and quieter temples. I'll keep that in mind." : "Winter means crisp, clear days and quieter temples. I'll keep that in mind.";
      return null;
    case "where":
      if (b.places.includes("Hokkaido") && [11, 0, 1, 2].includes(MONTHS.indexOf(b.month))) return "Hokkaido in winter means some of the best powder snow in the world. I'll include ski days.";
      if (b.places.includes("Okinawa")) return "Okinawa is a lovely way to end a trip, with a few slow days by the sea.";
      if (b.places.length >= 4) return "That's a lot of Japan. I'll keep the travel days easy, with bullet trains and short flights.";
      return null;
    case "who":
      if (b.children) return `A family trip. I'll look for connecting rooms and tours that work for ${b.children === 1 ? "a child" : "kids"}.`;
      if (b.occasion === "Anniversary" || b.occasion === "Honeymoon") return "Two of you, for something special. I'll keep it romantic.";
      if (b.adults === 1) return "A solo trip. I'll favour private guides and counter dining.";
      return null;
    case "surprise": return b.surprise ? `Got it. I'll let your advisor know, so they contact you discreetly.` : null;
    case "flights": return b.ownFlights ? "No problem. I'll leave flights out and plan from your arrival in Tokyo." : b.cabin === "First" ? "First it is. ANA's First Square suite is the most private way to Japan." : null;
    case "stays":
      if (b.stayStyle.includes("Ryokans & onsens")) return "Ryokans are the heart of a Japan trip. I'll include at least two.";
      if (b.stayStyle.includes("Design-led")) return "Design-led it is. Tokyo has some brilliant new hotels.";
      return null;
    case "interests": return b.interests.includes("Food") ? "Japan is made for food lovers. I'll find counters you can't book on your own." : null;
    case "budget":
      if (!b.budget) return "That's fine. I'll suggest a balanced trip, and you can change any part of it.";
      return `${budgetTier(b.budget).label}. ${budgetTier(b.budget).note}`;
    default: return null;
  }
}

export function budgetTier(n: number) {
  if (n >= 60000) return { label: "Ultra-luxury", note: "First class, the best suites and private guides throughout." };
  if (n < 14000) return { label: "Boutique luxury", note: "Think The Peninsula, The Ritz-Carlton and small-group tours." };
  if (n < 26000) return { label: "Signature luxury", note: "Aman Tokyo, Gora Kadan and private guides on key days." };
  return { label: "No compromises", note: "First class, Aman Kyoto and private guides throughout." };
}

/** The trip-so-far strip at the top of the planner. */
export const STRIP: { q: Q; label: string; value: (b: Brief) => string }[] = [
  { q: "confirm", label: "Where", value: (b) => b.destination },
  { q: "when", label: "When", value: (b) => `${b.month.slice(0, 3)} · ${b.nights} nights` },
  { q: "where", label: "Places", value: (b) => (b.places.join() === "Hakone,Kyoto" ? "Classic route" : `${b.places.length + 1} places`) },
  { q: "who", label: "Who", value: (b) => (b.children ? `${b.adults + b.children} travellers` : b.adults === 1 ? "Solo" : `${b.adults} adults`) },
  { q: "flights", label: "Flights", value: (b) => (b.ownFlights ? "Own flights" : `${b.cabin}`) },
  { q: "stays", label: "Stays", value: (b) => b.stayStyle[0] ?? "Mixed" },
  { q: "interests", label: "Loves", value: (b) => b.interests.slice(0, 2).join(", ") || "Everything" },
  { q: "pace", label: "Pace", value: (b) => b.pace },
  { q: "budget", label: "Budget", value: (b) => (b.budget ? `${money0(b.budget)} pp` : "Flexible") },
];
