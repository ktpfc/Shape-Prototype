import { useEffect, useRef, useState, type ReactNode } from "react";
import { CONNECTORS, MONTHS, airportTransfer, sourceOf, transferText, type Kind, type SourceId } from "../data";
import {
  ADVISOR, KIND_NAME, byId, cityForDay, dateFor, legs, matchScore, matchTags, money, overBudget, reasonFor, searchProducts, totals, travellersLabel, tripTitle, unplannedRequests,
  type City, type Pace, type Product, type Slot,
} from "../data";
import { useShape, type Msg } from "../store";
import { Head, InviteButton, Item, Steps, contextFor } from "../components/Shared";
import { Bookmark, BookmarkFilled, Car, Plane, Clock, ChatIcon, Check, Chevron, Close, LinkIcon, Mail, Plus, Send, Share, Spark, Train } from "../components/Icons";

type Tab = "days" | "flight" | "stay" | "exp";
const ORDER: Record<string, number> = { "flight-out": 0, stay: 2, x: 3, "flight-back": 5 };

function Move({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <p className="move">{icon}<span>{children}</span></p>;
}

export function TripScreen() {
  const s = useShape();
  const b = s.brief;
  const [tab, setTab] = useState<Tab>("days");
  const [text, setText] = useState("");
  const l = legs(b.nights, b.places, b.boost);
  const t = totals(s.trip, b);
  const kindOf = (sl: Slot) => byId(sl.productId).kind;
  const sorted = (xs: Slot[]) => [...xs].sort((a, c) => (ORDER[byId(a.productId).group] ?? ORDER[byId(a.productId).kind] ?? 2) - (ORDER[byId(c.productId).group] ?? ORDER[byId(c.productId).kind] ?? 2));
  const count = (k: Tab) => s.trip.slots.filter((sl) => (k === "exp" ? ["tour", "experience"].includes(kindOf(sl)) : kindOf(sl) === k)).length;
  const off = s.hours === "out";

  const day = (d: number) => {
    const slots = sorted(s.trip.slots.filter((sl) => sl.day === d));
    const city = cityForDay(b.nights, d, b.places, b.boost);
    const arrive = l.find((x) => x.first === d && d > 1);
    const last = d === b.nights + 1;
    const flights = slots.filter((sl) => kindOf(sl) === "flight");
    const rest = slots.filter((sl) => kindOf(sl) !== "flight");
    const stay = (c: string) => s.trip.slots.find((sl) => byId(sl.productId).group === `stay-${c}`);
    return (
      <section key={d} className="day">
        <div className="day__head">
          <p className="h5">Day {d}</p>
          <span className="caption">{dateFor(b, d)} · {last ? "Fly home" : arrive ? `${l[l.indexOf(arrive) - 1].city} to ${city}` : city}</span>
        </div>
        {d === 1 && flights.map((sl) => <Item key={sl.key} slot={sl} />)}
        {d === 1 && <Move icon={<Car />}>Private car from the airport to {byId(stay("Tokyo")?.productId ?? "s-aman-tokyo").title} · 45 min</Move>}
        {arrive && (() => { const tr = transferText(l[l.indexOf(arrive) - 1].city, arrive.city); return <Move icon={tr.mode === "flight" ? <Plane /> : tr.mode === "car" ? <Car /> : <Train />}>{tr.text}</Move>; })()}
        {last && <Move icon={<Car />}>Private car to {airportTransfer(l[l.length - 1].city)}</Move>}
        {rest.map((sl) => <Item key={sl.key} slot={sl} />)}
        {last && flights.map((sl) => <Item key={sl.key} slot={sl} />)}
        {!slots.length && <p className="day__free">A free day in {city}. Add something, or leave it open.</p>}
        {!last && <button className="day__add" onClick={() => s.setOverlay({ type: "add", day: d })}><Plus />Add to day {d}</button>}
      </section>
    );
  };

  const listOf = (k: Tab) => sorted(s.trip.slots.filter((sl) => (k === "exp" ? ["tour", "experience"].includes(kindOf(sl)) : kindOf(sl) === k))).sort((a, c) => a.day - c.day);

  return (
    <div className="layer layer-enter">
      <Head title={`Your Japan trip`} sub={s.saved ? `Saved to My Trips${s.shared.length ? ` · shared with ${s.shared.length}` : ""}` : s.signedIn ? "Draft · not saved yet" : "Draft · sign up to save"} onBack={() => s.setScreen("planner")} right={<>
        <button className="touch log-btn" onClick={() => s.setOverlay({ type: "activity" })} aria-label={`Activity log, ${s.changes.length} change${s.changes.length === 1 ? "" : "s"}`}>
          <Clock className="ico" />{s.changes.length > 0 && <span className="log-btn__n">{s.changes.length}</span>}
        </button>
        <InviteButton />
      </>} />
      {s.live === "live" && (
        <button className="live-banner" onClick={() => s.setOverlay({ type: "advisor" })}>
          <img src={ADVISOR.photo} alt="" />
          <span><b>Planning live with {ADVISOR.first}</b><small>{ADVISOR.first} can see your trip and every change</small></span>
          <em>Chat</em>
        </button>
      )}
      <div className="scroll" id="trip-scroll">
        <div className="trip-hero">
          <div className="trip-hero__img">
            <img src="assets/video/japan-fuji-poster.jpg" alt="" />
            <video muted loop playsInline autoPlay poster="assets/video/japan-fuji-poster.jpg" src="assets/video/japan-fuji-15s.mp4" />
          </div>
          <div className="trip-hero__text">
            <div className="trip-hero__tags">
              <span className="pill pill--ai"><Spark className="spark" />Drafted by AI from {b.start === "signature" ? "a TA Signature itinerary" : "TA's range"}</span>
              {b.occasion && <span className="pill">{b.occasion}</span>}
            </div>
            <h1 className="h3">{tripTitle(b)}</h1>
            <p className="caption">{b.nights} nights · {dateFor(b, 1)} – {dateFor(b, b.nights + 1)} 2027 · {travellersLabel(b)}</p>
            <div className="trip-actions">
              <button className={`trip-act${s.saved ? " is-on" : ""}`} onClick={s.saveTrip} aria-pressed={s.saved}>{s.saved ? <BookmarkFilled /> : <Bookmark />}{s.saved ? "Saved" : "Save trip"}</button>
              <button className="trip-act" onClick={s.shareTrip}><Share />Share</button>
            </div>
          </div>
        </div>

        <div className="summary">
          <div><span className="caption">Estimated</span><span><span className="amt">{money(t.pp)}</span> <span className="caption">pp</span></span></div>
          <div><span className="caption">You'd earn about</span><span className="earn"><img src="assets/initial/earn-pts.svg" alt="" />{t.points.toLocaleString("en-AU")} pts</span></div>
        </div>
        <TripChecks />

        {!s.saved && (
          <div className="save-nudge">
            <Bookmark className="ico" />
            <div><p className="label-m">Don't lose this trip</p><p className="caption">{s.signedIn ? "Save it to My Trips, then share it with whoever's coming." : "Create a free account to save it, share it and pick it up on any device."}</p></div>
            <button className="btn" onClick={s.saveTrip}>{s.signedIn ? "Save" : "Sign up"}</button>
          </div>
        )}

        <div className="route" aria-label="Route">
          <div className="route__stop"><span className="route__dot" /><b>{b.from}</b><span>Day 1</span></div>
          {l.map((x) => <div key={x.city} className="route__stop"><span className="route__dot" /><b>{x.city}</b><span>{x.nights} nights</span></div>)}
        </div>

        <div className="trip-tabs" role="tablist">
          {([["days", "Day by day"], ["flight", "Flights"], ["stay", "Stays"], ["exp", "Tours & experiences"]] as [Tab, string][]).map(([k, label]) => (
            <button key={k} className="tab" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{label}{k !== "days" && <sup>{count(k)}</sup>}</button>
          ))}
        </div>

        {tab === "days" && (
          <div className="pace">
            <span className="label-m">Pace</span>
            <div className="seg-sm" role="group" aria-label="Pace">
              {(["Relaxed", "Balanced", "Full"] as Pace[]).map((p) => <button key={p} aria-pressed={b.pace === p} onClick={() => s.setPace(p)}>{p}</button>)}
            </div>
          </div>
        )}

        <div className="days">
          {tab === "days"
            ? Array.from({ length: b.nights + 1 }, (_, i) => day(i + 1))
            : <div className="stack-v gap-12" style={{ paddingTop: 16 }}>{listOf(tab).map((sl) => <Item key={sl.key} slot={sl} showDate />)}</div>}
        </div>


        <section className="final">
          <img src={ADVISOR.photo} alt="" />
          <div>
            <p className="h5">Ready to make it real?</p>
            <p className="caption">{s.advisorKnown ? ADVISOR.first : "A Japan specialist"} checks live availability, finds the best way to book each part and sends you a quote.</p>
            <button className="link" onClick={s.openHandoff}>Send to {s.advisorKnown ? ADVISOR.first : "a specialist"}</button>
          </div>
        </section>
        <div style={{ height: 24 }} />
      </div>

      <div className="trip-foot">
        <form className="followup__bar" onSubmit={(e) => { e.preventDefault(); s.ask(text); setText(""); }}>
          <span className="ai-mark"><Spark /></span>
          <textarea rows={1} value={text} onChange={(e) => setText(e.target.value)} onFocus={() => !text && s.setOverlay({ type: "ask" })} placeholder="Ask AI to change anything" aria-label="Ask AI to change your trip"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} />
          <button type="submit" className="followup__send" aria-label="Send" disabled={!text.trim()}><Send /></button>
        </form>
        <div className="trip-foot__row">
          <button className="btn btn--ghost" onClick={s.inviteAdvisor}>
            <span className="invite__av" style={{ width: 20, height: 20 }}><img src={ADVISOR.photo} alt="" style={{ width: 20, height: 20, borderRadius: "50%", objectFit: "cover" }} /></span>
            {s.live === "live" ? `Chat with ${ADVISOR.first}` : off ? "Book a time" : s.advisorKnown ? `Plan live with ${ADVISOR.first}` : "Plan live with an advisor"}
          </button>
          <button className="btn" onClick={s.openHandoff}>Send to specialist</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Sheets ---------- */

function Sheet({ title, onClose, children, short, back, right }: { title: ReactNode; onClose: () => void; children: ReactNode; short?: boolean; back?: boolean; right?: ReactNode }) {
  return (
    <>
      <div className="scrim scrim--stack" onClick={onClose} />
      <div className={`stack sheet-in${short ? " stack--short" : ""}`} role="dialog" aria-modal="true">
        <div className="stack__top">
          <div className="stack__head">
            <button className="touch" onClick={onClose} aria-label={back ? "Back to trip" : "Close"}>{back ? <Chevron /> : <Close />}</button>
            <p className="stack__title">{title}</p>
            {right ?? <span className="stack__spacer" />}
          </div>
        </div>
        {children}
      </div>
    </>
  );
}

function AltCard({ p, pressed, onClick, current, price }: { p: Product; pressed?: boolean; onClick?: () => void; current?: boolean; price: string }) {
  const s = useShape();
  return (
    <button className="alt" aria-pressed={pressed} onClick={onClick} disabled={current}>
      <div className="item__main">
        <img className="item__thumb" src={p.img} alt="" />
        <div className="item__meta">
          {current ? <span className="alt__current">In your trip</span> : p.tag && <span className="item__tag">{p.tag}</span>}
          <p className="caption">{p.supplier}{p.duration ? ` · ${p.duration}` : ""}</p>
          <p className="h5">{p.title}</p>
          <p className="item__price"><b>{price}</b><span>pp</span></p>
        </div>
      </div>
      <p className="why"><Spark /><span>{reasonFor(p, s.brief)}</span></p>
    </button>
  );
}

const REASONS = ["More traditional", "Better location", "Better value", "More luxurious", "Just prefer it"];
type BrowseType = "do" | "stay" | "flight" | "all";
const TYPES: [BrowseType, string, string][] = [["do", "Tours & experiences", "map"], ["stay", "Hotels", "hotel"], ["flight", "Flights", "flight"], ["all", "Everything", "sun"]];

/** One browser for adding and swapping: recommendations first, then TA's whole range to search, filter and mix. */
export function Browser({ mode }: { mode: { kind: "add"; day: number } | { kind: "swap"; slot: string } }) {
  const s = useShape();
  const b = s.brief;
  const swapSlot = mode.kind === "swap" ? s.trip.slots.find((x) => x.key === mode.slot) : undefined;
  const cur = swapSlot ? byId(swapSlot.productId) : null;
  const dayCity = mode.kind === "add" ? cityForDay(b.nights, mode.day, b.places, b.boost) : cur?.city ?? null;
  const routeCities = legs(b.nights, b.places, b.boost).map((x) => x.city);
  const [q, setQ] = useState("");
  const [type, setType] = useState<BrowseType>(cur ? (cur.kind === "flight" ? "flight" : cur.kind === "stay" ? "stay" : "do") : "do");
  const [city, setCity] = useState<City | "all">(dayCity ?? "all");
  const [pick, setPick] = useState<string | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [added, setAdded] = useState<string[]>([]);
  const [phase, setPhase] = useState<"idle" | "searching" | "done">("idle");
  const [finished, setFinished] = useState<SourceId[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const close = () => s.setOverlay(null);
  const kindsFor = (t: BrowseType): Kind[] => (t === "do" ? ["tour", "experience"] : t === "stay" ? ["stay"] : t === "flight" ? ["flight"] : ["stay", "tour", "experience"]);
  const connectors = CONNECTORS.filter((c) => c.kinds.some((k) => kindsFor(type).includes(k)));

  // A component search fans out to every relevant connector, then results are merged and ranked against the brief.
  useEffect(() => {
    const term = q.trim();
    if (!term) { setPhase("idle"); return; }
    const named = legs(b.nights, b.places, b.boost).map((x) => x.city).find((c) => term.toLowerCase().includes(c.toLowerCase()));
    if (named && named !== city) setCity(named);
    setPhase("searching"); setFinished([]);
    const ts: number[] = [];
    const start = window.setTimeout(() => {
      connectors.forEach((c) => ts.push(window.setTimeout(() => setFinished((x) => [...x, c.id]), c.ms)));
      const total = Math.max(...connectors.map((c) => c.ms)) + 80;
      ts.push(window.setTimeout(() => { setPhase("done"); setElapsed(total); }, total));
    }, 350);
    return () => { clearTimeout(start); ts.forEach(clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, type]);
  const inTrip = (id: string) => s.trip.slots.some((x) => x.productId === id);

  const live = phase !== "idle";
  const results = searchProducts(q, live)
    .filter((p) => (type === "all" ? p.kind !== "flight" || cur?.kind === "flight" : type === "do" ? p.kind === "tour" || p.kind === "experience" : p.kind === type))
    // Only places on this trip's route, and only things offered in the trip's month (e.g. skiing in winter).
    .filter((p) => p.kind === "flight" || (city === "all" ? !p.city || routeCities.includes(p.city) : p.city === city))
    .filter((p) => !p.months || p.months.includes(MONTHS.indexOf(b.month)))
    .filter((p) => !(cur && p.id === cur.id) && !(cur?.kind === "flight" && p.kind === "flight" && p.group !== cur.group))
    .sort((x, y) => matchScore(y, b) - matchScore(x, b));
  const recommended = results.filter((p) => matchTags(p, b).length && !inTrip(p.id)).slice(0, 3);
  const countFrom = (id: SourceId) => results.filter((p) => sourceOf(p) === id).length;
  const rest = results.filter((p) => !recommended.includes(p));

  const dayFor = (p: Product) => {
    if (mode.kind === "add" && (!p.city || p.city === dayCity)) return mode.day;
    const leg = legs(b.nights, b.places, b.boost).find((l) => l.city === p.city) ?? legs(b.nights, b.places, b.boost)[0];
    return Math.min(leg.first + 1, leg.first + leg.nights - 1) || leg.first;
  };
  const addOne = (p: Product) => {
    if (p.kind === "stay" || p.kind === "flight") {
      const slot = s.trip.slots.find((x) => byId(x.productId).group === p.group);
      if (slot) s.swap(slot.key, p.id, "Chosen while browsing");
    } else s.add(p.id, dayFor(p), "you", q ? `Searched for “${q}”` : undefined);
    setAdded((x) => [...x, p.id]);
  };
  const priceText = (p: Product) => (p.kind === "stay" ? `${money(p.price)} pp / night` : `${money(p.price)} pp`);
  const title = mode.kind === "add" ? `Add to day ${mode.day} · ${dayCity}` : cur?.kind === "stay" ? `Swap your ${cur.city} hotel` : cur?.kind === "flight" ? "Swap your flight" : "Swap this experience";

  const card = (p: Product) => {
    const tags = matchTags(p, b);
    const isOpen = open === p.id;
    const has = inTrip(p.id) || added.includes(p.id);
    const action = mode.kind === "swap"
      ? <span className={`br-radio${pick === p.id ? " is-on" : ""}`} aria-hidden="true" />
      : has ? <span className="br-added"><Check />{added.includes(p.id) ? "Added" : "In trip"}</span>
      : <button className="br-add" onClick={(e) => { e.stopPropagation(); addOne(p); }} aria-label={`Add ${p.title}`}>{p.kind === "stay" ? "Use" : <><Plus />Add</>}</button>;
    return (
      <article key={p.id} className={`br-card${pick === p.id ? " is-picked" : ""}`} onClick={mode.kind === "swap" ? () => setPick(p.id) : undefined} role={mode.kind === "swap" ? "button" : undefined} aria-pressed={mode.kind === "swap" ? pick === p.id : undefined}>
        <div className="br-card__main">
          <img src={p.img} alt="" />
          <div className="br-card__meta">
            <p className="caption">{KIND_NAME[p.kind]}{p.city ? ` · ${p.city}` : ""}{p.duration ? ` · ${p.duration}` : ""}</p>
            <p className="h5">{p.title}</p>
            <p className="br-price">{priceText(p)}{live && <span className="br-live"> · live rate</span>}</p>
            <p className={`br-source br-source--${sourceOf(p)}`}>{sourceOf(p) === "procat" ? "TA curated · ProCat" : `via ${CONNECTORS.find((c) => c.id === sourceOf(p))!.name}`}</p>
          </div>
          {action}
        </div>
        {tags.length > 0 && <div className="br-tags">{tags.map((t, i) => <span key={t} className={`pill${i === 0 ? " pill--ai" : ""}`}>{i === 0 && <Spark />}{t}</span>)}</div>}
        <button className="br-why" onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? null : p.id); }} aria-expanded={isOpen}>
          <span>{reasonFor(p, b)}</span><Chevron className={isOpen ? "is-open" : ""} />
        </button>
        {isOpen && (
          <dl className="br-detail fade-up">
            <div><dt>Why it matters</dt><dd>{p.reason}. Our {p.city ?? "Japan"} specialists know it well and can often add extras.</dd></div>
            <div><dt>Booked with</dt><dd>{p.supplier}{p.tag ? ` · ${p.tag}` : ""}</dd></div>
            {p.kind !== "stay" && p.kind !== "flight" && <div><dt>Goes on</dt><dd>Day {dayFor(p)} · {dateFor(b, dayFor(p))}</dd></div>}
            <div><dt>You'd earn</dt><dd>About {Math.round((p.price * (p.kind === "stay" ? 4 : 1) * 2.4) / 100) * 100} pts per person</dd></div>
          </dl>
        )}
      </article>
    );
  };

  return (
    <Sheet title={title} onClose={close}>
      <div className="br-top">
        <form className="search br-search" onSubmit={(e) => e.preventDefault()}>
          <span className="search__icon"><span><img src="assets/search-ai.svg" alt="" /></span></span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={({ do: `Search tours & experiences${city !== "all" ? ` in ${city}` : ""}`, stay: `Search hotels & ryokans${city !== "all" ? ` in ${city}` : ""}`, flight: "Search airlines, cabins or flight times", all: "Search hotels, tours and experiences" } as Record<BrowseType, string>)[type]}
            aria-label={`Search ${type === "do" ? "tours and experiences" : type === "stay" ? "hotels" : type === "flight" ? "flights" : "TA products"}`} />
          {q && <button type="button" className="search__clear" onClick={() => setQ("")} aria-label="Clear search"><img src="assets/initial/close-sm.svg" alt="" /></button>}
        </form>
        <div className="chips br-chips" role="group" aria-label="Product type">
          {TYPES.filter(([k]) => k !== "flight" || mode.kind === "swap").map(([k, label, icon]) => (
            <button key={k} className="chip" aria-pressed={type === k} onClick={() => setType(k)}><span className="chip__icon"><img src={`assets/${icon}.svg`} alt="" /></span>{label}</button>
          ))}
        </div>
        {type !== "flight" && (
          <div className="seg-sm br-cities" role="group" aria-label="Where">
            {([...legs(b.nights, b.places, b.boost).map((x) => x.city), "all"] as (City | "all")[]).map((c) => <button key={c} aria-pressed={city === c} onClick={() => setCity(c)}>{c === "all" ? "All Japan" : c}</button>)}
          </div>
        )}
      </div>
      <div className={`br-status br-status--${phase}`} aria-live="polite">
        {phase === "idle" && <><Spark />Showing TA's curated range. Search to check every connector for live availability.</>}
        {phase === "searching" && <><span className="br-spin" />Searching {connectors.length} connectors for “{q.trim()}”…</>}
        {phase === "done" && (() => { const n = connectors.length; return <><Check />{results.length} result{results.length === 1 ? "" : "s"} · searched {n} connector{n === 1 ? "" : "s"} in {(elapsed / 1000).toFixed(1)}s · Tier 1 & 2 only</>; })()}
      </div>
      <div className="stack__scroll br-list">
        {cur && (
          <div className="br-current">
            <img src={cur.img} alt="" />
            <div><p className="caption">In your trip now</p><p className="label-m">{cur.title}</p></div>
          </div>
        )}
        {phase === "searching" && (
          <div className="br-fanout">
            {connectors.map((c) => (
              <div key={c.id} className={`br-conn${finished.includes(c.id) ? " is-done" : ""}`}>
                {finished.includes(c.id) ? <Check /> : <span className="br-spin" />}
                <span><b>{c.name}</b><small>{c.covers}</small></span>
                <em>{finished.includes(c.id) ? `${countFrom(c.id)} found` : "searching"}</em>
              </div>
            ))}
            {[0, 1].map((k) => <div key={k} className="skel-card"><span className="skel" style={{ width: 72, height: 72 }} /><span className="skel-lines"><span className="skel" style={{ width: "40%", height: 12 }} /><span className="skel" style={{ width: "75%", height: 16 }} /></span></div>)}
          </div>
        )}
        {phase !== "searching" && recommended.length > 0 && (
          <>
            <p className="section-label br-label"><Spark />{q ? "Best matches for your trip" : "Recommended for you"}</p>
            {recommended.map(card)}
          </>
        )}
        {phase !== "searching" && rest.length > 0 && <p className="section-label br-label">{q ? `More results for “${q.trim()}” · ${rest.length}` : `All ${type === "stay" ? "hotels" : type === "flight" ? "flights" : type === "do" ? "tours & experiences" : "products"}${city !== "all" && type !== "flight" ? ` in ${city}` : ""} · ${rest.length}`}</p>}
        {phase !== "searching" && rest.map(card)}
        {phase !== "searching" && !results.length && (
          <div className="br-empty">
            <p className="label-m">Nothing matches “{q}” yet</p>
            <p className="caption">Try another word, widen the area, or ask {s.advisorKnown ? ADVISOR.first : "an advisor"}. Our specialists can book things you won't find online.</p>
            <button className="btn btn--outline" onClick={s.inviteAdvisor}>Ask {s.advisorKnown ? ADVISOR.first : "an advisor"} to find it</button>
          </div>
        )}
      </div>
      <div className="foot">
        {mode.kind === "swap" && pick && (
          <div className="br-reason fade-up">
            <p className="caption">Why {byId(pick).title}? Optional, but it helps your advisor.</p>
            <div className="chips">{REASONS.map((r) => <button key={r} className="chip" aria-pressed={reason === r} onClick={() => setReason(reason === r ? null : r)}>{r}</button>)}</div>
          </div>
        )}
        {mode.kind === "swap" ? (
          <button className="btn btn--block btn--lg" disabled={!pick} onClick={() => { if (pick && swapSlot) { s.swap(swapSlot.key, pick, reason ?? undefined); close(); } }}>
            {pick ? `Swap to ${byId(pick).title}` : "Choose an option"}
          </button>
        ) : (
          <button className="btn btn--block btn--lg" onClick={close}>{added.length ? `Done · ${added.length} added to your trip` : "Done"}</button>
        )}
      </div>
    </Sheet>
  );
}

function useAutoScroll(dep: unknown) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" }); }, [dep]);
  return ref;
}

function Typing({ label }: { label?: string }) {
  return (
    <>
      <div className="msg msg--ai msg--typing" style={label ? { background: "var(--bg-container)" } : undefined}><span /><span /><span /></div>
      {label && <p className="msg msg--system msg__typing-label">{label}</p>}
    </>
  );
}

const ASK_CHIPS = ["Make it more relaxed", "Add a sushi experience", "A ryokan in Kyoto", "Add a day in Nara", "Upgrade to First", "What will it cost?"];

export function AskSheet() {
  const s = useShape();
  const [text, setText] = useState("");
  const log = useAutoScroll(s.askMsgs.length + (s.aiTyping ? 1 : 0));
  const send = (t: string) => { if (t.trim()) { s.ask(t); setText(""); } };
  const off = s.hours === "out";
  return (
    <Sheet title={<><Spark />Ask</>} onClose={() => s.setOverlay(null)}>
      <section className="sheet-chat">
        <div className="chat__log" ref={log} aria-live="polite">
          <p className="msg msg--ai">I can reshape any part of your {tripTitle(s.brief)} trip. Change a stay, the pace, flights or what you do each day. What would you like to change?</p>
          {s.askMsgs.map((msg) => <ChatMsg key={msg.id} msg={msg} />)}
          {s.aiTyping && <Typing />}
        </div>
        <div className="chips" role="group" aria-label="Suggestions">
          {ASK_CHIPS.map((c) => <button key={c} className="chip" onClick={() => send(c)}>{c}</button>)}
          {!off && <button className="chip" onClick={s.inviteAdvisor}>Bring in a specialist</button>}
        </div>
        <form className="followup__bar chat-bar" onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <span className="ai-mark"><Spark /></span>
          <textarea rows={1} autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask to change anything" aria-label="Message"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(text); } }} />
          <button type="submit" className="followup__send" aria-label="Send" disabled={!text.trim()}><Send /></button>
        </form>
        <p className="chat__disclaimer chat__disclaimer--one">AI can make mistakes. Your advisor checks everything before you book.</p>
      </section>
    </Sheet>
  );
}

function ChatMsg({ msg }: { msg: Msg }) {
  const s = useShape();
  const c = msg.card;
  return (
    <>
      {msg.text && <p className={`msg msg--${msg.who}`}>{msg.text}</p>}
      {c?.type === "update" && (
        <div className="card-msg card-msg--ai fade-up">
          <p className="eyebrow"><Check className="ico--sm" />Trip updated</p>
          <p className="h5">{c.title}</p>
          <ul>{c.lines.map((l) => <li key={l}><Check />{l}</li>)}</ul>
          <div className="card-msg__actions">
            <button className="btn btn--outline" onClick={() => s.setOverlay(null)}>See it in your trip</button>
            {c.undoId !== undefined && s.lastChange?.id === c.undoId && <button className="btn btn--outline" onClick={() => s.undo(c.undoId)}>Undo</button>}
          </div>
        </div>
      )}
      {c?.type === "confirm" && c.state === "open" && (
        <div className="card-msg__actions fade-up">
          <button className="btn" onClick={() => s.answerConfirm(true)}>{c.yes}</button>
          <button className="btn btn--outline" onClick={() => s.answerConfirm(false)}>{c.no}</button>
        </div>
      )}
      {c?.type === "handoff" && (
        <div className="card-msg fade-up">
          <div className="card-msg__row">
            <img src={ADVISOR.photo} alt="" style={{ borderRadius: "50%", objectPosition: "50% 20%" }} />
            {s.advisorKnown
              ? <div><p className="label-m">{ADVISOR.first} {ADVISOR.last}</p><p className="caption">{ADVISOR.focus} · {ADVISOR.rating} ★ · {ADVISOR.years} years</p></div>
              : <div><p className="label-m">A Japan specialist</p><p className="caption">We'll match you with an advisor who knows Japan</p></div>}
          </div>
          <div className="card-msg__actions">
            {msg.who !== "advisor" && s.live !== "live" && <button className="btn" onClick={s.inviteAdvisor}>{s.hours === "out" ? "Book a time" : s.advisorKnown ? `Plan live with ${ADVISOR.first}` : "Plan live with an advisor"}</button>}
            <button className={msg.who === "advisor" ? "btn" : "btn btn--outline"} onClick={s.openHandoff}>Send trip to {s.advisorKnown ? ADVISOR.first : "a specialist"}</button>
          </div>
        </div>
      )}
      {c?.type === "trip" && <TripShareCard />}
      {c?.type === "suggest" && <SuggestCard id={msg.id} productId={c.productId} day={c.day} state={c.state} />}
    </>
  );
}

/** Checks on the whole trip, shown under the price: over budget, and requests the draft couldn't plan. */
function TripChecks() {
  const s = useShape();
  const over = overBudget(s.trip, s.brief);
  const notes = unplannedRequests(s.trip, s.brief);
  if (!over && !notes.length) return null;
  return (
    <div className="trip-checks">
      {over > 0 && <p className="trip-check"><Spark /><span><b>About {money(over)} pp over your {money(s.brief.budget!)} budget.</b> Ask me to make it cheaper, or {s.advisorKnown ? ADVISOR.first : "your advisor"} can find other options.</span></p>}
      {notes.length > 0 && <p className="trip-check"><Spark /><span><b>Noted for {s.advisorKnown ? ADVISOR.first : "your advisor"}:</b> {notes.join(", ")}. These aren't in this draft yet, but {s.advisorKnown ? "she" : "they"}'ll plan them in.</span></p>}
    </div>
  );
}

function TripShareCard() {
  const s = useShape();
  return (
    <div className="card-msg fade-up">
      <div className="card-msg__row">
        <img src="assets/video/japan-fuji-poster.jpg" alt="" />
        <div>
          <p className="caption">{ADVISOR.first} can see your trip</p>
          <p className="h5">{tripTitle(s.brief)}</p>
          <p className="caption">{s.trip.slots.length ? `${s.brief.nights} nights · ${s.trip.slots.length} products · ${s.changes.length} change${s.changes.length === 1 ? "" : "s"}` : `Your brief so far · ${s.answered.length} answers`}</p>
        </div>
      </div>
    </div>
  );
}

function SuggestCard({ id, productId, day, state }: { id: number; productId: string; day: number; state: string }) {
  const s = useShape();
  const p = byId(productId);
  return (
    <div className="card-msg card-msg--advisor fade-up">
      <p className="eyebrow" style={{ color: "#135c32" }}>{ADVISOR.first} suggests · Day {day}</p>
      <div className="card-msg__row">
        <img src={p.img} alt="" />
        <div><p className="h5">{p.title}</p><p className="caption">{contextFor({ key: "", productId, day }, s.brief)} · {money(p.price)}pp</p></div>
      </div>
      <p className="body-sm">{reasonFor(p, s.brief)}</p>
      {state === "open" ? (
        <div className="card-msg__actions">
          <button className="btn" onClick={() => s.answerSuggestion(id, true)}>Add to my trip</button>
          <button className="btn btn--outline" onClick={() => s.answerSuggestion(id, false)}>Not now</button>
        </div>
      ) : <p className="caption">{state === "accepted" ? "Added to your trip" : "Not added"}</p>}
    </div>
  );
}

const LIVE_CHIPS = ["Is April busy?", "What will it cost?", "Can we talk by phone?"];

export function AdvisorSheet() {
  const s = useShape();
  const [text, setText] = useState("");
  const log = useAutoScroll(s.liveMsgs.length + (s.advisorTyping ? 1 : 0));
  const send = (t: string) => { if (t.trim()) { s.messageAdvisor(t); setText(""); } };
  const connecting = s.live === "connecting";
  return (
    <Sheet title={connecting ? "Connecting" : <><span className="online-dot" />Live with {ADVISOR.first}</>} onClose={() => s.setOverlay(null)} back={!connecting}>
      {connecting ? (
        <section className="live">
          <div className="connecting">
            <div className="connecting__avatars" aria-hidden="true">
              <img src="assets/advisors/specialist-2.jpg" alt="" /><img src={ADVISOR.photo} alt="" /><img src="assets/advisors/specialist-3.jpg" alt="" />
            </div>
            <p className="h4">Connecting you with a Japan specialist</p>
            <p className="planner__body">We're sharing your trip and your choices, so you won't need to repeat yourself.</p>
            <Steps items={["Sharing your trip and choices", "Finding an available Japan specialist", "Opening a live chat"]} step={s.connectStep} />
            <button className="link" onClick={s.cancelInvite}>Cancel</button>
          </div>
        </section>
      ) : (
        <section className="sheet-chat">
          <div className="live__head">
            <span className="av av--status av--photo"><img src={ADVISOR.photo} alt="" /></span>
            <div className="live__who">
              <p className="planner__label">{ADVISOR.first} {ADVISOR.last}</p>
              <p className="caption">Online · {ADVISOR.focus} · {ADVISOR.store}</p>
            </div>
          </div>
          <div className="chat__log" ref={log} aria-live="polite" style={{ paddingTop: 0 }}>
            {s.liveMsgs.map((msg) => <ChatMsg key={msg.id} msg={msg} />)}
            {s.advisorTyping && <Typing label={`${ADVISOR.first} is typing…`} />}
          </div>
          <div className="chips" role="group" aria-label="Quick replies">
            {LIVE_CHIPS.map((c) => <button key={c} className="chip" onClick={() => send(c)}>{c}</button>)}
            {s.trip.slots.length > 0 && <button className="chip" onClick={s.openHandoff}>Send it to {ADVISOR.first}</button>}
          </div>
          <form className="composer" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <ChatIcon className="ico weak" />
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={`Message ${ADVISOR.first}`} autoComplete="off" aria-label={`Message ${ADVISOR.first}`} />
            <button type="submit" aria-label="Send"><Send /></button>
          </form>
          <p className="chat__disclaimer">You're chatting with a real Travel Associates advisor. They can see your trip.</p>
        </section>
      )}
    </Sheet>
  );
}

/* ---------- Save & share ---------- */

function TripMini() {
  const s = useShape();
  return (
    <div className="trip-mini">
      <img src="assets/video/japan-fuji-poster.jpg" alt="" />
      <div><p className="h5">{tripTitle(s.brief)}</p><p className="caption">{s.brief.nights} nights · {s.brief.month} 2027 · {s.trip.slots.length} products</p></div>
    </div>
  );
}

export function AuthSheet({ intent }: { intent: "save" | "share" }) {
  const s = useShape();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const go = (how: string) => { setBusy(how); window.setTimeout(() => s.completeSignUp(intent), 900); };
  return (
    <Sheet title={intent === "save" ? "Save your trip" : "Share your trip"} onClose={() => s.setOverlay(null)}>
      <div className="stack__scroll auth">
        <TripMini />
        <div className="stack-v gap-8">
          <p className="h3">{intent === "save" ? <>Keep this trip <em>for later</em></> : <>Plan it <em>together</em></>}</p>
          <p className="body-sm weak">{intent === "save" ? "Create a free Travel Associates account to save your trip. It only takes a moment." : "Create a free account so the people you invite can see your trip and suggest changes."}</p>
        </div>
        <ul className="auth__perks">
          <li><Check />Pick up where you left off, on any device</li>
          <li><Check />Share it with whoever's coming, and plan together</li>
          <li><Check />{s.advisorKnown ? ADVISOR.first : "Your advisor"} always sees the latest version</li>
          <li><Check />Earn and track points on your bookings</li>
        </ul>
        <div className="stack-v gap-8">
          <button className="btn btn--block btn--lg" onClick={() => go("apple")} disabled={!!busy}>{busy === "apple" ? "Creating your account…" : "Continue with Apple"}</button>
          <button className="btn btn--outline btn--block btn--lg" onClick={() => go("google")} disabled={!!busy}>{busy === "google" ? "Creating your account…" : "Continue with Google"}</button>
          <div className="auth__or"><span>or</span></div>
          <form className="stack-v gap-8" onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) go("email"); }}>
            <input className="field-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" autoComplete="email" />
            <button className="btn btn--ghost btn--block btn--lg" type="submit" disabled={!email.includes("@") || !!busy}>{busy === "email" ? "Creating your account…" : "Continue with email"}</button>
          </form>
        </div>
        <p className="caption" style={{ textAlign: "center" }}>Already have an account? <button className="link" onClick={() => go("signin")} style={{ fontSize: 12 }}>Sign in</button></p>
        <p className="caption auth__legal">By continuing, you agree to our Terms and Privacy Policy. We'll never share your details without asking.</p>
      </div>
    </Sheet>
  );
}

