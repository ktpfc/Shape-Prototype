// Sample TA product catalog for the Shape prototype. Prices are indicative AUD per person.
export type Kind = "flight" | "stay" | "tour" | "experience";
export type Interest = "Food" | "Design" | "Culture" | "Nature" | "Onsen" | "Art" | "Shopping";
export type City = "Tokyo" | "Hakone" | "Kyoto" | "Osaka" | "Hiroshima" | "Hokkaido" | "Okinawa";

/** Places a trip can include besides Tokyo (where every trip starts), in route order.
    weight: share of the nights. cap: the most nights a place gets, so long trips don't leave weeks
    in a small place with little to do (extra nights go to the other stops; Tokyo and Kyoto have no cap). */
export const PLACES: { city: City; label: string; blurb: string; img: string; weight: number; cap?: number }[] = [
  { city: "Hokkaido", label: "Hokkaido", blurb: "Powder snow in winter, lavender in summer", img: "assets/japan-places/niseko-mountains.jpg", weight: 3, cap: 8 },
  { city: "Hakone", label: "Hakone", blurb: "Ryokans, onsens and Fuji views", img: "assets/video/japan-fuji-poster.jpg", weight: 2, cap: 3 },
  { city: "Kyoto", label: "Kyoto", blurb: "Temples, gardens and geisha districts", img: "assets/unsplash/tour-pagoda.jpg", weight: 3 },
  { city: "Osaka", label: "Osaka", blurb: "Street food, Kobe beef and Universal Studios", img: "assets/japan-places/osaka-dotonbori.jpg", weight: 2, cap: 5 },
  { city: "Hiroshima", label: "Hiroshima & Miyajima", blurb: "History, and the floating torii", img: "assets/japan-places/miyajima-torii.jpg", weight: 2, cap: 4 },
  { city: "Okinawa", label: "Okinawa", blurb: "Beaches, reefs and island culture", img: "assets/japan-places/okinawa-beach.jpg", weight: 3, cap: 7 },
];
/** The classic route: Tokyo, then Hakone and Kyoto. */
export const DEFAULT_PLACES: City[] = ["Hakone", "Kyoto"];
export const placeLabel = (c: City) => PLACES.find((p) => p.city === c)?.label ?? c;
const WINTER = [11, 0, 1, 2];
const SUMMER = [5, 6, 7, 8];

export type Product = {
  id: string;
  kind: Kind;
  /** Products in the same group can be swapped for one another. */
  group: string;
  title: string;
  supplier: string;
  img: string;
  /** Per person: a flat price for flights, tours and experiences; per night for stays. */
  price: number;
  reason: string;
  occasionReason?: string;
  detail?: string;
  city?: City;
  interests?: Interest[];
  tag?: "TA Signature" | "Advisor pick" | "Preferred partner";
  duration?: string;
  /** Where the product comes from: TA's curated catalog or a live supplier connector. */
  source?: SourceId;
  /** Only offered in these months (0 = January), e.g. skiing in winter. */
  months?: number[];
};

export type SourceId = "procat" | "hotels" | "tourradar" | "viator" | "gds";
export const CONNECTORS: { id: SourceId; name: string; covers: string; kinds: Kind[]; ms: number }[] = [
  { id: "procat", name: "ProCat", covers: "TA curated · signature itineraries", kinds: ["stay", "tour", "experience"], ms: 420 },
  { id: "hotels", name: "Hotel connector", covers: "Live rates via co-consult", kinds: ["stay"], ms: 1150 },
  { id: "tourradar", name: "TourRadar", covers: "Guided and private tours", kinds: ["tour"], ms: 900 },
  { id: "viator", name: "Viator", covers: "Experiences and activities", kinds: ["experience", "tour"], ms: 780 },
  { id: "gds", name: "Flights (GDS)", covers: "Qantas, JAL, ANA live fares", kinds: ["flight"], ms: 1300 },
];

export const INTERESTS: Interest[] = ["Food", "Design", "Culture", "Nature", "Onsen", "Art", "Shopping"];

