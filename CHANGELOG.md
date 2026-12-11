# Luxury Trip Planner prototype: change log

## Version 6 (2026-12-08): ready to host on Vercel

Nothing participants see has changed.

- **Images, video and fonts moved into `public/`:** `assets/` is now `public/assets/` and `fonts/` is now `public/fonts/`. That includes the photo credits, now at `public/assets/japan-places/CREDITS.md`. Before, a build left most of them out. File paths in earlier versions of this log are from before the move.
- **Paths in the styles now start with `/`**, e.g. `/fonts/DMSans-Regular.ttf`, so the fonts, the Japan banner image and the icon masks load in a build.
- **`npm run build`** makes the hostable version in `dist/`, and **`npm run preview`** serves it locally. The build's own scripts and styles go in `dist/_app/`, separate from the images.
- **`vercel.json`** tells Vercel how to build it, and sends every path to the app, so `/task-2`, the facilitator link and mistyped links open the right task instead of a 404.
- **Checked on a local build:**
  - all 92 product, place and advisor images load
  - fonts and the banner video load
  - `/`, `/task-2`, `/task-2/`, the facilitator link, an unknown path and `?participant&task=2` all open the right screen
  - all 23 facilitator screens open with no errors

## Version 5 (2026-12-08): safety nets for anything participants type

These changes come from a second walk-through of the updated test plan with three new participant types: a family of five over three generations, two sisters on a beach and shopping trip, and a first-time couple who love art. The aim is that when the prototype misreads something, it fails safely and visibly instead of quietly changing the trip.

### 1. Ask AI only changes the trip when it's sure
- **Mentioning someone no longer changes who's travelling.** Before, "Can we avoid places with lots of stairs for my dad?" or "My mum doesn't eat fish" rebuilt the trip for 2 adults. Who's travelling now only changes when the message says someone is joining ("my sister is coming too"), dropping out ("my mum can't come any more"), or gives a number ("4 adults", "just the two of us", "solo"). The planner's message bar follows the same rule.
- **Big changes are checked first.** Changing who's coming, the number of nights, the month, or adding or removing a place asks "Just to check: shall I change your trip to…?" with **Yes please** and **No, leave it**. Typing yes or no also works. Adding an experience somewhere that isn't on the route (e.g. Universal Studios) asks before adding the place.
- **Anything else is a note, and it says so.** "I've added a note for your advisor: “…”. They'll take it into account when they check your trip. Your trip hasn't changed." It's also in the activity log.
- **Small fixes:** "Skip Osaka" when Osaka isn't on the route says so. "It's just the two of us" for a couple says nothing needs to change. Tokyo can't be removed.

### The advisor isn't named until the participant is matched with her
- Before the match, the AI, buttons and cards say "your advisor", "an advisor" or "a specialist", e.g. "Review with an advisor", "Plan live with an advisor", "Send trip to a specialist". The advisor card in Ask AI reads "A Japan specialist · We'll match you with an advisor who knows Japan".
- Nadine is named from the moment the participant opens live chat ("Plan live with an advisor", "Invite advisor") or "Send to specialist", and everywhere after that.
- Her photo still appears on the advisor buttons before the match.

### 2. Undo
- Every change from Ask AI shows an **Undo** button on its "Trip updated" card, while it's still the latest change.
- The activity log has **Last change: … Undo** at the top. It covers the itinerary's own buttons too: Swap, Remove, Add, the pace toggle, and accepting the advisor's suggestion.
- Undo goes back one change at a time and is noted in the log ("Undid: …").
- Rebuilding the itinerary from the planner's summary strip starts afresh, so earlier changes can't be undone after it.