export function ShareSheet() {
  const s = useShape();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"view" | "edit">("edit");
  const [copied, setCopied] = useState(false);
  const link = "travelassociates.com/trips/TA-JP-48213";
  const add = () => { if (email.includes("@")) { s.invite(email.trim(), role); setEmail(""); } };
  return (
    <Sheet title="Share your trip" onClose={() => s.setOverlay(null)}>
      <div className="stack__scroll">
        <TripMini />
        <section className="stack-v gap-8">
          <p className="planner__label">Invite people</p>
          <form className="share-invite" onSubmit={(e) => { e.preventDefault(); add(); }}>
            <Mail className="ico weak" />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Their email address" aria-label="Email to invite" />
            <button className="btn" type="submit" disabled={!email.includes("@")}>Invite</button>
          </form>
          <div className="seg-sm" role="group" aria-label="Permission">
            <button aria-pressed={role === "edit"} onClick={() => setRole("edit")}>Can edit</button>
            <button aria-pressed={role === "view"} onClick={() => setRole("view")}>Can view</button>
          </div>
        </section>
        <ul className="share-people">
          <li><span className="av av--a">JD</span><div><b>Jane Doe (you)</b><span className="caption">Owner</span></div></li>
          <li><img src={ADVISOR.photo} alt="" /><div><b>{s.advisorKnown ? `${ADVISOR.first} ${ADVISOR.last}` : "Your Travel Associates advisor"}</b><span className="caption">{s.advisorKnown ? "Your advisor · sees every change" : "Sees every change"}</span></div></li>
          {s.shared.map((p) => (
            <li key={p.email} className="fade-up"><span className="av av--b">{p.email[0].toUpperCase()}</span><div><b>{p.email}</b><span className="caption">Invited · {p.role === "edit" ? "can edit" : "can view"}</span></div></li>
          ))}
        </ul>
        <section className="stack-v gap-8">
          <p className="planner__label">Or share a link</p>
          <div className="share-link">
            <LinkIcon className="ico weak" />
            <span>{link}</span>
            <button className="btn btn--outline" onClick={() => { navigator.clipboard?.writeText(`https://${link}`).catch(() => {}); setCopied(true); }}>{copied ? "Copied" : "Copy"}</button>
          </div>
          <div className="chip-wrap">{["Messages", "WhatsApp", "Email"].map((c) => <button key={c} className="chip" onClick={() => setCopied(true)}>{c}</button>)}</div>
        </section>
        <p className="caption">People you invite can see prices and suggest changes. Only you can send the trip to {s.advisorKnown ? ADVISOR.first : "your advisor"} to book.</p>
      </div>
      <div className="foot"><button className="btn btn--block btn--lg" onClick={() => s.setOverlay(null)}>Done</button></div>
    </Sheet>
  );
}