export const PRODUCTS: Product[] = [
  // Flights
  { id: "f-qf-out", kind: "flight", group: "flight-out", title: "Qantas Business", supplier: "Qantas", img: "assets/japan-places/qantas-787.jpg", price: 4890, duration: "Direct · 9h 10m",
    reason: "Direct, and lands mid-afternoon so you can check in and rest", tag: "Preferred partner" },
  { id: "f-jl-out", kind: "flight", group: "flight-out", title: "Japan Airlines Business", supplier: "Japan Airlines", img: "assets/japan-places/jal-787.jpg", price: 5240, duration: "1 stop · 11h 45m",
    reason: "Fully enclosed Sky Suite seats and Japanese dining on board" },
  { id: "f-nh-out", kind: "flight", group: "flight-out", title: "ANA First", supplier: "ANA", img: "assets/japan-places/ana-777.jpg", price: 11850, duration: "1 stop · 12h 05m",
    reason: "The First Square suite: the most private cabin to Japan", occasionReason: "A memorable start to your {occasion}" },
  { id: "f-qf-back", kind: "flight", group: "flight-back", title: "Qantas Business", supplier: "Qantas", img: "assets/japan-places/qantas-787.jpg", price: 4890, duration: "1 stop · 11h 30m",
    reason: "Leaves at a civilised hour, so there's no early start on your last day", tag: "Preferred partner" },
  { id: "f-jl-back", kind: "flight", group: "flight-back", title: "Japan Airlines Business", supplier: "Japan Airlines", img: "assets/japan-places/jal-787.jpg", price: 5240, duration: "1 stop · 12h 20m",
    reason: "Overnight flight with a lie-flat suite, landing early morning" },

  // Stays
  { id: "s-aman-tokyo", kind: "stay", group: "stay-Tokyo", city: "Tokyo", title: "Aman Tokyo", supplier: "Aman", img: "assets/unsplash/stay-tokyo.jpg", price: 870,
    reason: "Calm, ryokan-inspired rooms above the city, and close to Ginza's best counters", occasionReason: "Corner Premier room with skyline views, chosen for your {occasion}", tag: "Advisor pick" },
  { id: "s-peninsula", kind: "stay", group: "stay-Tokyo", city: "Tokyo", title: "The Peninsula Tokyo", supplier: "Peninsula Hotels", img: "assets/japan-places/tokyo-imperial-palace.jpg", price: 760,
    reason: "Overlooks the Imperial Palace gardens; easy walk to Ginza", tag: "Preferred partner" },
  { id: "s-janu", kind: "stay", group: "stay-Tokyo", city: "Tokyo", title: "Janu Tokyo", supplier: "Aman", img: "assets/japan-places/tokyo-azabudai-hills.jpg", price: 720,
    reason: "New, design-led and lively, in Azabudai Hills" },
  { id: "s-gora", kind: "stay", group: "stay-Hakone", city: "Hakone", title: "Gora Kadan", supplier: "Gora Kadan", img: "assets/unsplash/stay-ryokan.jpg", price: 1320,
    reason: "A former imperial retreat, with a private onsen and kaiseki in your suite", tag: "TA Signature" },
  { id: "s-ginyu", kind: "stay", group: "stay-Hakone", city: "Hakone", title: "Hakone Ginyu", supplier: "Hakone Ginyu", img: "assets/japan-places/hakone-yumoto-ryokan.jpg", price: 980,
    reason: "Every room has a valley-view open-air bath" },
  { id: "s-ritz-kyoto", kind: "stay", group: "stay-Kyoto", city: "Kyoto", title: "The Ritz-Carlton Kyoto", supplier: "Marriott Luxury", img: "assets/unsplash/stay-kyoto.jpg", price: 740,
    reason: "On the Kamogawa river, a short walk to Gion and Pontocho", tag: "Preferred partner" },
  { id: "s-aman-kyoto", kind: "stay", group: "stay-Kyoto", city: "Kyoto", title: "Aman Kyoto", supplier: "Aman", img: "assets/unsplash/package-garden.jpg", price: 1180,
    reason: "A hidden forest garden at the foot of Hidari Daimonji", occasionReason: "The most secluded stay in Kyoto, ideal for your {occasion}", tag: "Advisor pick" },
  { id: "s-tawaraya", kind: "stay", group: "stay-Kyoto", city: "Kyoto", title: "Tawaraya Ryokan", supplier: "Tawaraya", img: "assets/unsplash/stay-ryokan.jpg", price: 1040,
    reason: "300 years old, and Kyoto's most traditional ryokan" },
  { id: "s-hoshinoya", kind: "stay", group: "stay-Kyoto", city: "Kyoto", title: "Hoshinoya Kyoto", supplier: "Hoshino Resorts", img: "assets/japan-places/kyoto-hozugawa-river.jpg", price: 960,
    reason: "Reached by private boat along the Oi river in Arashiyama" },

  // Tours (guided) and experiences
  { id: "x-omakase", kind: "experience", group: "x", city: "Tokyo", interests: ["Food"], title: "Private omakase in Ginza", supplier: "TA Experiences", img: "assets/shape/sushi.png", price: 690, duration: "Evening · 2.5 hrs",
    reason: "An eight-seat counter we book through our Tokyo partner", tag: "Advisor pick" },
  { id: "x-tsukiji", kind: "tour", group: "x", city: "Tokyo", interests: ["Food", "Culture"], title: "Tsukiji market with a chef", supplier: "Context Travel", img: "assets/japan-places/tokyo-tsukiji-market.jpg", price: 320, duration: "Morning · 3 hrs",
    reason: "Tasting breakfast through the outer market with a sushi chef" },
  { id: "x-sumo", kind: "experience", group: "x", city: "Tokyo", interests: ["Culture"], title: "Private sumo morning practice", supplier: "TA Experiences", img: "assets/japan-places/tokyo-sumo.jpg", price: 410, duration: "Morning · 2 hrs",
    reason: "Watch a stable train up close, then breakfast with the wrestlers" },
  { id: "x-design", kind: "tour", group: "x", city: "Tokyo", interests: ["Design", "Art", "Shopping"], title: "Omotesando design walk", supplier: "Context Travel", img: "assets/japan-places/tokyo-omotesando-hills.jpg", price: 380, duration: "Afternoon · 3 hrs",
    reason: "Tadao Ando, SANAA and Kengo Kuma, with an architect" },
  { id: "x-ashi", kind: "tour", group: "x", city: "Hakone", interests: ["Nature", "Art"], title: "Lake Ashi & Open-Air Museum", supplier: "TA Experiences", img: "assets/japan-places/hakone-lake-ashi.jpg", price: 450, duration: "Full day · private car",
    reason: "Fuji views from a private boat, then sculpture in the hills", tag: "TA Signature" },
  { id: "x-moss", kind: "tour", group: "x", city: "Kyoto", interests: ["Culture", "Nature"], title: "Moss temples at opening, private guide", supplier: "TA Experiences", img: "assets/shape/kyoto-guide.png", price: 520, duration: "Morning · 4 hrs",
    reason: "In before the crowds, with a guide who has worked with us for 10 years", tag: "TA Signature" },
  { id: "x-tea", kind: "experience", group: "x", city: "Kyoto", interests: ["Culture", "Art"], title: "Tea ceremony with a maiko", supplier: "TA Experiences", img: "assets/articles/tea-ceremony.jpg", price: 480, duration: "Afternoon · 2 hrs",
    reason: "A private tea house in Gion, with an interpreter" },
  { id: "x-kikunoi", kind: "experience", group: "x", city: "Kyoto", interests: ["Food"], title: "Kikunoi Honten kaiseki dinner", supplier: "Kikunoi", img: "assets/japan-places/kaiseki-dinner.jpg", price: 560, duration: "Evening · 3 hrs",
    reason: "Three Michelin stars, in a private tatami room", occasionReason: "Your {occasion} dinner: a private room over the garden" },
  { id: "x-knife", kind: "experience", group: "x", city: "Kyoto", interests: ["Design", "Shopping", "Food"], title: "Nishiki market & knife-making", supplier: "TA Experiences", img: "assets/japan-places/kyoto-nishiki-market.jpg", price: 360, duration: "Morning · 3 hrs",
    reason: "Have a knife engraved at a 400-year-old maker" },
  { id: "x-nara", kind: "tour", group: "x", city: "Kyoto", interests: ["Culture", "Nature"], title: "Nara day trip, private guide", supplier: "Luxury Gold", img: "assets/japan-places/nara-deer.jpg", price: 640, duration: "Full day · private car",
    reason: "Todai-ji and the deer park, with lunch in a garden restaurant" },

  // Wider range for browsing and mixing and matching
  { id: "x-sake", kind: "experience", group: "x", city: "Tokyo", interests: ["Food"], title: "Private sake tasting with a brewer", supplier: "TA Experiences", img: "assets/japan-places/sake-barrels.jpg", price: 290, duration: "Evening · 2 hrs",
    reason: "Six small-batch sakes, paired with izakaya plates in Ebisu" },
  { id: "x-teamlab", kind: "experience", group: "x", city: "Tokyo", interests: ["Art", "Design"], title: "teamLab Planets, after hours", supplier: "TA Experiences", img: "assets/japan-places/tokyo-teamlab.jpg", price: 240, duration: "Evening · 2 hrs",
    reason: "Walk through the digital art rooms after the crowds have gone" },
  { id: "x-tokyo-night", kind: "tour", group: "x", city: "Tokyo", interests: ["Culture", "Food"], title: "Tokyo after dark, private guide", supplier: "Context Travel", img: "assets/japan-places/tokyo-golden-gai.jpg", price: 420, duration: "Evening · 3.5 hrs",
    reason: "Hidden bars in Golden Gai and yakitori under the train tracks" },
  { id: "x-kimono", kind: "experience", group: "x", city: "Tokyo", interests: ["Culture", "Shopping"], title: "Kimono fitting in Asakusa", supplier: "TA Experiences", img: "assets/japan-places/tokyo-asakusa-kimono.jpg", price: 260, duration: "Morning · 2 hrs",
    reason: "A silk kimono, then a stroll around Senso-ji with a photographer" },
  { id: "x-ropeway", kind: "tour", group: "x", city: "Hakone", interests: ["Nature"], title: "Owakudani volcanic valley & ropeway", supplier: "TA Experiences", img: "assets/japan-places/hakone-owakudani.jpg", price: 310, duration: "Half day · private car",
    reason: "Fly over steaming vents, with Fuji views on a clear day" },
  { id: "x-pola", kind: "experience", group: "x", city: "Hakone", interests: ["Art", "Design"], title: "Pola Museum of Art, curator-led", supplier: "TA Experiences", img: "assets/japan-places/hakone-pola-museum.jpg", price: 280, duration: "Afternoon · 2 hrs",
    reason: "Monet and Renoir in a glass building in the beech forest" },
  { id: "x-inari", kind: "tour", group: "x", city: "Kyoto", interests: ["Culture", "Nature"], title: "Fushimi Inari at dawn", supplier: "Context Travel", img: "assets/japan-places/kyoto-fushimi-inari.jpg", price: 290, duration: "Early morning · 3 hrs",
    reason: "Walk the thousand torii gates before the day-trippers arrive" },
  { id: "x-cooking", kind: "experience", group: "x", city: "Kyoto", interests: ["Food", "Culture"], title: "Kaiseki cooking class in a machiya", supplier: "TA Experiences", img: "assets/japan-places/kaiseki-dishes.jpg", price: 450, duration: "Afternoon · 3 hrs",
    reason: "Cook a seasonal menu with a chef in a 100-year-old townhouse" },
  { id: "x-zen", kind: "experience", group: "x", city: "Kyoto", interests: ["Culture", "Nature"], title: "Zen meditation with a monk", supplier: "TA Experiences", img: "assets/shape/kyoto-guide.png", price: 210, duration: "Morning · 1.5 hrs",
    reason: "A private session at a sub-temple usually closed to visitors", occasionReason: "A calm, shared moment to start a day of your {occasion}" },
  { id: "x-bamboo", kind: "tour", group: "x", city: "Kyoto", interests: ["Nature"], title: "Arashiyama bamboo grove at sunrise", supplier: "Luxury Gold", img: "assets/japan-places/kyoto-arashiyama-bamboo.jpg", price: 340, duration: "Early morning · 3 hrs",
    reason: "The grove at first light, then breakfast at Hoshinoya" },
  { id: "x-gion", kind: "tour", group: "x", city: "Kyoto", interests: ["Culture"], title: "Gion evening walk with a historian", supplier: "Context Travel", img: "assets/japan-places/kyoto-gion-shirakawa.jpg", price: 260, duration: "Evening · 2 hrs",
    reason: "The teahouse district's stories, as the lanterns come on" },

  // More of Japan (version 3): Osaka, Hiroshima & Miyajima, Hokkaido, Okinawa, and Tokyo DisneySea for families.
  { id: "x-disneysea", kind: "experience", group: "x", city: "Tokyo", interests: [], title: "Tokyo DisneySea, with a private guide", supplier: "TA Experiences", img: "assets/japan-places/tokyo-disneysea.jpg", price: 520, duration: "Full day",
    reason: "A guide who knows the shortest queues, and the best spot for the evening show" },
  { id: "s-waldorf-osaka", kind: "stay", group: "stay-Osaka", city: "Osaka", title: "Waldorf Astoria Osaka", supplier: "Hilton", img: "assets/japan-places/waldorf-astoria-osaka.jpg", price: 820,
    reason: "Art deco glamour on the top floors of Grand Green Osaka, by Umeda station", tag: "Preferred partner" },
  { id: "s-conrad-osaka", kind: "stay", group: "stay-Osaka", city: "Osaka", title: "Conrad Osaka", supplier: "Hilton", img: "assets/japan-places/conrad-osaka.jpg", price: 690,
    reason: "Floor-to-ceiling views from the 40th floor, above the Nakanoshima river", tag: "Advisor pick" },
  { id: "x-dotonbori", kind: "tour", group: "x", city: "Osaka", interests: ["Food", "Culture"], title: "Dotonbori street food at night, with a local", supplier: "Context Travel", img: "assets/japan-places/osaka-dotonbori.jpg", price: 220, duration: "Evening · 3 hrs",
    reason: "Takoyaki, okonomiyaki and kushikatsu under the neon signs" },
  { id: "x-osaka-castle", kind: "tour", group: "x", city: "Osaka", interests: ["Culture", "Food"], title: "Osaka Castle & Kuromon market, private guide", supplier: "TA Experiences", img: "assets/japan-places/osaka-castle.jpg", price: 360, duration: "Morning · 4 hrs",
    reason: "The castle grounds before the crowds, then tastings through the market" },
  { id: "x-kobe-beef", kind: "experience", group: "x", city: "Osaka", interests: ["Food"], title: "Kobe beef at a teppanyaki counter", supplier: "TA Experiences", img: "assets/japan-places/kobe-beef.jpg", price: 420, duration: "Evening · 2 hrs",
    reason: "Certified Kobe beef, cooked in front of you in a private room", occasionReason: "A celebratory dinner for your {occasion}" },
  { id: "x-usj", kind: "experience", group: "x", city: "Osaka", interests: [], title: "Universal Studios Japan, with express passes", supplier: "TA Experiences", img: "assets/japan-places/universal-studios-japan.jpg", price: 390, duration: "Full day",
    reason: "Express passes for Super Nintendo World and Harry Potter, so you skip the longest queues" },
  { id: "s-iwaso", kind: "stay", group: "stay-Hiroshima", city: "Hiroshima", title: "Iwaso Ryokan, Miyajima", supplier: "Iwaso", img: "assets/japan-places/miyajima-street.jpg", price: 780,
    reason: "A 170-year-old ryokan in Momijidani valley, a short walk from the floating torii", tag: "TA Signature" },
  { id: "s-sheraton-hiroshima", kind: "stay", group: "stay-Hiroshima", city: "Hiroshima", title: "Sheraton Grand Hiroshima", supplier: "Marriott", img: "assets/japan-places/hiroshima-city.jpg", price: 380,
    reason: "Beside the bullet train station, for easy day trips to Miyajima" },
  { id: "x-peace-park", kind: "tour", group: "x", city: "Hiroshima", interests: ["Culture"], title: "Peace Memorial Park with a historian", supplier: "Context Travel", img: "assets/japan-places/hiroshima-peace-memorial.jpg", price: 290, duration: "Morning · 3 hrs",
    reason: "A thoughtful, private walk through the park and museum" },
  { id: "x-miyajima-boat", kind: "tour", group: "x", city: "Hiroshima", interests: ["Culture", "Nature"], title: "Miyajima and the floating torii, by private boat", supplier: "TA Experiences", img: "assets/japan-places/miyajima-torii.jpg", price: 480, duration: "Afternoon · 4 hrs",
    reason: "Sail up to the torii at high tide, then walk among the island's deer" },
  { id: "x-okonomiyaki", kind: "experience", group: "x", city: "Hiroshima", interests: ["Food"], title: "Hiroshima okonomiyaki class", supplier: "TA Experiences", img: "assets/japan-places/hiroshima-okonomiyaki.jpg", price: 180, duration: "Evening · 2 hrs",
    reason: "Layer and flip Hiroshima's famous savoury pancake with a local chef" },
  { id: "s-park-hyatt-niseko", kind: "stay", group: "stay-Hokkaido", city: "Hokkaido", title: "Park Hyatt Niseko Hanazono", supplier: "Hyatt", img: "assets/japan-places/niseko-mountains.jpg", price: 980,
    reason: "Ski-in, ski-out in winter, with Mt Yotei views from every room", tag: "Preferred partner" },
  { id: "s-zaborin", kind: "stay", group: "stay-Hokkaido", city: "Hokkaido", title: "Zaborin, Niseko", supplier: "Zaborin", img: "assets/unsplash/package-snow.jpg", price: 1450,
    reason: "Fifteen villas in a birch forest, each with its own indoor and outdoor onsen", tag: "Advisor pick" },
  { id: "x-ski-guide", kind: "tour", group: "x", city: "Hokkaido", interests: ["Nature"], title: "Private powder ski guide in Niseko", supplier: "TA Experiences", img: "assets/articles/snow-monsters.jpg", price: 650, duration: "Full day", months: WINTER,
    reason: "Find the deepest powder in Niseko's trees, with lift passes included" },
  { id: "x-ski-school", kind: "experience", group: "x", city: "Hokkaido", interests: ["Nature"], title: "Family ski lessons, private instructor", supplier: "TA Experiences", img: "assets/japan-places/hokkaido-aerial-winter.jpg", price: 520, duration: "Morning · 3 hrs", months: WINTER,
    reason: "An English-speaking instructor who's brilliant with children and first-timers" },
  { id: "x-swans", kind: "tour", group: "x", city: "Hokkaido", interests: ["Nature", "Onsen"], title: "Whooper swans and hot springs at Lake Kussharo", supplier: "TA Experiences", img: "assets/japan-places/hokkaido-swans.jpg", price: 560, duration: "Full day", months: WINTER,
    reason: "Swans gather on the lake's warm springs, with an onsen lunch nearby" },
  { id: "x-furano", kind: "tour", group: "x", city: "Hokkaido", interests: ["Nature", "Food"], title: "Furano lavender fields and a farm lunch", supplier: "TA Experiences", img: "assets/japan-places/furano-lavender.jpg", price: 420, duration: "Full day", months: SUMMER,
    reason: "The lavender peaks in July, with lunch from the farm's own kitchen" },
  { id: "x-biei", kind: "tour", group: "x", city: "Hokkaido", interests: ["Nature"], title: "Biei and Furano flower hills, by private car", supplier: "TA Experiences", img: "assets/japan-places/furano-lavender-hill.jpg", price: 380, duration: "Full day", months: SUMMER,
    reason: "Patchwork hills of flowers, and the Blue Pond in Biei" },
  { id: "x-otaru", kind: "tour", group: "x", city: "Hokkaido", interests: ["Food", "Culture"], title: "Otaru canal and Hokkaido seafood, with a guide", supplier: "Context Travel", img: "assets/japan-places/hokkaido-otaru-canal.jpg", price: 340, duration: "Full day",
    reason: "Crab, uni and scallops in a canal-side town, with a stop at a whisky distillery" },
  { id: "s-halekulani-okinawa", kind: "stay", group: "stay-Okinawa", city: "Okinawa", title: "Halekulani Okinawa", supplier: "Halekulani", img: "assets/japan-places/okinawa-beach.jpg", price: 1050,
    reason: "Every room faces the sea, on the quietest stretch of the Onna coast", tag: "Preferred partner" },
  { id: "s-hoshinoya-okinawa", kind: "stay", group: "stay-Okinawa", city: "Okinawa", title: "Hoshinoya Okinawa", supplier: "Hoshino Resorts", img: "assets/japan-places/okinawa-kerama-coast.jpg", price: 1180,
    reason: "A walled, Ryukyu-style village on the water, with its own beach", tag: "Advisor pick" },
  { id: "x-kerama", kind: "tour", group: "x", city: "Okinawa", interests: ["Nature"], title: "Kerama Islands snorkelling, by private boat", supplier: "TA Experiences", img: "assets/articles/kerama-islands.jpg", price: 520, duration: "Full day",
    reason: "Turtles and coral in some of Japan's clearest water" },
  { id: "x-churaumi", kind: "experience", group: "x", city: "Okinawa", interests: ["Nature"], title: "Churaumi Aquarium, before it opens", supplier: "TA Experiences", img: "assets/japan-places/okinawa-churaumi-aquarium.jpg", price: 260, duration: "Morning · 3 hrs",
    reason: "See the whale sharks in the Kuroshio Sea tank before the crowds arrive" },
  { id: "x-shuri", kind: "tour", group: "x", city: "Okinawa", interests: ["Culture"], title: "Shuri Castle and Ryukyu culture, with a historian", supplier: "Context Travel", img: "assets/japan-places/okinawa-shuri-castle.jpg", price: 300, duration: "Morning · 3 hrs",
    reason: "The story of the Ryukyu Kingdom, and lunch in a traditional house" },

  // Version 4: more to do in Hakone, Osaka, Hiroshima, Okinawa and Hokkaido (spring and autumn), and more hotels.
  { id: "s-kowakien", kind: "stay", group: "stay-Hakone", city: "Hakone", title: "Hakone Kowakien Ten-yu", supplier: "Kowakien", img: "assets/japan-places/hakone-ryokan-exterior.jpg", price: 820,
    reason: "Every suite has its own open-air onsen, above the Hayakawa valley" },
  { id: "x-hakone-shrine", kind: "tour", group: "x", city: "Hakone", interests: ["Culture", "Nature"], title: "Hakone Shrine and the old cedar avenue", supplier: "TA Experiences", img: "assets/japan-places/hakone-shrine.jpg", price: 240, duration: "Morning · 3 hrs",
    reason: "The torii on Lake Ashi, then a walk along the 400-year-old cedar road" },
  { id: "x-hakone-tozan", kind: "tour", group: "x", city: "Hakone", interests: ["Culture", "Nature"], title: "Hakone Tozan railway and Miyanoshita village", supplier: "TA Experiences", img: "assets/japan-places/hakone-tozan-railway.jpg", price: 180, duration: "Half day",
    reason: "Zig-zag up the mountain by tram, then tea at the historic Fujiya Hotel" },
  { id: "x-glass-forest", kind: "experience", group: "x", city: "Hakone", interests: ["Art", "Design"], title: "Hakone Glass Forest museum, with a guide", supplier: "TA Experiences", img: "assets/japan-places/hakone-glass-forest.jpg", price: 220, duration: "Afternoon · 2 hrs",
    reason: "Venetian glass in gardens that sparkle in the afternoon light" },
  { id: "x-hakone-kaiseki", kind: "experience", group: "x", city: "Hakone", interests: ["Food"], title: "Private kaiseki dinner in your ryokan suite", supplier: "TA Experiences", img: "assets/japan-places/kaiseki-ryokan.jpg", price: 380, duration: "Evening · 3 hrs",
    reason: "Twelve seasonal courses, served in your room by your own attendant", occasionReason: "A quiet celebration for your {occasion}, in your own suite" },
  { id: "s-st-regis-osaka", kind: "stay", group: "stay-Osaka", city: "Osaka", title: "The St. Regis Osaka", supplier: "Marriott", img: "assets/japan-places/osaka-nakanoshima.jpg", price: 760,
    reason: "Butler service on Midosuji, Osaka's grandest boulevard" },
  { id: "x-umeda", kind: "experience", group: "x", city: "Osaka", interests: ["Design"], title: "Umeda Sky Building at sunset", supplier: "TA Experiences", img: "assets/japan-places/osaka-umeda-sky.jpg", price: 120, duration: "Evening · 2 hrs",
    reason: "The open-air observatory 170 metres up, as the city lights come on" },
  { id: "x-kaiyukan", kind: "experience", group: "x", city: "Osaka", interests: ["Nature"], title: "Osaka Aquarium Kaiyukan, with a guide", supplier: "TA Experiences", img: "assets/japan-places/osaka-kaiyukan.jpg", price: 190, duration: "Morning · 3 hrs",
    reason: "Whale sharks and the Pacific Ring of Fire, one tank at a time" },
  { id: "x-himeji", kind: "tour", group: "x", city: "Osaka", interests: ["Culture"], title: "Himeji Castle day trip, private guide", supplier: "Luxury Gold", img: "assets/japan-places/himeji-castle.jpg", price: 520, duration: "Full day · bullet train",
    reason: "Japan's finest original castle, and the Koko-en gardens next door" },
  { id: "x-shinsekai", kind: "tour", group: "x", city: "Osaka", interests: ["Food", "Culture"], title: "Shinsekai and kushikatsu, with a local", supplier: "Context Travel", img: "assets/japan-places/osaka-shinsekai.jpg", price: 190, duration: "Evening · 3 hrs",
    reason: "Retro Osaka under Tsutenkaku tower, and the city's favourite fried skewers" },
  { id: "x-arima", kind: "tour", group: "x", city: "Osaka", interests: ["Onsen", "Nature"], title: "Arima Onsen day trip, private car", supplier: "TA Experiences", img: "assets/japan-places/arima-onsen.jpg", price: 460, duration: "Full day",
    reason: "One of Japan's oldest hot spring towns, with a private bath booked for you" },
  { id: "x-okunoshima", kind: "tour", group: "x", city: "Hiroshima", interests: ["Nature"], title: "Okunoshima, the rabbit island", supplier: "TA Experiences", img: "assets/japan-places/okunoshima-rabbit.jpg", price: 360, duration: "Full day · ferry",
    reason: "Hundreds of friendly wild rabbits, and quiet coastal walks" },
  { id: "x-shukkeien", kind: "tour", group: "x", city: "Hiroshima", interests: ["Culture", "Nature"], title: "Shukkeien garden and Hiroshima Castle", supplier: "Context Travel", img: "assets/japan-places/hiroshima-shukkeien.jpg", price: 220, duration: "Morning · 3 hrs",
    reason: "A 400-year-old garden in miniature, and the rebuilt castle keep" },
  { id: "x-misen", kind: "tour", group: "x", city: "Hiroshima", interests: ["Nature"], title: "Mount Misen by ropeway, with sea views", supplier: "TA Experiences", img: "assets/japan-places/miyajima-mount-misen.jpg", price: 260, duration: "Morning · 4 hrs",
    reason: "Ride up over the forest, then walk to the summit above the Inland Sea" },
  { id: "x-saijo", kind: "tour", group: "x", city: "Hiroshima", interests: ["Food"], title: "Saijo sake breweries, with a brewer", supplier: "TA Experiences", img: "assets/japan-places/saijo-sake-street.jpg", price: 280, duration: "Afternoon · 3 hrs",
    reason: "Seven breweries on one street, in one of Japan's great sake towns" },
  { id: "s-ritz-okinawa", kind: "stay", group: "stay-Okinawa", city: "Okinawa", title: "The Ritz-Carlton, Okinawa", supplier: "Marriott", img: "assets/japan-places/okinawa-coast.jpg", price: 890,
    reason: "A spa, golf and quiet gardens above Nago Bay" },
  { id: "x-manzamo", kind: "tour", group: "x", city: "Okinawa", interests: ["Nature"], title: "Cape Manzamo and the west coast, by private car", supplier: "TA Experiences", img: "assets/japan-places/okinawa-cape-manzamo.jpg", price: 280, duration: "Afternoon · 3 hrs",
    reason: "The elephant-trunk cliffs, beach stops and a sunset drive" },
  { id: "x-okinawa-world", kind: "tour", group: "x", city: "Okinawa", interests: ["Culture", "Nature"], title: "Gyokusendo cave and Okinawa World", supplier: "TA Experiences", img: "assets/japan-places/okinawa-gyokusendo-cave.jpg", price: 240, duration: "Half day",
    reason: "A five-kilometre limestone cave, then Ryukyu crafts and an eisa drum show" },
  { id: "x-yanbaru", kind: "tour", group: "x", city: "Okinawa", interests: ["Nature"], title: "Yanbaru forest and coast, with a naturalist", supplier: "TA Experiences", img: "assets/japan-places/okinawa-yanbaru-coast.jpg", price: 340, duration: "Full day",
    reason: "Okinawa's wild north, a World Heritage forest with rare birds" },
  { id: "s-higashiyama-niseko", kind: "stay", group: "stay-Hokkaido", city: "Hokkaido", title: "Higashiyama Niseko Village, a Ritz-Carlton Reserve", supplier: "Marriott", img: "assets/japan-places/hokkaido-niseko-village.jpg", price: 1250,
    reason: "Fifty rooms at the foot of Mt Niseko Annupuri, with ski-in access in winter" },
  { id: "x-hakodate", kind: "tour", group: "x", city: "Hokkaido", interests: ["Food", "Culture"], title: "Hakodate morning market and night view", supplier: "TA Experiences", img: "assets/japan-places/hokkaido-hakodate-night.jpg", price: 480, duration: "Full day · flight",
    reason: "Squid, crab and uni for breakfast, and one of Japan's great night views" },
  { id: "x-goryokaku", kind: "tour", group: "x", city: "Hokkaido", interests: ["Nature", "Culture"], title: "Cherry blossoms at Goryokaku, Hakodate", supplier: "TA Experiences", img: "assets/japan-places/hokkaido-goryokaku.jpg", price: 420, duration: "Full day", months: [3, 4],
    reason: "A star-shaped fort lined with 1,500 cherry trees, which bloom here in late April and May" },
  { id: "x-jozankei", kind: "tour", group: "x", city: "Hokkaido", interests: ["Nature", "Onsen"], title: "Jozankei autumn colours and onsen", supplier: "TA Experiences", img: "assets/japan-places/hokkaido-jozankei-autumn.jpg", price: 380, duration: "Full day", months: [9, 10],
    reason: "A river gorge of red and gold leaves, then a private outdoor bath" },
  { id: "x-shikotsu", kind: "tour", group: "x", city: "Hokkaido", interests: ["Nature"], title: "Lakes Shikotsu and Toya, by private car", supplier: "TA Experiences", img: "assets/japan-places/hokkaido-lake-shikotsu.jpg", price: 420, duration: "Full day",
    reason: "Two crystal-clear caldera lakes, with a lakeside lunch" },
  { id: "x-sapporo-food", kind: "tour", group: "x", city: "Hokkaido", interests: ["Food"], title: "Sapporo food tour: ramen, crab and the market", supplier: "Context Travel", img: "assets/japan-places/hokkaido-sapporo-ramen.jpg", price: 260, duration: "Evening · 3 hrs",
    reason: "Miso ramen in Ramen Alley, crab at Nijo market, and a nightcap" },
];

