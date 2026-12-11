import { useEffect, useRef, useState } from "react";
import { ARTICLES, DESTS, FIELD_PROMPTS, PROMPTS, REC, RESULTS, legs, placeLabel } from "../data";
import { useShape } from "../store";
import { ChevronRight, Mic, Send, Spark } from "../components/Icons";

const PLAN_STEPS = ["Reading your trip idea…", "Matching TA stays, flights and tours…", "Summarising the best of {q} with AI…"];
const PLAIN_STEPS = ["Looking through 164 holidays, stays and tours…", "Checking offers and availability…", "Summarising the best of {q} with AI…"];
const RECENT: [string, string][] = [["Japan", "assets/destination-japan.png"], ["Kyoto", "assets/unsplash/tour-pagoda.jpg"], ["Tokyo", "assets/initial/recent-history.svg"], ["Hokkaido", "assets/initial/recent-history.svg"]];
const FOLLOWUPS = ["Make it 12 nights", "Flying from Sydney", "We love onsens", "Somewhere quieter"];

export function Search() {
  const s = useShape();
  const [text, setText] = useState(s.query);
  const [editing, setEditing] = useState(false);
  const [prompt, setPrompt] = useState(0);
  const [follow, setFollow] = useState("");
  const [scroll, setScroll] = useState(0);
  const [followOpen, setFollowOpen] = useState(false);
  const [flash, setFlash] = useState(0);
  const followRef = useRef<HTMLTextAreaElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLElement>(null);
  const hasQuery = !!s.query;
  const results = hasQuery && !s.searching;
  const r = s.reading;
  const isDest = results && r?.destination === "Japan";

  useEffect(() => { setText(s.query); setEditing(false); setFollowOpen(false); bodyRef.current?.scrollTo(0, 0); setScroll(0); }, [s.query]);
  useEffect(() => { if (followOpen) followRef.current?.focus({ preventScroll: true }); }, [followOpen]);
  useEffect(() => {
    const t = setInterval(() => setPrompt((p) => (p + 1) % FIELD_PROMPTS.length), 3500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (!hasQuery || editing) inputRef.current?.focus({ preventScroll: true }); }, [hasQuery, editing]);

  const back = () => {
    if (editing) { setEditing(false); setText(s.query); return; }
    if (hasQuery) { s.clearSearch(); setText(""); return; }
    s.closeSearch();
  };
  const submit = (q: string) => { setEditing(false); s.search(q); };
  const cls = ["sheet", results && "has-results", editing && "is-editing", isDest && "is-dest", isDest && scroll > 60 && "is-dest-faded", isDest && scroll > 150 && "is-dest-solid", followOpen && "is-followup-open"].filter(Boolean).join(" ");

  return (
    <div className={cls} id="sheet" role="dialog" aria-label="Search">
      {isDest && (
        <div className="dest-cover" aria-hidden="true" style={{ "--cover-y": `${scroll}px`, "--cover-o": Math.max(0, 1 - scroll / 160) } as React.CSSProperties}>
          <img src="assets/video/japan-kyoto-banner-poster.jpg" alt="" />
          <video className="is-playing" muted loop playsInline autoPlay poster="assets/video/japan-kyoto-banner-poster.jpg" src="assets/video/japan-kyoto-banner.mp4" />
        </div>
      )}
      <div className="sheet__top" id="sheet-top">
        <div className="search-row">
          <button className={`touch search-back${hasQuery ? " is-back" : ""}`} onClick={back} aria-label={hasQuery ? "Back" : "Close search"}>
            <span className="search-back__icon search-back__close" aria-hidden="true"><img src="assets/close-icon.svg" alt="" /></span>
            <span className="search-back__icon search-back__chev" aria-hidden="true">
              <svg viewBox="0 -960 960 960"><path fill="currentColor" d="M480-372.92q-7.23 0-13.46-2.31t-11.85-7.92L274.92-562.92q-8.3-8.31-8.5-20.89-.19-12.57 8.5-21.270 8.7-8.69 21.08-8.69t21.08 8.69L480-442.15l162.92-162.93q8.31-8.3 20.89-8.5 12.57-.19 21.27 8.5 8.69 8.7 8.69 21.08t-8.69 21.08L505.31-383.15q-5.62 5.61-11.85 7.92T480-372.92" /></svg>
            </span>
          </button>
          <form key={flash} className={`search${flash ? " is-flash" : ""}`} onSubmit={(e) => { e.preventDefault(); submit(text); }}>
            <span className="search__icon"><span><img className="search__icon-strong" src="assets/search-ai.svg" alt="" /><img className="search__icon-weak" src="assets/search-ai-weak.svg" alt="" /></span></span>
            <input ref={inputRef} type="search" value={text} onChange={(e) => setText(e.target.value)} aria-label="Search destinations, holidays and trip ideas" autoComplete="off" enterKeyHint="search" />
            {!text && <span className="search__placeholder" aria-hidden="true">Try <span className="search__rotator"><b key={prompt} className="fade-up">“{FIELD_PROMPTS[prompt]}”</b></span></span>}
            {text ? (
              <button type="button" className="search__clear" onClick={() => { setText(""); inputRef.current?.focus(); }} aria-label="Clear search"><img src="assets/initial/close-sm.svg" alt="" /></button>
            ) : (
              <button type="button" className="mic-btn" aria-label="Search by voice" onClick={s.notInPrototype}><Mic /></button>
            )}
          </form>
          <button type="button" className="query-text" onClick={() => setEditing(true)} aria-label="Edit search"><span>{s.query}</span></button>
        </div>
        {/* Variant B: a low-emphasis "Ask a follow-up" chip; the follow-up bar opens above the keyboard once tapped. */}
        {results && r?.known && (
          <div className="ask-row">
            <button type="button" className="followup-chip" onClick={() => setFollowOpen(true)}>
              <svg viewBox="0 -960 960 960" aria-hidden="true" style={{ transform: "scale(-1)" }}><path fill="currentColor" d="M760-200v-160q0-50-35-85t-85-35H273l144 144-57 56-240-240 240-240 57 56-144 144h367q83 0 141.5 58.5T840-360v160h-80Z" /></svg>
              <span>Ask a follow-up</span>
            </button>
          </div>
        )}
      </div>

      <main className={`sheet__body${results && r?.known ? " has-followup" : ""}`} id="body" ref={bodyRef} onScroll={(e) => setScroll(e.currentTarget.scrollTop)}>
        <section className="panel">
          {!hasQuery && <DefaultView onPick={submit} onAssist={() => { setText("Japan in April with two teenagers"); setFlash((n) => n + 1); window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 0); }} />}
          {hasQuery && s.searching && <Searching q={s.query} planning={!!r?.isPlanning} dest={r?.destination ?? "your trip"} />}
          {results && r && !r.known && <NoResults q={s.query} onPick={submit} />}
          {results && r?.known && <Results />}
        </section>
      </main>

      {results && r?.known && (
        <div className="followup" id="followup">
          <div className="chips" role="group" aria-label="Suggested follow-ups" onPointerDown={(e) => e.preventDefault()}>
            {FOLLOWUPS.map((f) => <button key={f} className="chip" onClick={() => submit(`${s.query}. ${f}`)}>{f}</button>)}
          </div>
          <form className="followup__bar" onSubmit={(e) => { e.preventDefault(); if (follow.trim()) { submit(`${s.query}. ${follow}`); setFollow(""); } }}>
            <span className="ai-mark"><Spark /></span>
            <textarea ref={followRef} rows={1} value={follow} onChange={(e) => setFollow(e.target.value)} onBlur={() => { if (!follow.trim()) setFollowOpen(false); }} placeholder="Ask a follow up or add details" aria-label="Ask a follow up"
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} />
            <button type="submit" className="followup__send" aria-label="Send" disabled={!follow.trim()} onPointerDown={(e) => e.preventDefault()}><Send /></button>
          </form>
        </div>
      )}
    </div>
  );
}