export function ActivitySheet() {
  const s = useShape();
  const label = (by: string) => (by === "advisor" ? ADVISOR.first : by === "ai" ? "AI" : "You");
  return (
    <Sheet title="Activity log" onClose={() => s.setOverlay(null)}>
      <div className="stack__scroll">
        <p className="caption">Every change to your trip is saved and shared with {s.advisorKnown ? ADVISOR.first : "your advisor"}, so you won't need to explain it again.</p>
        {s.lastChange && (
          <div className="undo-row">
            <span className="caption">Last change: {s.lastChange.label}</span>
            <button className="btn btn--outline" onClick={() => s.undo()}>Undo</button>
          </div>
        )}
        {s.changes.length ? (
          <ol className="log">
            {[...s.changes].reverse().map((c) => (
              <li key={c.id}>
                <span className={`who who--${c.by}`}>{label(c.by)}</span>
                <span className="log__text">{c.text}{c.reason && <span className="caption">“{c.reason}”</span>}</span>
              </li>
            ))}
            <li><span className="who who--ai">AI</span><span className="log__text">Drafted your trip from your brief<span className="caption">{tripTitle(s.brief)} · {s.brief.nights} nights</span></span></li>
          </ol>
        ) : (
          <div className="br-empty">
            <p className="label-m">No changes yet</p>
            <p className="caption">Swap a hotel, add a tour or change the pace, and it'll show up here.</p>
          </div>
        )}
      </div>
    </Sheet>
  );
}