### 3. Checks on the whole trip
- **Who's travelling:** if any Ask AI request changes it without being asked to, the change is reverted and noted for the advisor instead.
- **Flight cabins:** premium economy flights now say "Qantas Premium Economy" (they said "Qantas Business" at the premium economy price). With First, the flight home says "Business on the way home, as First isn't in this draft. Your advisor can check First."
- **Budget:** when the estimate is more than 15% over the budget given, the draft card and itinerary say "About $X pp over your $Y budget. Ask me to make it cheaper, or your advisor can find other options."
- **Requests the draft couldn't plan:** must-haves and deal-breakers typed in the participant's own words that aren't in the trip are listed as "Noted for your advisor: …" on the draft card and itinerary, e.g. "A day at a spa", "Naoshima art island". Each part of an answer is checked separately, so "a day at a spa and snorkelling" plans the snorkelling and notes the spa. The planner's preset options aren't listed.
- **Free days:** experiences are spread evenly through each stay, and runs of free days are broken up with the next best experience in that place. At most 2 free days in a row at a Balanced or Full pace, and 3 when Relaxed. Days with a flight or a move between places don't count. This changes the classic 10-night trip slightly.

### Budget starts at $8k again
- The budget slider runs from **$8k to $200k+** (it was $0 to $200k+). The "Smart luxury" tier under $8k is gone.
- A typed budget under $8k ("about 5k each") is read as $8,000, and the planner says "Trips in this planner start from about $8,000 per person, so I've started there. Your advisor can find ways to stretch it further."
- The same minimum applies to budgets in searches.

### "Everywhere" plans a manageable route
- In the planner's "Where in Japan?" question, "everywhere", "wherever you'd recommend", "up to you", "you choose" or "not sure" now suggest a route instead of all seven places. It says so: "For 20 nights I'd suggest 5 places, so you're not always packing: Tokyo, Hakone, Kyoto, Osaka and Hiroshima."
- **How many:** Tokyo plus 2 places under 8 nights, 3 places for 8–14 nights, and 4 places for 15 nights or more.
- **Which:** Kyoto always, then by interests and season. Hakone for onsens, nature or art. Osaka for food, shopping, design or children. Hiroshima for culture. Hokkaido in winter only if skiing was asked for, or in summer for nature lovers. Okinawa outside winter, for nature lovers or families.
- **Skiing only when asked for.** Ski experiences (the powder guide and family ski lessons) are only planned when the search, the planner or Ask AI mentions skiing. When it does, they're planned first. Before, an art-loving couple in March got a powder ski guide, and "Skiing in Niseko in February for two" got no skiing.
- **Winter copy:** in January and February, the planner mentions powder in Hokkaido or snow in Hakone, depending on the route. It used to mention Hakone for every trip.

### Ask AI understands more
- **Rain and seasons:** "Is June rainy season?", "Will it rain?", "Is it humid?" and "typhoons" get a real answer about the month asked about. For example, June is rainy season from early June to mid-July, Okinawa's is over by late June, and July to September is typhoon season in Okinawa. If the month asked about isn't the trip's month, it offers to change it.
- **Swapping places:** "Swap Hiroshima for Osaka" or "Osaka instead of Hiroshima" asks, then swaps them, keeping the trip length. If both places are already on the route ("Kyoto rather than Hakone"), it offers to take one out and share its nights.
- **Nights in one place:** "2 more nights in Kyoto", "longer in Tokyo", "a day less in Hakone" ask, then change that place only and say the new split, e.g. "Kyoto now has 6 nights, and your trip is 12 nights: Tokyo 4 · Kyoto 6 · Osaka 2". Every place keeps at least one night.
- **Rest days:** "A rest day in Kyoto" or "can we have a free day?" clears the day with the fewest plans, says which day and what came out, and can be undone. Asking for a rest day somewhere not on the route says so.

### Removed: the old search prototype snapshot
- `search.html` and `desktop.html` are gone. They were the Figma Make file's copy of an older search enhancements prototype, and the trip planner didn't use them. The facilitator view's "Search enhancements prototype →" link to them is gone too.
- The current search prototype is in `docs/features/search-enhancements/prototype/`. The old copies are still in git history (version 1, commit `8c611f27`).