function DefaultView({ onPick, onAssist }: { onPick: (q: string) => void; onAssist: () => void }) {
  const s = useShape();
  const [removed, setRemoved] = useState<string[]>([]);
  return (
    <div className="view" id="initial-view">
      <section className="section">
        <p className="section-label">Start from a trip idea</p>
        <div className="ideas">
          {PROMPTS.slice(0, 3).map((p) => (
            <button key={p} className="idea-row" onClick={() => onPick(p)}><Spark /><span>{p}</span><ChevronRight /></button>
          ))}
        </div>
      </section>
      <section className="section">
        <p className="section-label">Recent searches</p>
        <div className="recent">
          {RECENT.filter(([q]) => !removed.includes(q)).map(([q, img]) => (
            <span key={q} className="recent__chip">
              <button className="recent__query" onClick={() => onPick(q)}><img className="recent__img" src={img} alt="" />{q}</button>
              <button className="recent__remove" aria-label={`Remove ${q}`} onClick={() => setRemoved([...removed, q])}><img src="assets/initial/close-sm.svg" alt="" /></button>
            </span>
          ))}
        </div>
      </section>
      <section className="section">
        <p className="section-label">Destinations you may like</p>
        <div className="dest-row">
          {DESTS.map((d) => (
            <button key={d.name} className="dest" onClick={() => onPick(d.name)}>
              <img className="dest__img" src={d.img} alt="" style={{ objectPosition: d.pos }} />
              <span className="dest__label"><span className="h5">{d.name}</span><span className="caption">{d.count}</span></span>
            </button>
          ))}
        </div>
      </section>
      <section className="section">
        <p className="section-label">Recommended holidays for you</p>
        <div className="rec-list">
          {REC.map((t) => (
            <a key={t.title} className="rec" href="#" onClick={(e) => { e.preventDefault(); s.notInPrototype(); }}>
              <img className="rec__thumb" src={t.img} alt="" />
              <span className="rec__meta"><span className="caption">{t.context}</span><span className="h5">{t.title}</span></span>
              <span className="rec__price">
                <span className="tile__price"><span className="caption">From</span><span className="tile__price-row"><span className="amt">{t.price}</span><span className="pp">pp</span></span></span>
                <span className="earn"><img src="assets/initial/earn-pts.svg" alt="" />Earn pts</span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <button className="assist" onClick={onAssist}>
        <span className="assist__icon"><span><img src="assets/initial/search-assist.svg" alt="" /></span></span>
        <span>
          <p className="assist__title">Have a trip in mind?</p>
          <p className="assist__body">Describe it, e.g. “Japan in April with two teenagers”, and we'll draft a trip from real TA stays, flights and tours.</p>
        </span>
      </button>
    </div>
  );
}

function Searching({ q, planning, dest }: { q: string; planning: boolean; dest: string }) {
  const steps = planning ? PLAN_STEPS : PLAIN_STEPS;
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => Math.min(x + 1, steps.length - 1)), 760);
    return () => clearInterval(t);
  }, [steps.length]);
  return (
    <div className="view searching is-running" aria-live="polite" style={{ "--search-ms": "2300ms" } as React.CSSProperties}>
      <div className="searching__head"><Spark className="searching__spark" /><p className="searching__title">Searching for <b>{q}</b></p></div>
      <div className="searching__bar"><span /></div>
      <p key={i} className="caption searching__step fade-up">{steps[i].replace("{q}", dest)}</p>
      <div className="skel-chips">{[64, 72, 60, 80].map((w) => <span key={w} className="skel" style={{ width: w, height: 32, borderRadius: 9999 }} />)}</div>
      {[0, 1, 2].map((k) => (
        <div key={k} className="skel-row"><span className="skel" style={{ width: 56, height: 56 }} /><span className="skel-lines"><span className="skel" style={{ width: "40%", height: 12 }} /><span className="skel" style={{ width: "70%", height: 16 }} /></span></div>
      ))}
      <div className="skel-lines pr"><span className="skel" style={{ height: 12 }} /><span className="skel" style={{ height: 12 }} /><span className="skel" style={{ width: "60%", height: 12 }} /></div>
    </div>
  );
}