// Products only returned by a live connector search (not in TA's curated catalog).
export const CONNECTOR_PRODUCTS: Product[] = [
  { id: "c-fs-otemachi", source: "hotels", kind: "stay", group: "stay-Tokyo", city: "Tokyo", title: "Four Seasons Tokyo at Otemachi", supplier: "Four Seasons", img: "assets/japan-places/tokyo-otemachi.jpg", price: 980, reason: "Top-floor rooms with Imperial Palace and Fuji views", tag: "Preferred partner" },
  { id: "c-park-hyatt-tokyo", source: "hotels", kind: "stay", group: "stay-Tokyo", city: "Tokyo", title: "Park Hyatt Tokyo", supplier: "Hyatt", img: "assets/japan-places/tokyo-shinjuku-night.jpg", price: 890, reason: "Newly reopened, with the New York Bar on the 52nd floor" },
  { id: "c-bulgari-tokyo", source: "hotels", kind: "stay", group: "stay-Tokyo", city: "Tokyo", title: "Bulgari Hotel Tokyo", supplier: "Bulgari", img: "assets/japan-places/tokyo-station-marunouchi.jpg", price: 1420, reason: "Italian glamour 45 floors above Tokyo Station", occasionReason: "A glamorous base for your {occasion}" },
  { id: "c-mandarin-tokyo", source: "hotels", kind: "stay", group: "stay-Tokyo", city: "Tokyo", title: "Mandarin Oriental Tokyo", supplier: "Mandarin Oriental", img: "assets/japan-places/tokyo-nihonbashi.jpg", price: 840, reason: "A great spa, and close to Nihonbashi's old food halls" },
  { id: "c-hyatt-hakone", source: "hotels", kind: "stay", group: "stay-Hakone", city: "Hakone", title: "Hyatt Regency Hakone", supplier: "Hyatt", img: "assets/japan-places/hakone-lake-ashi.jpg", price: 620, reason: "Larger rooms and family suites, with an onsen spa" },
  { id: "c-hanaougi", source: "hotels", kind: "stay", group: "stay-Hakone", city: "Hakone", title: "Gora Hanaougi", supplier: "Gora Hanaougi", img: "assets/unsplash/stay-ryokan.jpg", price: 1090, reason: "Only 16 suites, each with a private outdoor bath" },
  { id: "c-fs-kyoto", source: "hotels", kind: "stay", group: "stay-Kyoto", city: "Kyoto", title: "Four Seasons Hotel Kyoto", supplier: "Four Seasons", img: "assets/unsplash/package-garden.jpg", price: 1010, reason: "Set around an 800-year-old pond garden", tag: "Preferred partner" },
  { id: "c-park-hyatt-kyoto", source: "hotels", kind: "stay", group: "stay-Kyoto", city: "Kyoto", title: "Park Hyatt Kyoto", supplier: "Hyatt", img: "assets/unsplash/stay-kyoto.jpg", price: 930, reason: "On the historic Ninenzaka slope, with Yasaka pagoda views" },
  { id: "c-six-senses-kyoto", source: "hotels", kind: "stay", group: "stay-Kyoto", city: "Kyoto", title: "Six Senses Kyoto", supplier: "Six Senses", img: "assets/japan-places/kyoto-sanjusangendo.jpg", price: 880, reason: "A wellness-led stay near Sanjusangen-do temple" },
  { id: "c-tr-golden", source: "tourradar", kind: "tour", group: "x", city: "Tokyo", interests: ["Culture"], title: "Mt Fuji & Lake Kawaguchi private day tour", supplier: "TourRadar · Japan Private Tours", img: "assets/video/japan-fuji-poster.jpg", price: 690, duration: "Full day · private car", reason: "The classic Fuji day, with a driver-guide and no coach crowds" },
  { id: "c-tr-nikko", source: "tourradar", kind: "tour", group: "x", city: "Tokyo", interests: ["Culture", "Nature"], title: "Nikko temples & waterfalls", supplier: "TourRadar · Japan Private Tours", img: "assets/japan-places/nikko-toshogu.jpg", price: 580, duration: "Full day · private car", reason: "Ornate shrines in cedar forest, two hours north of Tokyo" },
  { id: "c-vi-sushi", source: "viator", kind: "experience", group: "x", city: "Tokyo", interests: ["Food"], title: "Sushi-making class with a Ginza chef", supplier: "Viator", img: "assets/shape/sushi.png", price: 210, duration: "Midday · 2.5 hrs", reason: "Hands-on nigiri, then lunch on what you've made" },
  { id: "c-vi-onsen", source: "viator", kind: "experience", group: "x", city: "Hakone", interests: ["Onsen", "Nature"], title: "Private onsen & kaiseki day pass", supplier: "Viator", img: "assets/unsplash/stay-ryokan.jpg", price: 330, duration: "Afternoon · 4 hrs", reason: "A private bath and a seasonal kaiseki lunch at a ryokan" },
  { id: "c-vi-sake-kyoto", source: "viator", kind: "experience", group: "x", city: "Kyoto", interests: ["Food"], title: "Fushimi sake district tasting", supplier: "Viator", img: "assets/japan-places/kyoto-sake-barrels.jpg", price: 180, duration: "Afternoon · 3 hrs", reason: "Visit three breweries in Kyoto's old sake quarter" },
  { id: "c-tr-kyoto-bike", source: "tourradar", kind: "tour", group: "x", city: "Kyoto", interests: ["Nature", "Culture"], title: "Kyoto backstreets by e-bike", supplier: "TourRadar", img: "assets/japan-places/kyoto-ninenzaka.jpg", price: 240, duration: "Morning · 4 hrs", reason: "Quiet lanes, hidden shrines and a riverside coffee stop" },
];