### Not changed in this version
Still to decide: walking and dietary needs aren't asked for in the planner (they're shown as noted for the advisor), and the points figure has no programme name.

## Version 4 (2026-12-07): links, a way back in Task 2, accurate images and more products

### New links
- **Task 1 is the home link.** `/` opens the Japan page, view only.
- **Task 2 is `/task-2`.**
- **The facilitator view is the facilitator link.** It has the screen list and links to both tasks, and isn't linked from anywhere participants can see. It's hidden, not password-protected, so share it only with the team.
- **Any other path opens Task 1**, so an edited or guessed link lands at the start of the test. Old `?participant&task=2` links still open Task 2.
- **Trailing slashes** (`/task-2/`) are tidied away so images still load.

### Task 2: a way back to the start
- Under the phone: "Stuck? Go back to the start of Task 2".
- It asks for confirmation ("Anything you've done in this task will be cleared"), then reloads Task 2 from the beginning.

### Images now show the right place and subject
An audit of all 99 images found about a third were wrong. 36 products now have accurate photos, 59 new photos in all, with credits in `assets/japan-places/CREDITS.md`.
- **Wrong country, fixed:**
  - Janu Tokyo and "Tokyo after dark" were Seoul. They're now Azabudai Hills and Golden Gai.
  - Four Seasons Tokyo was Hong Kong. It's now Otemachi.
  - Park Hyatt Tokyo was Singapore. It's now Shinjuku at night.
  - Mandarin Oriental Tokyo was Taipei. It's now Nihonbashi.
- **Wrong subject, fixed:**
  - Tsukiji market, Fushimi Inari (torii tunnel), Nikko Toshogu, sumo (Ryogoku), kimono in Asakusa
  - Kikunoi kaiseki, sake tastings (sake barrels), Otaru canal, Nishiki market, Pola Museum, Ninenzaka for the Kyoto e-bike tour
  - The Arashiyama bamboo grove, Owakudani's steam vents, Lake Ashi
  - Hakone Ginyu and Hyatt Regency Hakone, Hoshinoya Kyoto (Hozu river), Six Senses Kyoto (Sanjusangendo)
  - The Peninsula (Imperial Palace), Bulgari (Tokyo Station), Sheraton Hiroshima (Hiroshima city)
  - The Nara deer, Gion Shirakawa, teamLab Planets, Omotesando Hills
- **Flights:** each airline's own aircraft (Qantas 787, JAL 787, ANA 777) instead of one Business seat photo for all.
- **Still generic but believable:** some hotels use a room or location photo rather than the hotel itself (the ryokan rooms, the Kyoto hotel rooms, the Okinawa and Hokkaido hotels). Named hotels rarely have free photos; swap in TA's own images when available.

### More products, and nights capped per place
A product audit (simulating hundreds of trips across every place, length, pace, family and season) found long or out-of-season stays were mostly empty.
- **21 new experiences:**
  - Hakone: Hakone Shrine, the Tozan railway, the Glass Forest, an in-suite kaiseki dinner
  - Osaka: Umeda Sky Building, Kaiyukan aquarium, a Himeji Castle day trip, Shinsekai kushikatsu, Arima Onsen
  - Hiroshima: Okunoshima rabbit island, Shukkeien garden, Mount Misen, Saijo sake breweries (adults only)
  - Okinawa: Cape Manzamo, Gyokusendo cave, Yanbaru forest
  - Hokkaido: the Hakodate market and night view, Goryokaku cherry blossoms (April–May), Jozankei autumn colours (October–November), Lakes Shikotsu and Toya, a Sapporo food tour
