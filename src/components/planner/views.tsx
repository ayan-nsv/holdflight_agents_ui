"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icon";
import {
  CHANNEL_BY_ID,
  DOW_FULL,
  DOW_UPPER,
  MONTHS,
  STATUS_STYLE,
  MONTHS_SHORT,
  addDays,
  dayKey,
  groupByDay,
  plural,
  sameDay,
  thumbBg,
  whenText,
  type Post,
} from "./data";

const Glyph = ({ g, size = 20 }: { g: string; size?: number }) => (
  <span className="pl-glyph" style={{ width: size, height: size, fontSize: Math.round(size * 0.45) }}>
    {g}
  </span>
);

const Thumb = ({ post, className }: { post: Post; className?: string }) => (
  <span className={className} aria-hidden="true" style={{ background: thumbBg(post), display: "block" }} />
);

const Pill = ({ st, label }: { st: Post["st"]; label?: string }) => {
  const s = STATUS_STYLE[st];
  return (
    <span className="pl-pill" style={{ background: s.bg, color: s.fg }}>
      {label ?? s.label}
    </span>
  );
};

/* ---------------- Month ---------------- */

export function MonthView({ yr, mon, posts, today, slide }: { yr: number; mon: number; posts: Post[]; today: Date; slide: number }) {
  const lead = (new Date(yr, mon, 1).getDay() + 6) % 7; // Monday-first
  const byDay = groupByDay(posts);
  const cells = Array.from({ length: 42 }, (_, i) => {
    const date = new Date(yr, mon, 1 - lead + i);
    const inMonth = date.getMonth() === mon;
    return { date, n: date.getDate(), inMonth, today: sameDay(date, today), list: byDay.get(dayKey(date)) ?? [] };
  });

  return (
    <section className="pl-cal" aria-label={`${MONTHS[mon]} ${yr} calendar`}>
      <div className="pl-cal__scroll">
        <div key={`${yr}-${mon}`} className="pl-cal__grid" data-slide={slide || undefined}>
          {DOW_UPPER.map((d) => (
            <span key={d} className="pl-cal__dow">{d}</span>
          ))}
          {cells.map((c, i) => (
            <div key={i} className={`pl-day${c.today ? " pl-day--today" : ""}${c.inMonth ? "" : " pl-day--out"}`}>
              {c.today ? <span className="pl-day__today">{c.n}</span> : <span className="pl-day__n">{c.n}</span>}
              {c.list.length > 0 && (
              <div className="pl-day__posts" tabIndex={c.list.length > 1 ? 0 : undefined} role="group" aria-label={`${plural(c.list.length, "post")} on ${MONTHS[c.date.getMonth()]} ${c.n}`}>
              {c.list.map((p) => {
                const ch = CHANNEL_BY_ID[p.ch];
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`pl-chip${p.isNew ? " pl-chip--new" : ""}`}
                    aria-label={`${ch.name}, ${p.title}, ${MONTHS[c.date.getMonth()]} ${c.n} at ${p.time}`}
                  >
                    <span className="pl-chip__top">
                      <Glyph g={ch.g} size={20} />
                      <span className="pl-chip__time">{p.time}</span>
                      <Thumb post={p} className="pl-chip__thumb" />
                    </span>
                    <span className="pl-chip__title">{p.title}</span>
                    <Pill st={p.st} label={p.st === "draft" && p.isNew ? "New draft" : undefined} />
                  </button>
                );
              })}
              </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Year ---------------- */

export function YearView({ year, curMonth, posts, onOpen }: { year: number; curMonth: number | null; posts: Post[]; onOpen: (monthIndex: number) => void }) {
  return (
    <section className="pl-year" aria-label={`${year} overview`}>
      <div className="pl-year__grid">
        {MONTHS.map((name, mi) => {
          const cur = mi === curMonth;
          const list = posts.filter((p) => p.date.getMonth() === mi);
          return (
            <div key={name} role="group" aria-label={`${name} ${year}, ${plural(list.length, "post")}`} className={`pl-ym${cur ? " pl-ym--cur" : ""}`}>
              <div className="pl-ym__head">
                <button type="button" className="pl-ym__name" title={`Open ${name} ${year}`} aria-label={`Open ${name} ${year}`} onClick={() => onOpen(mi)}>
                  {name}
                </button>
                <span className="pl-ym__count">{plural(list.length, "post")}</span>
              </div>
              <div className="pl-ym__list">
                {list.length === 0 && <span className="pl-ym__empty">No posts planned</span>}
                {list.map((p) => {
                  const ch = CHANNEL_BY_ID[p.ch];
                  return (
                    <div key={p.id} className="pl-ym__post" title={`${ch.name}, ${p.title}, ${name} ${p.date.getDate()} at ${p.time}`}>
                      <span className="pl-ym__day">{p.date.getDate()}</span>
                      <Glyph g={ch.g} size={18} />
                      <span className="pl-ym__title">{p.title}</span>
                      <span aria-hidden="true" className="pl-dot" style={{ background: STATUS_STYLE[p.st].cal }} />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="pl-legend">
        {(["pub", "sched", "draft"] as const).map((s) => (
          <span key={s}>
            <i className="pl-dot" style={{ background: STATUS_STYLE[s].cal }} aria-hidden="true" />
            {STATUS_STYLE[s].label}
          </span>
        ))}
        <span>Select a month name to open it.</span>
      </div>
    </section>
  );
}

/* ---------------- Week ---------------- */

// `origin` is the Monday of the current week (offset 0); `rs` is the first visible day, as an offset from it.
export function WeekView({ origin, today, rs, selected, posts, onPick, label }: { origin: Date; today: Date; rs: number; selected: number; posts: Post[]; onPick: (off: number) => void; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = box.current?.querySelector<HTMLElement>(`[data-off="${selected}"]`);
    if (!box.current || !el) return;
    const left = el.offsetLeft - (box.current.clientWidth - el.offsetWidth) / 2;
    box.current.scrollTo({ left, behavior: first.current ? "auto" : "smooth" });
    first.current = false;
  }, [selected]);

  const byDay = groupByDay(posts);
  const days = [];
  for (let off = rs - 28; off <= rs + 34; off++) {
    const dt = addDays(origin, off);
    const dowI = (dt.getDay() + 6) % 7;
    const isToday = sameDay(dt, today);
    const list = byDay.get(dayKey(dt)) ?? [];
    const sel = off === selected;
    const inRange = off >= rs && off <= rs + 6;
    days.push(
      <div
        key={off}
        data-off={off}
        onClick={() => onPick(off)}
        className={`pl-wd${sel ? " pl-wd--sel" : ""}${isToday ? " pl-wd--today" : ""}`}
        style={{ opacity: inRange ? 1 : 0.5 }}
      >
        <button
          type="button"
          className="pl-wd__head"
          aria-pressed={sel}
          aria-label={`${DOW_FULL[dowI]}, ${MONTHS[dt.getMonth()]} ${dt.getDate()}, ${plural(list.length, "post")}. Bring to the middle`}
        >
          <span className="pl-wd__dow">{DOW_UPPER[dowI]}</span>
          <span className="pl-wd__num" style={{ background: isToday ? "var(--brand)" : "transparent" }}>{dt.getDate()}</span>
          <span className="pl-wd__count" style={{ background: isToday ? "#CFF3D8" : "#EAEDED" }}>{plural(list.length, "post")}</span>
        </button>
        {list.length === 0 ? (
          <span className="pl-wd__empty">No posts<br />planned</span>
        ) : (
          <div className="pl-wd__posts">
            {list.map((p) => {
              const ch = CHANNEL_BY_ID[p.ch];
              return (
                <div key={p.id} className="pl-wp" title={`${ch.name}, ${STATUS_STYLE[p.st].label}, ${p.title} at ${p.time}`}>
                  <span className="pl-wp__top">
                    <Glyph g={ch.g} size={28} />
                    <span className="pl-wp__time">{p.time}</span>
                    <Thumb post={p} className="pl-wp__thumb" />
                  </span>
                  <span className="pl-wp__title">{p.title}</span>
                  <Pill st={p.st} />
                </div>
              );
            })}
          </div>
        )}
        <span className="pl-wd__add" style={{ color: sel ? "var(--ink)" : "var(--muted)" }}>
          <Icon name="plus" size={16} strokeWidth={2} />
          Add post
        </span>
      </div>,
    );
  }

  return (
    <section className="pl-week" aria-label={label}>
      <div ref={box} tabIndex={0} role="region" aria-label="Week days, scrollable" className="pl-week__scroll">
        {days}
      </div>
    </section>
  );
}

/* ---------------- Feed ---------------- */

const FEED_KINDS = ["wide", "tall", "tall", "small", "small", "strip"] as const;
const SNIPS: Record<string, string> = {
  li: "Share how AI gives teams more focus and more room to be creative.",
  ig: "Bring the idea to life with a visual story for your followers.",
  fb: "A friendly update that starts the conversation with your community.",
  tt: "A short, punchy video that shows the idea in under 30 seconds.",
  blog: "A longer read that digs into the topic and helps people find you in search.",
  nl: "The monthly insights, delivered straight to your subscribers’ inbox.",
};
const kfmt = (n: number) => (n >= 1000 ? `${Math.round(n / 100) / 10}k` : String(n));

const HeartIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z" />
  </svg>
);
const CommentIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5h16v11H9l-5 4z" />
  </svg>
);
const ShareIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12v7h16v-7M12 3v12M8 7l4-4 4 4" />
  </svg>
);

export function FeedView({ posts, label }: { posts: Post[]; label: string }) {
  if (posts.length === 0) {
    return (
      <section className="pl-feed" aria-label={`${label} feed`}>
        <div className="pl-feed__empty">No posts planned for {label} yet.</div>
      </section>
    );
  }
  return (
    <section className="pl-feed" aria-label={`${label} feed`}>
      <div tabIndex={0} role="region" aria-label="Posts, scrollable" className="pl-feed__scroll">
        <div className="pl-feed__grid">
          {posts.map((p, i) => {
            const kind = FEED_KINDS[i % 6];
            const st = STATUS_STYLE[p.st];
            const ch = CHANNEL_BY_ID[p.ch];
            const likes = 420 + ((i * 1371 + p.date.getDate() * 211) % 5200);
            const isVideo = p.ch === "tt" || p.ch === "ig";
            const when = whenText(p);
            const meta =
              p.st === "pub" ? (
                <span className="pl-card__stats">
                  <span><HeartIcon />{kfmt(likes)}</span>
                  <span><CommentIcon />{kfmt(Math.round(likes / 11))}</span>
                  <span><ShareIcon />{kfmt(Math.round(likes / 7))}</span>
                </span>
              ) : (
                <span className="pl-card__when">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                  </svg>
                  {when}
                </span>
              );
            const status = (
              <span className="pl-status" style={{ background: st.bg, color: st.fg }}>
                <i className="pl-dot" style={{ background: st.dot, width: 6, height: 6 }} aria-hidden="true" />
                {st.label}
              </span>
            );
            const head = (
              <div className="pl-card__head">
                <Glyph g={ch.g} size={26} />
                <span className="pl-card__channel">{ch.name}</span>
                <span aria-hidden="true" className="pl-card__more">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h.01M12 12h.01M19 12h.01" />
                  </svg>
                </span>
              </div>
            );
            const media = (cls: string) => (
              <span className={cls} style={{ background: thumbBg(p) }}>
                {isVideo && (
                  <span aria-hidden="true" className="pl-play">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                )}
              </span>
            );
            const aria = `${ch.name}, ${st.label}, ${p.title}`;

            if (kind === "wide")
              return (
                <article key={p.id} aria-label={aria} className="pl-card pl-card--wide">
                  <div className="pl-card__col">
                    {head}
                    <span className="pl-card__title pl-card__title--xl">{p.title}</span>
                    <span className="pl-card__snippet">{SNIPS[p.ch]}</span>
                    <span style={{ flex: 1 }} />
                    {meta}
                    {status}
                  </div>
                  {media("pl-media pl-media--side")}
                </article>
              );
            if (kind === "tall")
              return (
                <article key={p.id} aria-label={aria} className="pl-card pl-card--tall">
                  {head}
                  {media("pl-media pl-media--fill")}
                  <span className="pl-card__title">{p.title}</span>
                  {meta}
                  {status}
                </article>
              );
            if (kind === "small")
              return (
                <article key={p.id} aria-label={aria} className="pl-card">
                  {head}
                  <span className="pl-card__title">{p.title}</span>
                  <span style={{ flex: 1 }} />
                  {meta}
                  {status}
                </article>
              );
            return (
              <article key={p.id} aria-label={aria} className="pl-card pl-card--strip">
                <div className="pl-card__col" style={{ gap: 8 }}>
                  {head}
                  <span className="pl-card__title pl-card__title--lg">{p.title}</span>
                  <span style={{ flex: 1 }} />
                  {meta}
                </div>
                <div className="pl-card__aside">
                  {media("pl-media pl-media--thumb")}
                  {status}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Loading skeletons ---------------- */

const Sk = ({ w, h, r, style }: { w?: number | string; h: number; r?: number; style?: React.CSSProperties }) => (
  <span className="sk" style={{ display: "block", width: w ?? "100%", height: h, borderRadius: r ?? 8, flex: "none", ...style }} />
);

export function MonthSkeleton({ yr, mon, today }: { yr: number; mon: number; today: Date }) {
  const lead = (new Date(yr, mon, 1).getDay() + 6) % 7;
  return (
    <section className="pl-cal" aria-label="Loading calendar" aria-busy="true">
      <div className="pl-cal__scroll">
        <div className="pl-cal__grid">
          {DOW_UPPER.map((d) => (
            <span key={d} className="pl-cal__dow">{d}</span>
          ))}
          {Array.from({ length: 42 }, (_, i) => {
            const date = new Date(yr, mon, 1 - lead + i);
            const inMonth = date.getMonth() === mon;
            const chips = inMonth ? [0, 2, 0, 1, 0, 0, 1][(i * 5) % 7] : 0; // a varied, stable pattern
            return (
              <div key={i} className={`pl-day${sameDay(date, today) ? " pl-day--today" : ""}${inMonth ? "" : " pl-day--out"}`} aria-hidden="true">
                <span className="pl-day__n">{date.getDate()}</span>
                {Array.from({ length: chips }, (_, k) => (
                  <Sk key={k} h={58} r={10} />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function YearSkeleton({ year }: { year: number }) {
  return (
    <section className="pl-year" aria-label={`Loading ${year}`} aria-busy="true">
      <div className="pl-year__grid">
        {MONTHS.map((name, mi) => (
          <div key={name} className="pl-ym" aria-hidden="true">
            <div className="pl-ym__head">
              <span className="pl-ym__name" style={{ pointerEvents: "none" }}>{name}</span>
              <Sk w={52} h={20} r={999} />
            </div>
            <div className="pl-ym__list">
              {Array.from({ length: 2 + (mi % 3) }, (_, k) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Sk w={18} h={14} r={5} />
                  <Sk w={18} h={18} r={999} />
                  <Sk h={12} style={{ flex: 1, width: "auto" }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WeekSkeleton({ origin, rs, today }: { origin: Date; rs: number; today: Date }) {
  return (
    <section className="pl-week" aria-label="Loading week" aria-busy="true">
      <div className="pl-week__scroll">
        {Array.from({ length: 7 }, (_, k) => {
          const dt = addDays(origin, rs + k);
          const isToday = sameDay(dt, today);
          return (
            <div key={k} className={`pl-wd${isToday ? " pl-wd--today" : ""}`} aria-hidden="true">
              <div className="pl-wd__head" style={{ pointerEvents: "none" }}>
                <span className="pl-wd__dow">{DOW_UPPER[(dt.getDay() + 6) % 7]}</span>
                <span className="pl-wd__num" style={{ background: isToday ? "var(--brand)" : "transparent" }}>{dt.getDate()}</span>
                <Sk w={58} h={18} r={999} />
              </div>
              <div className="pl-wd__posts">
                {Array.from({ length: k % 3 === 1 ? 2 : 1 }, (_, j) => (
                  <Sk key={j} h={92} r={12} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function FeedSkeleton() {
  const kinds = ["wide", "tall", "tall", "small", "small", "strip"] as const;
  return (
    <section className="pl-feed" aria-label="Loading feed" aria-busy="true">
      <div className="pl-feed__scroll">
        <div className="pl-feed__grid">
          {kinds.map((kind, i) => {
            const head = (
              <div className="pl-card__head">
                <Sk w={26} h={26} r={999} />
                <Sk w={80} h={12} />
              </div>
            );
            const lines = (
              <>
                <Sk h={14} />
                <Sk h={14} w="70%" />
              </>
            );
            if (kind === "wide")
              return (
                <article key={i} className="pl-card pl-card--wide" aria-hidden="true">
                  <div className="pl-card__col">
                    {head}
                    {lines}
                    <Sk h={12} w="85%" />
                    <span style={{ flex: 1 }} />
                    <Sk w={110} h={14} />
                    <Sk w={84} h={24} r={999} />
                  </div>
                  <Sk w="42%" h={170} r={14} style={{ alignSelf: "stretch", height: "auto", minHeight: 150 }} />
                </article>
              );
            if (kind === "tall")
              return (
                <article key={i} className="pl-card pl-card--tall" aria-hidden="true">
                  {head}
                  <Sk h={170} r={14} style={{ flex: 1, minHeight: 120 }} />
                  {lines}
                  <Sk w={110} h={14} />
                  <Sk w={84} h={24} r={999} />
                </article>
              );
            if (kind === "small")
              return (
                <article key={i} className="pl-card" aria-hidden="true">
                  {head}
                  {lines}
                  <span style={{ flex: 1 }} />
                  <Sk w={110} h={14} />
                  <Sk w={84} h={24} r={999} />
                </article>
              );
            return (
              <article key={i} className="pl-card pl-card--strip" aria-hidden="true">
                <div className="pl-card__col" style={{ gap: 8 }}>
                  {head}
                  {lines}
                  <span style={{ flex: 1 }} />
                  <Sk w={110} h={14} />
                </div>
                <div className="pl-card__aside">
                  <Sk w={72} h={72} r={12} />
                  <Sk w={84} h={24} r={999} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