const ALL_PRODUCTS = () => [...PRODUCTS, ...CONNECTOR_PRODUCTS];
export const byId = (id: string) => ALL_PRODUCTS().find((p) => p.id === id)!;
export const sourceOf = (p: Product): SourceId => p.source ?? (p.kind === "flight" ? "gds" : "procat");

export const ADVISOR = {
  first: "Nadine",
  last: "Coleman",
  photo: "assets/advisors/nadine-coleman.jpg",
  focus: "Japan & Asia specialist",
  store: "Kenmore, QLD",
  years: 14,
  rating: "4.9",
};

export const ORIGINS = ["Brisbane", "Sydney", "Melbourne", "Perth", "Adelaide", "Canberra", "Gold Coast", "Cairns", "Darwin", "Hobart"];
/** Trip length the planner supports (nights). Three is the minimum for Tokyo, Hakone and Kyoto. */
export const NIGHTS_MIN = 3;
export const NIGHTS_MAX = 30;
export const MAX_ADULTS = 20;
export const MAX_CHILDREN = 10;
/** Budget per person: the slider runs to $200k, which reads as "$200k+". */
export const BUDGET_MAX = 200000;
/** The slider's starting point, and the least a typed budget is read as. */
export const BUDGET_MIN = 8000;

// Experiences not suited to children, and ones families tend to love. Used to rank experiences for families.
/** Ski experiences: only planned when skiing was asked for. */
const SKI = new Set(["x-ski-guide", "x-ski-school"]);
export const ADULTS_ONLY = new Set(["x-omakase", "x-sake", "x-tokyo-night", "x-kikunoi", "c-vi-sake-kyoto", "x-saijo"]);
export const FAMILY_FAVOURITES = new Set(["x-teamlab", "x-sumo", "x-ropeway", "x-ashi", "x-nara", "x-bamboo", "x-inari", "x-kimono", "x-cooking", "c-vi-sushi", "c-tr-kyoto-bike",
  "x-disneysea", "x-dotonbori", "x-usj", "x-miyajima-boat", "x-okonomiyaki", "x-ski-school", "x-kerama", "x-churaumi",
  "x-hakone-tozan", "x-glass-forest", "x-umeda", "x-kaiyukan", "x-himeji", "x-okunoshima", "x-misen", "x-manzamo", "x-okinawa-world"]);
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export type Pace = "Relaxed" | "Balanced" | "Full";
export type Cabin = "Premium economy" | "Business" | "First";