- **4 new hotels:** Hakone Kowakien Ten-yu, The St. Regis Osaka, The Ritz-Carlton Okinawa, Higashiyama Niseko Village (a Ritz-Carlton Reserve).
- **Experiences now total:** Hakone 7, Osaka 9, Hiroshima 7, Okinawa 6, Hokkaido 11 (5 in April and October, up from 1).
- **Nights per place are capped:** Hakone 3, Hiroshima 4, Osaka 5, Okinawa 7, Hokkaido 8. Extra nights go to the other stops; Tokyo and Kyoto have no cap.
- **Experiences scale with each stop's nights**, not the whole trip, so long stays get more. The classic 10-night trip is unchanged.
- **One-night warnings:** "Where in Japan?" warns when places would only get one night, e.g. "Hakone, Osaka and Okinawa would only get one night. I'd suggest at least two nights per place…". Ask AI says the same when adding a place leaves a stop with one night.
- **Result:** at 7–14 nights, the sparsest trip now has something planned on 56–100% of days (was 17–60%), with free time left at Balanced pace. The remaining thin case is very long two-place trips for families, e.g. 26 nights in Tokyo with children, because Tokyo has 6 family-suitable experiences.
- **Ask AI and the planner** recognise the new experiences by name (Himeji, rabbit island, Arima, ramen, Hakodate, Jozankei…), and must-haves like "castle", "rabbits", "ramen" or "autumn leaves" add them.

## Version 3 (2026-12-07): fixes from testing against the test plan

These changes come from walking through the test plan ("TA Shape Trip Planner User Testing"). The test will be **unmoderated**.

### More of Japan: Osaka, Hiroshima & Miyajima, Hokkaido and Okinawa
- **New question, "Where in Japan?"** It comes after "When", with photo tiles. Every trip starts in Tokyo; Hakone and Kyoto are pre-selected, and Hokkaido, Osaka, Hiroshima & Miyajima and Okinawa are optional. A caption shows how the nights split as places are picked.
- **Searches pick up places**, shown as a "Places" fact, and the question isn't asked again.
  - Naming Osaka/Kobe, Hiroshima/Miyajima, Hokkaido/Niseko/Sapporo/Furano or Okinawa/Kerama adds them.
  - "Ski", "skiing" or "snowboarding" plans Tokyo and Hokkaido, in January if no month is given.
  - Naming only places beyond the classic route (e.g. "Hiroshima and Osaka") plans just those, after Tokyo.
- **The route** follows a sensible order: Tokyo, Hokkaido, Hakone, Kyoto, Osaka, Hiroshima, Okinawa. Nights are shared by each place's weight. The classic Tokyo, Hakone and Kyoto route keeps its original split.
- **Travel between places** is shown for any route: bullet trains, private cars, and flights to Sapporo and Okinawa (with a new plane icon). The last day's airport and the flight home depend on the last place.
- **New hotels (8):**
  - Osaka: Waldorf Astoria Osaka, Conrad Osaka
  - Hiroshima & Miyajima: Iwaso Ryokan, Sheraton Grand Hiroshima
  - Hokkaido: Park Hyatt Niseko Hanazono, Zaborin
  - Okinawa: Halekulani Okinawa, Hoshinoya Okinawa

  Hotels are chosen from the budget, stay style and ryokan answers.
- **New experiences (17):**
  - Osaka: Dotonbori street food, Osaka Castle & Kuromon market, Kobe beef, Universal Studios Japan
  - Hiroshima: Peace Memorial Park, Miyajima by private boat, an okonomiyaki class
  - Hokkaido in winter: a ski guide, family ski lessons, the Lake Kussharo swans
  - Hokkaido in summer: Furano lavender, the Biei flower hills
  - Hokkaido year round: Otaru and seafood
  - Okinawa: Kerama snorkelling, Churaumi Aquarium, Shuri Castle
  - Tokyo: **Tokyo DisneySea** for families
- **Seasonal experiences** are only suggested in season, and the browse sheet only shows places on the trip's route.
- **Ask AI can change the route:**
  - "Add a few days in Osaka" and "can we go skiing?" add a place. If it's not ski season, it says skiing runs December to March.
  - "Skip Hakone" removes a place.
  - Asking for Universal Studios adds Osaka if needed.
  - "Disneyland" adds Tokyo DisneySea.
  - Places the prototype still can't plan (Kanazawa, Takayama, Nagasaki, Fukuoka…) are noted for Nadine.