function NoResults({ q, onPick }: { q: string; onPick: (q: string) => void }) {
  return (
    <div className="view noresults">
      <div className="noresults__head pr">
        <p className="h4">No results for “{q}”</p>
        <p className="noresults__body">Check the spelling, or try something broader, like a destination, a type of holiday or a trip idea.</p>
      </div>
      <section className="section pr">
        <p className="section-label">Try searching for</p>
        <div className="chip-wrap">{["Japan", PROMPTS[0], "Kyoto", "Tokyo"].map((c) => <button key={c} className="chip" onClick={() => onPick(c)}>{c}</button>)}</div>
      </section>
    </div>
  );
}

function Results() {
  const s = useShape();
  const r = s.reading!;
  const [type, setType] = useState<string | null>(null);
  const [more, setMore] = useState(false);
  const list = RESULTS.filter((x) => !type || x.type === type);
  const shown = more ? list : list.slice(0, 3);
  const japan = r.destination === "Japan";
  const dest = r.destination ?? "Japan";
  const occasion = r.brief.occasion;
  const heading = occasion ? `Let's plan your ${dest} ${occasion.toLowerCase()}` : `Let's plan your ${dest} trip`;
  return (
    <div className="view" id="results-view">
      {japan && (
        <header className="dest-hero" id="dest-hero">
          <a className="dest-hero__link" href="#" onClick={(e) => { e.preventDefault(); s.notInPrototype(); }}><h2 className="dest-hero__title">Japan</h2></a>
          <p className="dest-hero__meta">164 holidays</p>
        </header>
      )}

      {r.isPlanning ? (
        <section className="idea fade-up" aria-label="Trip idea">
          <div className="idea__head">
            <p className="eyebrow"><Spark />Sounds like a trip idea</p>
            <p className="h4">{heading}</p>
            <p className="body-sm weak">Here's what we picked up. We'll draft a whole trip with real TA flights, stays and tours, then you can shape it your way.</p>
          </div>
          <div className="facets">
            {r.facets.map((f) => <span key={f.label} className="facet"><small>{f.label}</small>{f.value}</span>)}
          </div>
          <div className="idea__actions">
            {s.planFor === r.brief.raw && s.pMsgs.length ? (
              <button className="btn btn--ai" onClick={() => s.startPlanning(r.brief)}><Spark className="spark" />Continue planning</button>
            ) : (
              <button className="btn btn--ai" onClick={() => s.startPlanning(r.brief)} disabled={!japan}><Spark className="spark" />Plan this trip</button>
            )}
            <span className="caption">Opens the trip planner. Takes about two minutes.</span>
          </div>
          {!japan && <p className="caption">In this prototype, trip drafting covers Japan. Try “{PROMPTS[0]}”.</p>}
        </section>
      ) : (
        r.destination && (
          <button className="plan-soft" onClick={() => s.startPlanning(r.brief)}>
            <Spark />
            <div><span className="label-m">Plan a {dest} trip with AI</span><span className="caption">Tell us an idea and we'll draft flights, stays and tours</span></div>
            <ChevronRight />
          </button>
        )
      )}

      <section className="ai">
        <div className="ai__body">
          <p className="ai__summary">
            {r.isPlanning
              ? (r.brief.places.join() === "Hakone,Kyoto"
                ? <>For {occasion ? `${/^[aeiou]/i.test(occasion) ? "an" : "a"} ${occasion.toLowerCase()}` : "a first trip"} in {r.brief.month}, our Japan specialists recommend {r.brief.nights} nights on the classic route: a few nights in <b>Tokyo</b> for its counters and design, two nights in a <b>Hakone</b> ryokan with a private onsen, then a slower finish in <b>Kyoto</b>'s temples and gardens. Travel between them is by bullet train, so there are no long drives.</>
                : <>For {occasion ? `${/^[aeiou]/i.test(occasion) ? "an" : "a"} ${occasion.toLowerCase()}` : "your trip"} in {r.brief.month}, our Japan specialists suggest {r.brief.nights} nights: {legs(r.brief.nights, r.brief.places, r.brief.boost).map((x, i, all) => <span key={x.city}>{i ? (i === all.length - 1 ? " and " : ", ") : ""}{x.nights} in <b>{placeLabel(x.city)}</b></span>)}. We'll handle every transfer, from bullet trains to short domestic flights.</>)
              : <>Japan is a land where the past and the future live side by side, from the neon-lit streets of Tokyo's Shinjuku to the quiet, world-heritage temples and gardens of Kyoto. Indulge in a private sushi masterclass, watch a sumo stable train, or slow down in a mountain <em>onsen</em>.</>}
          </p>
          <p className="ai__disclaimer">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="url(#spark)" d="M7 1.5l1.3 3.7L12 6.5 8.3 7.8 7 11.5 5.7 7.8 2 6.5l3.7-1.3L7 1.5zm5.5 7l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" /></svg>
            Generative AI may display inaccurate information, so double-check its responses.
          </p>
        </div>
      </section>

      <section className="section pr">
        <p className="section-label">Holidays</p>
        <div className="chips" role="group" aria-label="Filter holidays" id="trip-chips">
          {[["Stays", "hotel"], ["Tours", "map"], ["Packages", "sun"], ["Flights", "flight"]].map(([t, icon]) => (
            <button key={t} className="chip" aria-pressed={type === t} onClick={() => setType(type === t ? null : t)}>
              <span className="chip__icon"><img src={`assets/${icon}.svg`} alt="" /></span>{t}
            </button>
          ))}
        </div>
        <div className="rows">
          {shown.map((t) => (
            <a key={t.title} className="tile tile--trip" href="#" onClick={(e) => { e.preventDefault(); s.notInPrototype(); }}>
              <img className="tile__thumb" src={t.img} alt="" />
              <div className="tile__meta"><p className="caption">{t.context}</p><p className="h5">{t.title}</p></div>
              <div className="tile__price"><span className="caption">From</span><span className="tile__price-row"><span className="amt">{t.price}</span><span className="pp">pp</span></span></div>
            </a>
          ))}
        </div>
        {list.length > 3 && <button className="link show-more" onClick={() => setMore(!more)}>{more ? "Show less" : `Show more (${list.length - 3})`}</button>}
      </section>

      <section className="section pr">
        <p className="section-label">Related articles</p>
        <div className="rows">
          {ARTICLES.map((a) => (
            <a key={a.title} className="tile tile--article" href="#" onClick={(e) => { e.preventDefault(); s.notInPrototype(); }}>
              <img className="tile__thumb" src={a.img} alt="" />
              <div className="tile__meta"><p className="caption">{a.tag} · 2 min read</p><p className="h5">{a.title}</p></div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