export type Brief = {
  raw: string;
  destination: string;
  month: string;
  nights: number;
  adults: number;
  children: number;
  occasion: string | null;
  from: string;
  cabin: Cabin;
  pace: Pace;
  interests: Interest[];
  musts: ["must" | "no", string][];
  start: "signature" | "scratch";
  /** Conversational planner answers */
  flexible: boolean;
  childAges: string[];
  surprise: boolean | null;
  ownFlights: boolean;
  stayStyle: string[];
  bath: boolean | null;
  budget: number | null;
  /** Places besides Tokyo, e.g. ["Hakone", "Kyoto"]. Tokyo is always the first stop. */
  places: City[];
  /** Extra nights the customer asked for in a particular place ("two more nights in Kyoto"), on top of the usual split. */
  boost?: Partial<Record<City, number>>;
  /** Skiing was asked for. Ski experiences are only planned when it was. */
  ski?: boolean;
};

export const DEFAULT_BRIEF: Brief = {
  raw: "",
  destination: "Japan",
  month: "April",
  nights: 10,
  adults: 2,
  children: 0,
  occasion: null,
  from: "Brisbane",
  cabin: "Business",
  pace: "Balanced",
  interests: ["Food", "Culture"],
  musts: [["must", "Private guides"], ["no", "Long road transfers"]],
  start: "signature",
  flexible: false,
  childAges: [],
  surprise: null,
  ownFlights: false,
  stayStyle: [],
  bath: null,
  budget: null,
  places: DEFAULT_PLACES,
};

