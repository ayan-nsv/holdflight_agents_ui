"use client";

import { useEffect, useRef, useState } from "react";
import { useCountIn } from "@/components/overview/useCountIn";

const P = {
  sliders: "M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4",
  book: "M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h6",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5",
  palette: "M12 21a9 9 0 1 1 0-18c5 0 9 3.6 9 8 0 2.5-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 21z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  arrow: "M5 12h14M13 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  warn: "M12 8v5M12 16.5h.01",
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
  ["leads", "Leads & booking"],
  ["appearance", "Appearance"],
  ["notifications", "Notifications"],
] as const;
type Tab = (typeof TABS)[number][0];

const CODE = '<script src="https://chat.example.com/widget.js" data-bot="holdflight"></script>';

const STATS = [
  ["Conversations", "214"],
  ["Leads captured", "37"],
  ["Meetings booked", "12"],
  ["Solved without handover", "86%"],
];

const CARDS: { tab: Tab; title: string; icon: string; editLabel: string; rows: [string, string][] }[] = [
  { tab: "basic", title: "Basic settings", icon: P.sliders, editLabel: "Edit basic settings", rows: [["Bot name", "Holly"], ["Languages", "Swedish, English (auto)"], ["Tone", "From brand profile"], ["Greeting", "Hej! Hur kan jag hjälpa dig?"]] },
  { tab: "knowledge", title: "Knowledge", icon: P.book, editLabel: "Edit knowledge", rows: [["Website", "holdflight.se"], ["Products from catalog", "7"], ["Documents", "0"], ["FAQ answers", "0"]] },
  { tab: "leads", title: "Leads & booking", icon: P.calendar, editLabel: "Edit leads and booking", rows: [["Ask for contact details", "After 2 messages"], ["Book meetings", "On · 30 min"], ["Hand over to a person", "robin@holdflight.se"]] },
  { tab: "appearance", title: "Appearance", icon: P.palette, editLabel: "Edit appearance", rows: [["Colors", "Brand colors"], ["Position", "Bottom right"], ["Avatar", "Company logo"]] },
  { tab: "notifications", title: "Notifications", icon: P.bell, editLabel: "Edit notifications", rows: [["New lead", "Email"], ["Handover request", "Email + SMS"], ["Weekly summary", "On"]] },
];

const TAGS = {
  lead: ["Lead captured", "#DDFBE5", "#0F6B32"],
  meet: ["Meeting booked", "#E3EEFF", "#1E4E9C"],
  hand: ["Handed over", "#FFF4DB", "#8A4B00"],
  done: ["Answered", "#EEF2F1", "#3F4F4D"],
} as const;
const CONVOS: [string, string, string, keyof typeof TAGS][] = [
  ["AL", "Vad kostar Phone AI?", "Today 10:42 · 6 messages", "lead"],
  ["MS", "Boka en demo av Chat AI", "Today 09:15 · 4 messages", "meet"],
  ["JK", "Kan ni integrera med vårt CRM?", "Yesterday · 8 messages", "hand"],
  ["–", "Var finns ni någonstans?", "Yesterday · 2 messages", "done"],
];