- **Elsewhere:**
  - The search results summary describes the actual route.
  - Nadine's live-chat suggestion and greeting follow the route, rather than assuming Kyoto and rail.
  - "For an honeymoon" now reads "For a honeymoon".
- **Images:** in `assets/japan-places/`, with sources in `assets/japan-places/CREDITS.md`. They come from Wikimedia Commons (CC BY / CC BY-SA / public domain, with credits) and TA's own site. Unsplash now blocks automated downloads, so it couldn't be used.

### Task 1 is view only
- The Japan page only scrolls. Nothing on it responds to taps: header, banner search box, ↓ arrow, FAB, footer and page content.
- The "Task complete" message is gone, and so are the tap areas over the product tiles.

### Changing the brief after the draft rebuilds the itinerary
- Changing an answer in the planner's summary strip after the draft (e.g. 10 → 13 nights) leads back to the review step. The button now says **"Update my itinerary"**.
- It rebuilds the trip and keeps the participant's own choices: hotels and flights they swapped, and experiences they added or removed.
- Before, the planner stalled and the itinerary kept the old plan under the new dates, with empty days and no flight home.
- Earlier draft cards in the chat now say "This draft has been replaced by the updated one below", instead of keeping their buttons.

### Typing in the planner works
- **Text typed in the planner's message bar is read as an answer to the question on screen.** For example:
  - "Me, my wife and two kids" for who's coming
  - "Kyoto and Osaka" for places
  - "8 and 12" for the children's ages
  - "business from Sydney" for flights
  - "ryokans and design hotels" for stays
  - "food, temples and hiking" for interests
  - "relaxed" for pace
  - "around 20k each" for budget
  - "yes" to confirm, or "build it" to build

  For must-haves and deal-breakers, anything typed is kept in the participant's own words (e.g. "✕ no early flights").
- **Several facts at once** still work (e.g. "July, 2 weeks, flying from Sydney"), and the planner skips what's already answered.
- **Text it doesn't understand** gets: "I didn't quite catch that. You can tap an option below, or type something like …". The question is asked again with its options underneath, and the text is noted for Nadine in the activity log. Before, it said "Thanks. I've noted that for your advisor. Let's keep going." and then nothing happened.

### Answers that aren't one of the options
- **More ways of saying things are understood:**
  - Dates: Christmas or New Year → December, Easter → April, Golden Week → May. This works in searches too.
  - Places: "somewhere warm" or "beach" → Okinawa, "snow" or "ski" → Hokkaido, "temples" → Kyoto, "onsens" → Hakone, "street food" or "theme parks" → Osaka.
  - Pace: "a mix" → Balanced, "not too busy" → Relaxed.
  - Budget: "whatever it costs" → $200k+, "as cheap as possible" → about $8k, "moderate" → about $18k.
  - Stays: "boutique" → Design-led, "not sure" → Surprise me.
  - Interests: sake, nightlife, sumo, skiing and more map to the nearest interest.
- **No exact option: it picks the closest and says so.**
  - "Economy" becomes Premium economy, with a note for Nadine.
  - Any departure city is accepted (e.g. "from Auckland"), and Nadine will find the connection.
  - "My family" assumes 2 adults and 2 children, and says how to change it.
- **Requests in the participant's own words shape the trip.** Interests or must-haves like "theme parks", "sushi", "sake", "a sumo morning" or "snorkelling" add a matching experience where the route allows, e.g. "theme parks" → Universal Studios Japan in Osaka, or Tokyo DisneySea.
- **Replies only claim what was said.** "About 10 days" → "Got it, 9 nights. Which month would you like to go?", instead of assuming April. Words like "snow" or "spring" no longer silently change the month outside the dates question.
- **It never loops.** If an answer still isn't understood the second time, it's kept as a note for Nadine, the current option is used, and the conversation moves on ("You can change it any time from the bar at the top").
- **In searches**, naming Tokyo with another place (e.g. "Tokyo and Osaka") plans just those places.

