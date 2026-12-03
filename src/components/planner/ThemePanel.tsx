"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icon";
import { CHANNEL_BY_ID, STATUS_STYLE, WD_SHORT, MONTHS_SHORT, thumbBg, type Post } from "./data";

const PHRASES = [
  "Create. Publish. Grow.",
  "Turn ideas into content",
  "Make every post count",
  "Smarter content, better reach",
  "Your brand, amplified by AI",
  "The possibilities of AI.",
];

// Written straight into the DOM so the rest of the page never re-renders per character.
function ThemeTypewriter() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pi = 0, ci = 0, erasing = false, alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const set = (t: string) => { if (ref.current) ref.current.textContent = t; };
    const tick = () => {
      if (!alive) return;
      const phrase = PHRASES[pi];
      let delay: number;
      if (reduce) {
        set(phrase);
        pi = (pi + 1) % PHRASES.length;
        delay = 2600;
      } else if (!erasing) {
        ci++;
        set(phrase.slice(0, ci));
        if (ci >= phrase.length) { erasing = true; delay = 1700; } else delay = 60 + Math.random() * 45;
      } else {
        ci--;
        set(phrase.slice(0, Math.max(ci, 0)));
        if (ci <= 0) { erasing = false; pi = (pi + 1) % PHRASES.length; delay = 380; } else delay = 28;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 400);
    return () => { alive = false; clearTimeout(timer); };
  }, []);
  return (
    <h2 className="pl-theme__heading" aria-label="The possibilities of AI">
      <span aria-hidden="true"><span ref={ref} /><span className="caret" /></span>
    </h2>
  );
}

export function ThemePanel({ all, monthShort, upcoming, ideas, onMoreIdeas, canMore }: { all: Post[]; monthShort: string; upcoming: Post[]; ideas: string[]; onMoreIdeas: () => void; canMore: boolean }) {
  const stats = [
    ["Planned posts", all.length, "#FFFFFF"],
    ["Published", all.filter((p) => p.st === "pub").length, "#6DFF8E"],
    ["Scheduled", all.filter((p) => p.st === "sched").length, "#F5B547"],
    ["Draft", all.filter((p) => p.st === "draft").length, "#9FB3B0"],
  ] as const;

  return (
    <section className="pl-theme" aria-label="Monthly theme">
      <div className="pl-theme__top">
        <span className="pl-theme__eyebrow">MONTHLY THEME · {monthShort.toUpperCase()}</span>
        <button type="button" className="pl-theme__edit" aria-label="Edit theme">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" />
          </svg>
        </button>
      </div>
      <div className="pl-theme__hero">
        <span className="pl-theme__img" aria-hidden="true" />
        <ThemeTypewriter />
      </div>
      <p className="pl-theme__text">
        Show how AI creates new opportunities for people, teams and businesses — more focus, more creativity and a more meaningful way to work.
      </p>
      <div className="pl-theme__stats">
        {stats.map(([label, value, dot]) => (
          <div key={label}>
            <b>{value}</b>
            <span><i className="pl-dot" style={{ background: dot }} />{label}</span>
          </div>
        ))}
      </div>

      <div className="pl-theme__block">
        <span className="pl-theme__label">UPCOMING POSTS</span>
        {upcoming.length === 0 && <span className="pl-ym__empty" style={{ padding: 0 }}>No upcoming posts.</span>}
        {upcoming.map((p) => {
          const ch = CHANNEL_BY_ID[p.ch];
          const st = STATUS_STYLE[p.st];
          return (
            <div key={p.id} className="pl-up">
              <span className="pl-up__img" style={{ background: thumbBg(p) }} aria-hidden="true" />
              <span className="pl-up__text">
                <span className="pl-up__title">{p.title}</span>
                <span className="pl-up__when">
                  <span className="pl-up__g">{ch.g}</span>
                  {WD_SHORT[p.date.getDay()]}, {MONTHS_SHORT[p.date.getMonth()]} {p.date.getDate()} at {p.time}
                </span>
              </span>
              <span className="pl-up__chip" style={{ background: st.bg, color: st.fg }}>{st.label}</span>
            </div>
          );
        })}
      </div>

      <div className="pl-theme__block" style={{ marginTop: "auto" }}>
        <div className="pl-theme__row">
          <span className="pl-theme__label">THEME IDEAS</span>
          <button type="button" className="pl-theme__more" onClick={onMoreIdeas} disabled={!canMore}>
            <Icon name="sparkle" size={12} strokeWidth={2} />
            More
          </button>
        </div>
        {ideas.map((i) => (
          <div key={i} className="pl-idea">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6DFF8E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }}>
              <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
            </svg>
            <span>{i}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