// Counts up the first number in a string, keeping its format ("214", "86%").
function count(str: string, e: number) {
  return str.replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/, (m) => {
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

export function ChatAI() {
  const [tab, setTab] = useState<Tab>("overview");
  const [copy, setCopy] = useState<"" | "ok" | "fail">("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { t, replay } = useCountIn();

  useEffect(() => () => clearTimeout(timer.current), []);

  function go(next: Tab) {
    setTab(next);
    replay();
  }

  function done(ok: boolean) {
    clearTimeout(timer.current);
    setCopy(ok ? "ok" : "fail");
    timer.current = setTimeout(() => setCopy(""), ok ? 2500 : 4000);
  }
  function fallback() {
    try {
      const ta = document.createElement("textarea");
      ta.value = CODE;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      done(ok);
    } catch {
      done(false);
    }
  }
  function copyCode() {
    try {
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(CODE).then(() => done(true), fallback);
      else fallback();
    } catch {
      fallback();
    }
  }

  return (
    <div className="page ph ch">
      <header className="page__title-wrap">
        <span className="eyebrow">Chat AI</span>
        <h1 className="page__title">Holdflight’s chat assistant</h1>
        <p className="page__sub">Answers website visitors, captures leads and books meetings.</p>
      </header>

      <div role="tablist" aria-label="Chat AI sections" className="ph-tabs">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => go(id)}>
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="ch-grid">
          <div className="ch-main">
            <section className="ch-install">
              <div className="ch-install__top">
                <div className="ch-install__txt">
                  <span>Website installation</span>
                  <b>Not on holdflight.se yet</b>
                </div>
                <span className="ph-badge"><i />Waiting for install</span>
              </div>
              <div className="ch-code">{CODE}</div>
              <div className="ch-install__actions">
                <button type="button" className="ch-btn ch-btn--brand" onClick={copyCode}>Copy code</button>
                <button type="button" className="ch-btn ch-btn--ghost">Send to my developer</button>
                <span role="status" aria-live="polite" style={{ display: "inline-flex" }}>
                  {copy && (
                    <span className="ch-copied" data-ok={copy === "ok"}>
                      <Svg d={copy === "ok" ? P.check : P.warn} size={14} sw={2.6} />
                      {copy === "ok" ? "Copied to clipboard" : "Couldn’t copy. Select the code and copy it manually."}
                    </span>
                  )}
                </span>
              </div>
            </section>

            <div className="ch-stats">
              {STATS.map(([label, value]) => (
                <section key={label} className="ch-stat">
                  <span>{label}</span>
                  <b>{count(value, t)}</b>
                </section>
              ))}
            </div>

            <div className="ch-cards">
              {CARDS.map((c) => (
                <section key={c.title} className="ph-card ch-card">
                  <div className="ph-card__head">
                    <div className="ph-card__title">
                      <span className="ph-ico"><Svg d={c.icon} size={18} /></span>
                      <h2>{c.title}</h2>
                    </div>
                    <button type="button" className="ph-edit" aria-label={c.editLabel} onClick={() => go(c.tab)}>Edit</button>
                  </div>
                  <dl>
                    {c.rows.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{c.tab === "knowledge" ? count(v, t) : v}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>

            <section className="ph-card ch-card ch-convos">
              <div className="ch-convos__head">
                <h2>Recent conversations</h2>
                <a href="#">See all →</a>
              </div>
              {CONVOS.map(([init, q, meta, tag]) => (
                <div key={q} className="ch-convo">
                  <span className="ch-convo__av">{init}</span>
                  <span className="ch-convo__txt">
                    <b>{q}</b>
                    <small>{meta}</small>
                  </span>
                  <span className="ch-convo__tag" style={{ background: TAGS[tag][1], color: TAGS[tag][2] }}>{TAGS[tag][0]}</span>
                </div>
              ))}
            </section>
          </div>

          <aside aria-label="Chat widget preview" className="ch-preview">
            <span className="ch-preview__label">LIVE PREVIEW</span>
            <div className="ch-widget">
              <div className="ch-widget__head">
                <span className="ch-widget__av">H</span>
                <span className="ch-widget__who">
                  <b>Holly · Holdflight</b>
                  <small>Online · replies instantly</small>
                </span>
              </div>
              <div className="ch-widget__body">
                <span className="ch-msg ch-msg--bot">Hej! Jag är Holly. Hur kan jag hjälpa dig idag?</span>
                <span className="ch-msg ch-msg--me">Vad kostar Phone AI?</span>
                <span className="ch-msg ch-msg--bot">Phone AI Receptionist kostar från 1 995 kr/mån. Den svarar i telefon dygnet runt och bokar möten direkt i din kalender. Vill du boka en demo?</span>
                <div className="ch-quick">
                  <span className="ch-quick--on">Boka demo</span>
                  <span>Se alla produkter</span>
                </div>
              </div>
              <div className="ch-widget__input">
                <span>Skriv ett meddelande…</span>
                <span className="ch-widget__send"><Svg d={P.arrow} size={16} sw={2} /></span>
              </div>
            </div>
            <span className="ch-preview__note">The preview follows your settings for name, greeting, tone and colors. Answers use your products and website.</span>
          </aside>
        </div>
      ) : (
        <section className="ph-empty">
          <h2>{TABS.find(([id]) => id === tab)![1]}</h2>
          <p>[Form fields for this tab] — same layout as the matching Phone AI tab, with the chatbot’s own options.</p>
          <button type="button" onClick={() => go("overview")}>Back to overview</button>
        </section>
      )}

      <p className="ch-foot">Example data for the prototype.</p>
    </div>
  );
}