### Wider limits
- **Trip length:** 3–30 nights (was 7–14). Searches like "4 nights" or "3 weeks" are no longer silently changed.
- **Departure cities:** Brisbane, Sydney, Melbourne, Perth, Adelaide, Canberra, Gold Coast, Cairns, Darwin and Hobart (was the first four).
- **Travellers:** up to 20 adults and 10 children (was 6 and 4).
- **Budget:** $0 to $200k+ per person (was $8k–$40k). Two new tiers: "Smart luxury" under $8k, and "Ultra-luxury" from $60k.
- **Experiences:** longer trips get more, shorter trips fewer, scaled from a 10-night trip.

### Who's travelling and budgets in searches
- **Who's travelling:**
  - "Couple" is only shown when the search says so (partner, wife, husband, honeymoon, anniversary…).
  - "With my mum" is now 2 adults (was "Couple").
  - "With friends" shows "Friends", and the planner asks how many.
  - "Solo" now shows. "For 8 of us" is a group of 8.
- **Budget:** a budget in the search ("$15k each", "30k in total for the 4 of us") is picked up, shown as "Budget" and not asked again. Typed budgets in the planner use the same rules.

### Ask AI is more flexible and honest
It changes the trip for:
- **Price:** "cheaper" and "upgrade the hotels" / "more luxury", with the price difference shown.
- **The brief:** "make it 12 nights", "add 2 more days", "go in October instead", "my mum is coming too", "flying from Adelaide". The trip is rebuilt, keeping the participant's choices.
- **Named experiences:** adding or removing them ("add a tea ceremony", "remove the sumo"), or adding more of an interest ("more food").
- **Family friendly:** swaps adults-only experiences for family favourites.
- **Pace and stays:** pace, First Class flights and ryokans, as before.

It also answers common questions about weather, visas, money and tipping, and power plugs. It only says "Done" when something actually changed, e.g. "Your trip's already at a relaxed pace".

Requests it can't do, such as places outside Tokyo, Hakone and Kyoto, Disneyland, or "can the hotel have a gym?", are **noted for Nadine and logged in the activity log**, with an honest reply. That replaces the old generic message.

### Other fixes
- **Planner microphone:** no longer fills in example text. It shows "This isn't part of today's prototype", like the search microphone.
- **Families:** adults-only experiences (omakase, sake tasting, Tokyo after dark, Kikunoi, sake district) aren't suggested when children are travelling. Family favourites rank higher (teamLab, sumo, Nara, the ropeway, Fushimi Inari…).
- **Removing an experience:** now updates the trip immediately, so a following change can't bring it back.
- **Selected tiles in the planner** (places, stay styles, interests) now show a white tick in their purple circle. The tile text style was squeezing the tick to nothing.

## Version 2 (2026-12-07): set up for user testing

Version 1 was the Figma Make file copied as it was (commit `8c611f27`). Version 2 prepares it for unmoderated user testing with two tasks.

### Running the test

Start the prototype (`npm install && npx vite` in this folder), then use these links. They also appear at the top of the facilitator screen list.

| Link | Who it's for | What it shows |
|---|---|---|
| `http://localhost:5190/` | Facilitator | The phone, with the screen list on the left for jumping to any screen |
| `?participant&task=1` | Task 1 | The Japan page, view only |
| `?participant&task=2` | Task 2 | The search, already open and empty, fully interactive |

Participant links show only the phone, with no screen list. Reloading a link starts that task again from the beginning.

There's no free roam for participants. A participant link with a missing or unknown task opens Task 1, so an edited link lands at the start of the test. Participants never see the TA homepage: "Back to Travel Associates" after sending the trip returns to the Japan page. The homepage is only in the facilitator view.