export type Slot = { key: string; productId: string; day: number };
export type Change = { id: number; text: string; reason?: string; by: "you" | "advisor" | "ai" };
export type Trip = { slots: Slot[] };

export type Leg = { city: City; nights: number; first: number };

/** The route: Tokyo first, then the chosen places in a sensible order, with the nights shared out.
    The classic Tokyo → Hakone → Kyoto route keeps its original split (Hakone gets two nights). */
export function legs(nights: number, places: City[] = DEFAULT_PLACES, boost?: Partial<Record<City, number>>): Leg[] {
  // Nights asked for in a particular place are added after the usual split of the rest.
  // A negative number is nights taken off a place ("a day less in Tokyo"). Every stop keeps at least one night.
  const extra = boost ? Object.entries(boost).filter(([c, n]) => (c === "Tokyo" || places.includes(c as City)) && (n ?? 0) !== 0) as [City, number][] : [];
  if (extra.length) {
    const extraTotal = extra.reduce((n, [, x]) => n + x, 0);
    const stopCount = 1 + places.length;
    const base = legs(Math.max(stopCount, nights - extraTotal), places);
    const split = base.map((leg) => ({ city: leg.city, nights: Math.max(1, leg.nights + (extra.find(([c]) => c === leg.city)?.[1] ?? 0)) }));
    // Keep the total right: any difference goes to (or comes from) the stops that weren't asked about, longest first.
    for (let diff = nights - split.reduce((n, x) => n + x.nights, 0), guard = 0; diff !== 0 && guard < 60; guard++) {
      const free = split.filter((x) => !extra.some(([c]) => c === x.city) && (diff > 0 || x.nights > 1)).sort((a, c) => c.nights - a.nights);
      const pick = free[0] ?? split.filter((x) => diff > 0 || x.nights > 1).sort((a, c) => c.nights - a.nights)[0];
      if (!pick) break;
      pick.nights += diff > 0 ? 1 : -1; diff += diff > 0 ? -1 : 1;
    }
    let first = 1;
    return split.map((x) => { const out = { city: x.city, nights: x.nights, first }; first += x.nights; return out; });
  }
  const stops: City[] = ["Tokyo", ...PLACES.map((p) => p.city).filter((c) => places.includes(c))];
  if (stops.join() === "Tokyo,Hakone,Kyoto") {
    const hakone = nights >= 7 ? 2 : 1;
    const kyoto = Math.floor((nights - hakone) / 2);
    const tokyo = nights - hakone - kyoto;
    return [{ city: "Tokyo", nights: tokyo, first: 1 }, { city: "Hakone", nights: hakone, first: 1 + tokyo }, { city: "Kyoto", nights: kyoto, first: 1 + tokyo + hakone }];
  }
  // Fewer nights than stops: drop stops from the end (Tokyo always stays).
  while (stops.length > Math.max(1, nights)) stops.pop();
  const weight = (c: City) => (c === "Tokyo" ? 3 : PLACES.find((p) => p.city === c)!.weight);
  const cap = (c: City) => PLACES.find((p) => p.city === c)?.cap ?? Infinity;
  const alloc = stops.map(() => 1);
  for (let left = nights - stops.length; left > 0; left--) {
    // Give the next night to the stop furthest below its fair share.
    // Capped places stop taking nights once full, so the rest go to the other stops.
    let best = -1, gap = -Infinity;
    const open = stops.map((c, i) => alloc[i] < cap(c));
    const openWeight = stops.reduce((n, c, i) => n + (open[i] ? weight(c) : 0), 0) || 1;
    const capped = stops.reduce((n, c, i) => n + (open[i] ? 0 : alloc[i]), 0);
    stops.forEach((c, i) => { if (!open[i]) return; const g = ((nights - capped) * weight(c)) / openWeight - alloc[i]; if (g > gap) { gap = g; best = i; } });
    alloc[best < 0 ? 0 : best]++;
  }
  let first = 1;
  return stops.map((city, i) => { const leg = { city, nights: alloc[i], first }; first += alloc[i]; return leg; });
}

export function cityForDay(nights: number, day: number, places: City[] = DEFAULT_PLACES, boost?: Partial<Record<City, number>>): City {
  return [...legs(nights, places, boost)].reverse().find((x) => day >= x.first)!.city;
}

/** "Everywhere" or "wherever you'd recommend": a manageable route rather than all seven places.
    How many depends on the trip length (about four nights a stop), and which on interests and the season. */
export function suggestPlaces(brief: Brief): City[] {
  const month = MONTHS.indexOf(brief.month);
  const want = new Set(brief.interests);
  const fits: Record<City, number> = {
    Tokyo: 0,
    Kyoto: 5,
    Hakone: 3 + (want.has("Onsen") || want.has("Nature") ? 2 : 0) + (want.has("Art") ? 1 : 0),
    Osaka: 2 + (want.has("Food") || want.has("Shopping") ? 2 : 0) + (want.has("Design") ? 1 : 0) + (brief.children ? 1 : 0),
    Hiroshima: 2 + (want.has("Culture") ? 2 : 0),
    Hokkaido: (brief.ski && WINTER.includes(month)) ? 6 : SUMMER.includes(month) && want.has("Nature") ? 3 : 0,
    Okinawa: !WINTER.includes(month) && (want.has("Nature") || brief.children) ? 2 : 0,
  };
  const stops = brief.nights < 8 ? 2 : brief.nights < 15 ? 3 : 4;
  const picked = (Object.keys(fits) as City[]).filter((c) => c !== "Tokyo" && fits[c] > 0).sort((a, b) => fits[b] - fits[a]).slice(0, stops);
  return PLACES.map((p) => p.city).filter((c) => picked.includes(c));
}

/** The airport for arriving at or leaving from a place. */
export function airportFor(c: City) {
  return ({ Tokyo: "Tokyo", Hakone: "Tokyo", Kyoto: "Osaka", Osaka: "Osaka", Hiroshima: "Hiroshima", Hokkaido: "Sapporo", Okinawa: "Okinawa" } as Record<City, string>)[c];
}

/** The private transfer to the airport on the last day. */
export function airportTransfer(c: City) {
  return ({ Tokyo: "Haneda Airport · 45 min", Hakone: "Haneda Airport · 1 hr 45 min", Kyoto: "Kansai Airport · 1 hr 30 min", Osaka: "Kansai Airport · 1 hr",
    Hiroshima: "Hiroshima Airport · 50 min", Hokkaido: "New Chitose Airport · 2 hr", Okinawa: "Naha Airport · 1 hr" } as Record<City, string>)[c];
}

/** How you get from one stop to the next. */
export function transferText(from: City, to: City): { mode: "train" | "car" | "flight"; text: string } {
  if (to === "Hokkaido") return { mode: "flight", text: "Flight to Sapporo, then a private car to Niseko · 4 hr" };
  if (from === "Hokkaido") return { mode: "flight", text: `Flight from Sapporo, then a private car to ${to} · 3 hr 30 min` };
  if (to === "Okinawa") return { mode: "flight", text: "Flight to Okinawa, then a private car to your resort · 3 hr 30 min" };
  if (to === "Hakone") return { mode: "train", text: "Bullet train in Green Car to Odawara, then a private car · 1 hr 20 min" };
  if (from === "Hakone" && to === "Kyoto") return { mode: "train", text: "Private car to Odawara, then the bullet train to Kyoto · 2 hr 15 min" };
  if (to === "Kyoto") return { mode: "train", text: "Bullet train in Green Car to Kyoto · 2 hr 15 min" };
  if (from === "Kyoto" && to === "Osaka") return { mode: "car", text: "Private car to Osaka · 1 hr" };
  if (to === "Osaka") return { mode: "train", text: "Bullet train in Green Car to Osaka · 2 hr 30 min" };
  if (to === "Hiroshima") return { mode: "train", text: "Bullet train in Green Car to Hiroshima, then a private car · 1 hr 45 min" };
  return { mode: "train", text: `Bullet train in Green Car to ${to}` };
}

const PACE_COUNT: Record<Pace, Record<City, number>> = {
  Relaxed: { Tokyo: 1, Hakone: 0, Kyoto: 2, Osaka: 1, Hiroshima: 1, Hokkaido: 1, Okinawa: 1 },
  Balanced: { Tokyo: 2, Hakone: 1, Kyoto: 3, Osaka: 2, Hiroshima: 2, Hokkaido: 2, Okinawa: 2 },
  Full: { Tokyo: 4, Hakone: 1, Kyoto: 5, Osaka: 3, Hiroshima: 2, Hokkaido: 3, Okinawa: 3 },
};

let slotSeq = 0;
export const slotKey = () => `k${++slotSeq}`;

