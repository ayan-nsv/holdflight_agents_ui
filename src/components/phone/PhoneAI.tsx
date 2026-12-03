"use client";

import { useState } from "react";
import { useCountIn } from "@/components/overview/useCountIn";

const P = {
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5",
  sms: "M4 5h16v11H9l-5 4zM8 10h.01M12 10h.01M16 10h.01",
  sliders: "M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4",
  book: "M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h6",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  edit: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  arrow: "M5 12h14M13 6l6 6-6 6",
};

function Svg({ d, size, sw = 1.8 }: { d: string; size: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const TABS = [
  ["overview", "Overview"],
  ["basic", "Basic settings"],
  ["knowledge", "Knowledge"],
  ["bookings", "Bookings"],
  ["notifications", "Notifications"],
] as const;
type Tab = (typeof TABS)[number][0];

const STATS = [
  { label: "Calls", value: "59", icon: P.phone },
  { label: "Meetings booked", value: "38", icon: P.calendar },
  { label: "SMS sent", value: "41", icon: P.sms },
];

const CARDS: { tab: Tab; title: string; icon: string; editLabel: string; rows: [string, string][] }[] = [
  { tab: "basic", title: "Basic settings", icon: P.sliders, editLabel: "Edit basic settings", rows: [["Agent type", "Appointment manager"], ["Agent name", "HoldflightDemo"], ["Language", "Swedish"], ["Voice", "Sanna (female)"]] },
  { tab: "knowledge", title: "Knowledge", icon: P.book, editLabel: "Edit knowledge", rows: [["Website", "holdflight.se"], ["Active documents", "0 of 0"], ["Active links", "0 of 0"]] },
  { tab: "bookings", title: "Bookings", icon: P.calendar, editLabel: "Edit bookings", rows: [["Meeting length", "60 min"], ["Buffer between meetings", "60 min"], ["Booking window", "30 days ahead"]] },
  { tab: "notifications", title: "Notifications", icon: P.bell, editLabel: "Edit notifications", rows: [["After each call", "On"], ["Daily summary", "Off"], ["Summary recipients", "None"]] },
];

// Counts up every number in a string, keeping its format ("59", "60 min", "0 of 0").
function count(str: string, e: number) {
  return str.replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g, (m) => {
    const dec = (m.split(".")[1] ?? "").length;
    let out = (Number(m.replace(/,/g, "")) * e).toFixed(dec);
    if (m.includes(",")) {
      const parts = out.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      out = parts.join(".");
    }
    return out;
  });
}

export function PhoneAI() {
  const [tab, setTab] = useState<Tab>("overview");
  const { t, replay } = useCountIn();

  function go(next: Tab) {
    setTab(next);
    replay();
  }

  return (
    <div className="page ph">
      <header className="page__title-wrap">
        <span className="eyebrow">Phone AI</span>
        <h1 className="page__title">Holdflight’s phone agent</h1>
        <p className="page__sub">Answers calls, books meetings and handles callbacks.</p>
      </header>

      <div role="tablist" aria-label="Phone AI sections" className="ph-tabs">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => go(id)}>
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <>
          <section className="ph-number">
            <div className="ph-number__main">
              <span className="ph-number__ico"><Svg d={P.phone} size={24} /></span>
              <div className="ph-number__txt">
                <span>Agent phone number</span>
                <b>No number linked yet</b>
                <span className="ph-badge"><i />Not reachable by phone</span>
              </div>
            </div>
            <button type="button" className="ph-cta">
              Buy and link a number
              <Svg d={P.arrow} size={16} sw={2} />
            </button>
          </section>

          <div className="ph-stats">
            {STATS.map((s) => (
              <section key={s.label} className="ph-stat">
                <div>
                  <span>{s.label}</span>
                  <b>{count(s.value, t)}</b>
                </div>
                <span className="ph-ico ph-ico--lg"><Svg d={s.icon} size={20} /></span>
              </section>
            ))}
          </div>

          <div className="ph-cards">
            {CARDS.map((c) => (
              <section key={c.title} className="ph-card">
                <div className="ph-card__head">
                  <div className="ph-card__title">
                    <span className="ph-ico"><Svg d={c.icon} size={18} /></span>
                    <h2>{c.title}</h2>
                  </div>
                  <button type="button" className="ph-edit" aria-label={c.editLabel} onClick={() => go(c.tab)}>
                    <Svg d={P.edit} size={14} sw={2} />
                    Edit
                  </button>
                </div>
                <dl>
                  {c.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{count(v, t)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </>
      ) : (
        <section className="ph-empty">
          <h2>{TABS.find(([id]) => id === tab)![1]}</h2>
          <p>[Form fields for this tab] — today’s settings go here, grouped in the same card style as the overview.</p>
          <button type="button" onClick={() => go("overview")}>Back to overview</button>
        </section>
      )}
    </div>
  );
}