`localhost` links only work on the computer running the prototype. It needs to be hosted before unmoderated participants can open it.

### Task 1: the Japan page (view only)

*Superseded in version 3: Task 1 is now scroll-only, with no "Task complete" message.*

Task 1 tests where people go on the Japan page when they want to plan a trip.

- Participants can scroll the whole page.
- Tapping an interactive element shows a green message, "Task complete, please proceed to the next task". The message stays on screen and blocks further taps.
- These elements complete the task:
  - Header: menu, ✨ search icon, Travel Associates logo, wishlist, account
  - Banner: the search box
  - The ✨ trip planner FAB
  - Sticky footer: Call, Enquire about Japan
  - Product tiles in the page content (11): four Business Class flights to Tokyo (from Perth, Brisbane, Melbourne and Adelaide), four holiday range tiles (Sea of Japan & Plum Blossoms cruise, Conrad Osaka, ROKU Kyoto, Japan Featuring Kobe & Okinawa cruise), two hand-picked hotels (Waldorf Astoria Osaka, and the visible edge of ROKU Kyoto) and the Luxury Japan Explorer signature itinerary
- These don't complete the task:
  - The ↓ arrow in the banner. It just scrolls down one screen, so people who use it to scroll don't end the task early.
  - Everything else in the page content (advisors, articles, other destinations, forms)

### Task 2: search open

Task 2 tests the search to trip planner journey.

- It starts with the search field open and ready to type in.
- Closing the search (✕) lands on the Japan page. There, the ✨ FAB goes straight into the trip planner and skips search. The planner's back button then says "Japan" and returns to the Japan page.

### The Japan page (new)

A copy of the mobile Japan destination page, travelassociates.com/destinations/asia-luxury-travel/japan.

- **Built in the prototype:**
  - the TA header
  - a full-screen banner with the Kyoto video from the live page, "JAPAN", a search box and a ↓ arrow
  - the trip planner FAB
  - the sticky "Call 1300 730 536 / Enquire about Japan" footer, over the bottom of the banner, using the live site's phone icon
- **Banner search box:** styled like the search bar on the live desktop homepage. It's frosted (80% white with a 10px backdrop blur), with a faint 4px outline, a dark ✨ search icon and 15px medium text. It's 64px tall and 342px wide. It says "Describe your dream holiday" (was "Where would you like to go?"). That's close to the homepage's "Describe your next dream holiday…".
- **Trip planner FAB:** 56px, icon only, white, with a 1.5px border in the design system's border-subtle colour (#ebebeb) and a soft shadow. It has no motion or gradient fill, so it doesn't stand out more than the other options. It sits bottom right, above the footer.
- **The rest of the page:** a capture of the live page, taken 2026-12-07 at 390px wide, in `assets/japan-page/page-0.jpg` to `page-3.jpg`. Pop-ups, the chat bubble and the feedback tab were hidden for the capture, and nothing on the live site was clicked. Product tiles have invisible tap areas (`PRODUCT_TILES` in `src/screens/JapanPage.tsx`), measured in the same pass as the capture. **If the capture is ever refreshed, re-measure the tiles at the same time.** The live site reorders tiles between visits.
- **The live chat bubble** that floats on the live page isn't included, so the FAB is the only floating button.

### Removed or fixed

- **Toggles removed:** the "Signed in / Signed out" and "Advisors online / Out of hours" toggles. The prototype is always signed in and advisors are always online. The screens that only existed for the other states (sign-up prompt, out-of-hours booking) were removed from the screen list.
- **Engineering notes removed:** the "Show engineering notes" checkbox, and the note on the hotel swap screen.
- **Dead ends fixed:**
  - Elements that looked tappable but did nothing now show "This isn't part of today's prototype." This applies outside Task 1: header icons, recommended holidays, the "Japan" heading, holiday and article tiles, and the search microphone.
  - The ✕ on recent search chips now removes the chip.
  - "Send it to Nadine" is hidden in the live chat until a draft trip exists. If someone asks to send or book too early, Nadine replies that they should build a draft first.
  - The back button on "Send to a specialist" returns to where it was opened from (the planner or the itinerary), instead of an empty itinerary.
