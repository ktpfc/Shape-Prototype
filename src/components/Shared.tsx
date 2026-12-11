import type { ReactNode } from "react";
import { ADVISOR, airportFor, byId, cabinNote, dateFor, legs, money, priceOf, reasonFor, stayNights, titleFor, type Brief, type Slot } from "../data";
import { useShape } from "../store";
import { Chevron, Close, Spark, Swap, Trash } from "./Icons";

export function Head({ title, sub, onBack, close, right }: { title: string; sub?: string; onBack: () => void; close?: boolean; right?: ReactNode }) {
  return (
    <header className="p-head">
      <button className={`touch${close ? " is-close" : ""}`} onClick={onBack} aria-label={close ? "Close" : "Back"}>
        {close ? <Close /> : <Chevron />}
      </button>
      <div className="p-head__title"><b>{title}</b>{sub && <span>{sub}</span>}</div>
      {right}
    </header>
  );
}

export function InviteButton() {
  const s = useShape();
  const off = s.hours === "out";
  const label = s.live === "live" ? `Live with ${ADVISOR.first}` : s.live === "connecting" ? "Connecting…" : off ? "Book an advisor" : "Invite advisor";
  return (
    <button className={`invite${off ? " is-off" : ""}${s.live === "live" ? " is-live" : ""}`} onClick={s.inviteAdvisor}
      aria-label={off ? "Advisors are offline. Book a time with an advisor" : s.advisorKnown ? `Invite ${ADVISOR.first}, a Japan specialist, to plan with you live` : "Invite a Japan specialist to plan with you live"}>
      <span className="invite__av"><img src={ADVISOR.photo} alt="" /></span>
      {label}
    </button>
  );
}

const KIND_LABEL = { flight: "Flight", stay: "Stay", tour: "Tour", experience: "Experience" } as const;

export function contextFor(slot: Slot, b: Brief) {
  const p = byId(slot.productId);
  const l = legs(b.nights, b.places, b.boost);
  if (p.kind === "flight") return p.group === "flight-out" ? `Flight · ${b.from} → Tokyo · ${p.duration}` : `Flight · ${airportFor(l[l.length - 1].city)} → ${b.from} · ${p.duration}`;
  if (p.kind === "stay") return `Stay · ${stayNights(slot, b)} nights · ${p.city}`;
  return `${KIND_LABEL[p.kind]} · ${p.duration}`;
}

export function Item({ slot, showDate }: { slot: Slot; showDate?: boolean }) {
  const s = useShape();
  const p = byId(slot.productId);
  const removable = p.kind === "tour" || p.kind === "experience";
  const unit = p.kind === "stay" ? "pp total" : "pp";
  return (
    <article className={`item${s.fresh === slot.key ? " is-new" : ""}`}>
      <div className="item__main">
        <img className="item__thumb" src={p.img} alt="" />
        <div className="item__meta">
          {p.tag && <span className="item__tag">{p.tag}</span>}
          <p className="caption">{showDate ? `${dateFor(s.brief, slot.day)} · ` : ""}{contextFor(slot, s.brief)}</p>
          <p className="h5">{titleFor(p, s.brief)}</p>
          {cabinNote(p, s.brief) && <p className="caption">{cabinNote(p, s.brief)}</p>}
          <p className="item__price"><b>{money(priceOf(slot, s.brief))}</b><span>{unit}</span></p>
        </div>
      </div>
      <p className="why"><Spark /><span>{reasonFor(p, s.brief)}</span></p>
      <div className="item__actions">
        <button className="act" onClick={() => s.setOverlay({ type: "swap", slot: slot.key })}><Swap />Swap</button>
        {removable && <button className="act" onClick={() => s.remove(slot.key)}><Trash />Remove</button>}
        <span className="act act--end caption">{p.supplier}</span>
      </div>
    </article>
  );
}

export function Steps({ items, step }: { items: (string | [string, string])[]; step: number }) {
  return (
    <ul className="steps">
      {items.map((it, i) => {
        const [t, sub] = Array.isArray(it) ? it : [it, ""];
        return (
          <li key={t} className={i < step ? "is-done" : i === step ? "is-active" : ""}>
            <span>{t}{sub && <small>{sub}</small>}</span>
          </li>
        );
      })}
    </ul>
  );
}