/** Experiences for a city, best match to the brief first. */
export function rankExperiences(city: City, brief: Brief) {
  const family = brief.children > 0;
  const month = MONTHS.indexOf(brief.month);
  return PRODUCTS.filter((p) => (p.kind === "tour" || p.kind === "experience") && p.city === city && !(family && ADULTS_ONLY.has(p.id)) && (!p.months || p.months.includes(month)) && (brief.ski || !SKI.has(p.id)))
    .map((p) => ({ p, score: (p.interests ?? []).filter((i) => brief.interests.includes(i)).length * 2 + (p.tag ? 1 : 0) + (brief.occasion && p.occasionReason ? 3 : 0) + (family && FAMILY_FAVOURITES.has(p.id) ? 3 : 0) + (brief.ski && SKI.has(p.id) && (p.id === "x-ski-school" ? family : true) ? 10 : 0) }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}

/** Spread experiences evenly over the full days of a leg (between arrival and moving on),
    so free days fall between plans rather than in one long run. */
function placeExperiences(ids: string[], first: number, nights: number): Slot[] {
  const full = Array.from({ length: Math.max(0, nights - 1) }, (_, i) => first + i + 1);
  const days = full.length ? full : [first];
  const step = ids.length < days.length ? days.length / ids.length : 1;
  return ids.map((productId, i) => ({ key: slotKey(), productId, day: days[Math.floor(i * step + (step > 1 ? step / 2 - 0.5 : 0)) % days.length] }));
}

/** The longest run of free days the planner leaves on its own: two at a Balanced or Full pace, three when Relaxed. */
const QUIET_RUN: Record<Pace, number> = { Relaxed: 3, Balanced: 2, Full: 2 };

/** Breaks up long runs of free days with the next best experience in that place.
    Days with a flight or a move between places don't count as free days. */
export function fillQuietRuns(slots: Slot[], brief: Brief, skip: Set<string> = new Set()) {
  const l = legs(brief.nights, brief.places, brief.boost);
  for (const leg of l) {
    for (let guard = 0; guard < 10; guard++) {
      const full = Array.from({ length: Math.max(0, leg.nights - 1) }, (_, i) => leg.first + i + 1);
      const busy = (d: number) => slots.some((s) => s.day === d && ["tour", "experience"].includes(byId(s.productId).kind));
      let run: number[] = [], worst: number[] = [];
      for (const d of full) { if (busy(d)) run = []; else { run.push(d); if (run.length > worst.length) worst = [...run]; } }
      if (worst.length <= QUIET_RUN[brief.pace]) break;
      const next = rankExperiences(leg.city, brief).find((p) => !skip.has(p.id) && !slots.some((s) => s.productId === p.id));
      if (!next) break;
      slots.push({ key: slotKey(), productId: next.id, day: worst[Math.floor(worst.length / 2)] });
    }
  }
}

/** The hotel for a stop, from the brief: budget, stay style and onsen answers. */
function stayFor(city: City, brief: Brief): string {
  const style = brief.stayStyle;
  const budget = brief.budget ?? 18000;
  const ryokan = style.includes("Ryokans & onsens") || brief.musts.some(([, m]) => /ryokan|traditional/i.test(m));
  switch (city) {
    case "Tokyo": return style.includes("Design-led") ? "s-janu" : budget < 14000 ? "s-peninsula" : "s-aman-tokyo";
    case "Kyoto": return ryokan ? "s-tawaraya" : style.includes("Hidden retreats") || budget > 26000 ? "s-aman-kyoto" : "s-ritz-kyoto";
    case "Hakone": return brief.bath === false || budget < 12000 ? "s-ginyu" : "s-gora";
    case "Osaka": return budget < 14000 ? "s-conrad-osaka" : "s-waldorf-osaka";
    case "Hiroshima": return ryokan || budget >= 14000 ? "s-iwaso" : "s-sheraton-hiroshima";
    case "Hokkaido": return ryokan || style.includes("Hidden retreats") || budget > 26000 ? "s-zaborin" : "s-park-hyatt-niseko";
    case "Okinawa": return style.includes("Hidden retreats") || ryokan ? "s-hoshinoya-okinawa" : "s-halekulani-okinawa";
  }
}

export function buildTrip(brief: Brief): Trip {
  const l = legs(brief.nights, brief.places, brief.boost);
  const flightOut = brief.cabin === "First" ? "f-nh-out" : "f-qf-out";
  const slots: Slot[] = [
    ...(brief.ownFlights ? [] : [{ key: slotKey(), productId: flightOut, day: 1 }]),
    ...l.map((leg) => ({ key: slotKey(), productId: stayFor(leg.city, brief), day: leg.first })),
    ...(brief.ownFlights ? [] : [{ key: slotKey(), productId: "f-qf-back", day: brief.nights + 1 }]),
  ];
  for (const leg of l) {
    // Longer stays in a place get more experiences, shorter ones fewer. PACE_COUNT is for a typical stay
    // there (Tokyo and Kyoto 4 nights, Hakone 2, the others 3), so the classic 10-night trip is unchanged.
    const typical = leg.city === "Tokyo" || leg.city === "Kyoto" ? 4 : leg.city === "Hakone" ? 2 : 3;
    const scale = Math.min(5, Math.max(0.4, leg.nights / typical));
    const count = Math.round(PACE_COUNT[brief.pace][leg.city] * scale);
    const ranked = rankExperiences(leg.city, brief).slice(0, count).map((p) => p.id);
    slots.push(...placeExperiences(ranked, leg.first, leg.nights));
  }
  fillQuietRuns(slots, brief);
  // Must-haves in the participant's own words ("theme parks", "sake", "a sumo morning") add matching experiences.
  const route = l.map((x) => x.city);
  const wants = brief.musts.filter(([k]) => k === "must").map(([, m]) => m.toLowerCase()).join(" | ");
  for (const [re, ids] of REQUESTABLE) {
    if (!re.test(wants)) continue;
    const id = ids.find((x) => { const p = byId(x); return p.city && route.includes(p.city) && !(brief.children && ADULTS_ONLY.has(x)) && (!p.months || p.months.includes(MONTHS.indexOf(brief.month))); });
    if (!id || slots.some((s) => s.productId === id)) continue;
    const leg = l.find((x) => x.city === byId(id).city)!;
    slots.push({ key: slotKey(), productId: id, day: Math.min(leg.first + 1, leg.first + Math.max(0, leg.nights - 1)) || leg.first });
  }
  return { slots };
}

/** Requests the planner can turn into experiences, in order of preference. */
const REQUESTABLE: [RegExp, string[]][] = [
  [/theme park|disney|universal|rides|roller ?coaster/, ["x-usj", "x-disneysea"]], [/\bsake\b|wine|whisky|drinks/, ["x-sake", "c-vi-sake-kyoto", "x-otaru"]],
  [/nightlife|\bbars?\b|night out/, ["x-tokyo-night"]], [/sumo/, ["x-sumo"]], [/tea ceremony|geisha|maiko/, ["x-tea"]], [/sushi/, ["x-omakase", "c-vi-sushi"]],
  [/cooking|cook/, ["x-cooking", "x-okonomiyaki"]], [/kimono/, ["x-kimono"]], [/\bart\b|digital art|teamlab/, ["x-teamlab"]], [/ski|snowboard/, ["x-ski-guide", "x-ski-school"]],
  [/snorkel|diving|reef/, ["x-kerama"]], [/aquarium/, ["x-churaumi", "x-kaiyukan"]], [/castle/, ["x-himeji", "x-osaka-castle", "x-shuri"]], [/rabbit|bunn/, ["x-okunoshima"]], [/ramen/, ["x-sapporo-food", "x-shinsekai"]], [/autumn (leaves|colou?rs)|foliage/, ["x-jozankei"]], [/blossom/, ["x-goryokaku"]], [/street food/, ["x-dotonbori"]], [/kobe beef|wagyu/, ["x-kobe-beef"]], [/deer|nara/, ["x-nara"]],
];

/** Re-plan experiences for a new pace, keeping flights and stays the customer has chosen. */
export function repace(trip: Trip, brief: Brief): Trip {
  const keep = trip.slots.filter((s) => {
    const k = byId(s.productId).kind;
    return k === "flight" || k === "stay";
  });
  const fresh = buildTrip(brief).slots.filter((s) => {
    const k = byId(s.productId).kind;
    return k !== "flight" && k !== "stay";
  });
  return { slots: [...keep, ...fresh] };
}

export function stayNights(slot: Slot, brief: Brief) {
  const l = legs(brief.nights, brief.places, brief.boost);
  const leg = l.find((x) => x.first === slot.day && x.city === byId(slot.productId).city) ?? l.find((x) => x.city === byId(slot.productId).city);
  return leg?.nights ?? 1;
}

export function priceOf(slot: Slot, brief: Brief) {
  const p = byId(slot.productId);
  const cabin = p.kind === "flight" && brief.cabin === "Premium economy" ? 0.45 : 1;
  return Math.round(p.kind === "stay" ? p.price * stayNights(slot, brief) : p.price * cabin);
}

/** A flight's name in the cabin the customer chose: premium economy is priced from the Business fare. */
export function titleFor(p: Product, brief: Brief) {
  if (p.kind === "flight" && brief.cabin === "Premium economy") return p.title.replace(/\b(Business|First)\b/, "Premium Economy");
  return p.title;
}

/** Said on a flight card when it isn't in the cabin the customer asked for. */
export function cabinNote(p: Product, brief: Brief) {
  if (p.kind !== "flight" || brief.ownFlights) return null;
  if (brief.cabin === "First" && !/\bFirst\b/.test(p.title)) return p.group === "flight-back" ? "Business on the way home, as First isn't in this draft. Your advisor can check First." : "Business, as First isn't in this draft. Your advisor can check First.";
  return null;
}

/** How far the estimate is over the budget the customer gave, if it's more than 15% over. */
export function overBudget(trip: Trip, brief: Brief) {
  if (!brief.budget || brief.budget >= BUDGET_MAX || !trip.slots.length) return 0;
  const over = totals(trip, brief).pp - brief.budget;
  return over > brief.budget * 0.15 ? Math.round(over / 100) * 100 : 0;
}

/** Must-haves and deal-breakers typed in the customer's own words that this draft couldn't plan, so they can
    be shown as noted for the advisor rather than silently dropped. Each part of an answer is checked on its own
    ("Naoshima and teamLab" is two requests). The planner's preset options are always understood. */
export function unplannedRequests(trip: Trip, brief: Brief): string[] {
  const out: string[] = [];
  for (const [kind, text] of brief.musts) {
    if (PRESET_REQUESTS.has(text)) continue;
    if (kind === "no") { out.push(`No ${text.replace(/^(no|not|avoid|never|without|don'?t want)\s+/i, "")}`.replace(/^No no /i, "No ")); continue; }
    for (const part of text.split(/,|;|\s+&\s+|\s+and\s+|\s+plus\s+/i).map((x) => x.trim()).filter(Boolean)) {
      const hit = REQUESTABLE.find(([re]) => re.test(part.toLowerCase()));
      if (hit && trip.slots.some((s) => hit[1].includes(s.productId))) continue;
      out.push(part.charAt(0).toUpperCase() + part.slice(1));
    }
  }
  return out;
}
const PRESET_REQUESTS = new Set(["Private guides", "Michelin dining", "Step-free access", "Adults-only stays", "Late check-outs", "Long road transfers", "Early flights", "Big group tours", "Shared transfers", "Ryokan stays"]);

export function totals(trip: Trip, brief: Brief) {
  const pp = trip.slots.reduce((sum, s) => sum + priceOf(s, brief), 0);
  const travellers = brief.adults + brief.children;
  return { pp, total: pp * travellers, points: Math.round((pp * travellers * 2.4) / 100) * 100 };
}

export const money = (n: number) => `$${n.toLocaleString("en-AU")}`;

export function reasonFor(p: Product, brief: Brief) {
  if (brief.occasion && p.occasionReason) return p.occasionReason.replace("{occasion}", brief.occasion.toLowerCase());
  return p.reason;
}

export function dateFor(brief: Brief, day: number) {
  const m = MONTHS.indexOf(brief.month);
  const d = new Date(2027, m < 0 ? 3 : m, 5 + day);
  return d.toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" });
}

export function tripTitle(brief: Brief) {
  const l = legs(brief.nights, brief.places, brief.boost);
  return l.map((x) => x.city).join(", ").replace(/, ([^,]*)$/, " & $1");
}

export function travellersLabel(b: Brief) {
  const a = `${b.adults} adult${b.adults === 1 ? "" : "s"}`;
  return b.children ? `${a}, ${b.children} child${b.children === 1 ? "" : "ren"}` : a;
}

// Search: the home screen content (from the search enhancements prototype)
// Rotating examples inside the search field. Kept short enough to fit the 390px field
// (244px after "Try") without being cut off. The longer PROMPTS are used elsewhere.
export const FIELD_PROMPTS = [
  "Japan for our anniversary",
  "Trip for 2 to Japan in spring",
  "Japan family ski trip for 5",
  "Japan in April for two",
  "10 nights in Japan in April",
  "Japan with two teenagers",
  "Cherry blossoms in Kyoto",
  "Kyoto ryokans in autumn",
  "Tokyo food trip in spring",
  "Japan in spring, we love food",
];

export const PROMPTS = [
  "10 nights in Japan for our anniversary in April",
  "Japan in spring, we love food and design",
  "A slow Japan trip with ryokans and onsens",
  "Family holiday in Japan with two teenagers",
];

export const REC = [
  { context: "Stay 4 nights in Tokyo", title: "Aman Tokyo", price: "$3,480", img: "assets/unsplash/stay-tokyo.jpg" },
  { context: "Stay 2 nights in Hakone", title: "Gora Kadan Ryokan", price: "$2,640", img: "assets/unsplash/stay-ryokan.jpg" },
  { context: "Tour 12 days in Japan", title: "Luxury Gold: Imperial Treasures", price: "$11,295", img: "assets/unsplash/tour-pagoda.jpg" },
];

export const RESULTS = [
  { type: "Stays", context: "Stay 4 nights in Tokyo", title: "Aman Tokyo", img: "assets/unsplash/stay-tokyo.jpg", price: "$3,480" },
  { type: "Stays", context: "Stay 3 nights in Kyoto", title: "The Ritz-Carlton Kyoto", img: "assets/unsplash/stay-kyoto.jpg", price: "$2,960" },
  { type: "Tours", context: "Tour 8 days in Japan", title: "Abercrombie & Kent: Cherry Blossom", img: "assets/unsplash/tour-blossom.jpg", price: "$9,780" },
  { type: "Stays", context: "Stay 2 nights in Hakone", title: "Gora Kadan Ryokan", img: "assets/unsplash/stay-ryokan.jpg", price: "$2,640" },
  { type: "Tours", context: "Tour 12 days in Japan", title: "Luxury Gold: Imperial Treasures", img: "assets/unsplash/tour-pagoda.jpg", price: "$11,295" },
  { type: "Packages", context: "Package 7 nights in Kyoto", title: "Aman Kyoto Garden Retreat", img: "assets/unsplash/package-garden.jpg", price: "$6,120" },
  { type: "Flights", context: "Flight Brisbane to Tokyo, Business", title: "Qantas Business", img: "assets/shape/flight-cabin.png", price: "$4,890" },
];

export const DESTS = [
  { name: "Japan", count: "32 holidays", img: "assets/destination-japan.png", pos: "50% 78%" },
  { name: "Tokyo", count: "14 holidays", img: "assets/unsplash/stay-tokyo.jpg" },
  { name: "Kyoto", count: "11 holidays", img: "assets/unsplash/tour-pagoda.jpg" },
  { name: "Hokkaido", count: "6 holidays", img: "assets/unsplash/package-snow.jpg" },
  { name: "Okinawa", count: "4 holidays", img: "assets/articles/kerama-islands.jpg" },
];

export const ARTICLES = [
  { title: "Luxury Experiences in Tokyo", tag: "Advisor Edit", img: "assets/articles/luxury-tokyo.jpg" },
  { title: "A Japanese Tea Ceremony: Drinking Matcha with a Maiko", tag: "Advisor Edit", img: "assets/articles/tea-ceremony.jpg" },
  { title: "Exploring Japan Via Train", tag: "Travel Inspiration", img: "assets/articles/japan-train.jpg" },
];

/** Short, visible reasons a product suits this traveller. */
export function matchTags(p: Product, b: Brief): string[] {
  const tags: string[] = [];
  const loves = (p.interests ?? []).filter((i) => b.interests.includes(i));
  if (loves.length) tags.push(`You love ${loves.join(" & ").toLowerCase()}`);
  if (b.occasion && p.occasionReason) tags.push(`For your ${b.occasion.toLowerCase()}`);
  if (b.musts.some(([t, m]) => t === "must" && /private/i.test(m)) && /private/i.test(`${p.title} ${p.duration}`)) tags.push("Private, as you asked");
  if (p.kind === "stay" && b.stayStyle.includes("Ryokans & onsens") && /ryokan|onsen|gora|ginyu/i.test(`${p.title} ${p.reason}`)) tags.push("Ryokan style");
  if (b.budget && p.kind === "stay" && p.price * 2 * 10 < b.budget) tags.push("Within your budget");
  if (p.tag) tags.push(p.tag);
  return tags;
}

export function matchScore(p: Product, b: Brief) {
  return matchTags(p, b).length * 2 + (p.tag ? 1 : 0);
}

export const KIND_NAME: Record<Kind, string> = { flight: "Flight", stay: "Hotel", tour: "Tour", experience: "Experience" };

export function searchProducts(q: string, live = false) {
  const t = q.trim().toLowerCase();
  const pool = live ? ALL_PRODUCTS() : PRODUCTS;
  if (!t) return pool;
  const STOP = new Set(["a", "an", "the", "in", "near", "for", "and", "with", "to", "of", "hotel", "hotels", "stay", "stays", "japan"]);
  const words = t.split(/\s+/).filter((w) => !STOP.has(w));
  if (!words.length) return pool;
  return pool.filter((p) => {
    const hay = `${p.title} ${p.supplier} ${p.city ?? ""} ${(p.interests ?? []).join(" ")} ${KIND_NAME[p.kind]} ${p.reason} ${p.duration ?? ""} ${p.tag ?? ""}`.toLowerCase();
    return words.every((w) => hay.includes(w.replace(/s$/, "")));
  });
}