- **Japan destinations only:**
  - "Destinations you may like" now shows Japan, Tokyo, Kyoto, Hokkaido and Okinawa (was French Polynesia, New Zealand and Norway).
  - Recent searches are now Japan, Kyoto, Tokyo and Hokkaido.
  - The "No results" suggestions are now Japan, Kyoto and Tokyo.
  - Okinawa and Niseko are now recognised as Japan.

### Search

- **Variant B for the follow-up**, from the search enhancements prototype (was variant A). The search field stays at the top of the results, with a small "Ask a follow-up" chip under it. The follow-up bar and its suggestions open only when the chip is tapped.
- **Rotating examples in the search field:** 10 short prompts that fit without being cut off. They change every 3.5 seconds (was 3.2). The field has 244px after "Try", and each prompt was measured to fit. In order:
  1. Japan for our anniversary
  2. Trip for 2 to Japan in spring
  3. Japan family ski trip for 5
  4. Japan in April for two
  5. 10 nights in Japan in April
  6. Japan with two teenagers
  7. Cherry blossoms in Kyoto
  8. Kyoto ryokans in autumn
  9. Tokyo food trip in spring
  10. Japan in spring, we love food

  The four longer prompts are still used for the "Start from a trip idea" rows and the facilitator's "Try a search" list.
- **The microphone** no longer fills in example text. It shows the "not part of today's prototype" message.
- **"Have a trip in mind?"** fills the field with its example, and the field glows purple for about 1.5 seconds.
- **Japan results:** the cover video is now the Kyoto banner video from the live Japan page (was Mt Fuji). It fades out as you scroll, and is completely gone by about 160px, so the text below is readable. It previously stayed fully visible.
- **Party size:** searches now understand "for 2", "for 5" and so on.
  - "Trip for 2" becomes a couple.
  - "Japan for 5 in autumn" becomes a group of 5 adults.
  - "Family ski trip for 5" becomes 2 adults and 3 children.
  - Children are only assumed when the search mentions a family, kids, children or teens.
  - "For 10 nights" is still read as nights, not people.

### Advisor

- **Name and photo:** Jo Kennedy is now **Nadine Coleman**, with a new photo (Unsplash). Her name changed everywhere it appeared, including chat messages, buttons and the recent searches chip.
- **"Connecting you with a specialist":** the photos either side of Nadine are two similar professional office headshots (Unsplash).

### Assets added

| File | What it is | Source |
|---|---|---|
| `assets/advisors/nadine-coleman.jpg` | Nadine's photo | Unsplash, photo-1573497019940-1c28c88b4f3e |
| `assets/advisors/specialist-2.jpg`, `specialist-3.jpg` | Connecting screen photos | Unsplash, photo-1560250097-0b93528c311a and photo-1573496359142-b8d87734a5a2 |
| `assets/video/japan-kyoto-banner.mp4`, `-poster.jpg` | Japan banner video and still image | The live TA Japan page |
| `assets/japan-page/page-0.jpg` to `page-3.jpg` | Capture of the Japan page below the banner | The live TA Japan page, 2026-12-07 |
| `assets/search-ai-dark.svg` | Dark (#212121) copy of the AI search icon | Made from `search-ai-weak.svg` |

### Code

- **`src/mode.ts` (new):** reads the participant and task settings from the link.
- **`src/screens/JapanPage.tsx` (new):** the Japan page. `src/screens/Home.tsx` is the TA homepage again, unchanged from version 1 apart from header icon behaviour.
- **`src/store.tsx`:** the page behind search (homepage or Japan), Task 1 completion, the planner's entry point (search or FAB), and the "not part of today's prototype" message.
