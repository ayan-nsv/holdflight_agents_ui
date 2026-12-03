"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import { useAgents, type Agents } from "@/lib/agents";
import { useCountIn } from "./useCountIn";

const PERIODS = [
  ["7", "7 days"],
  ["30", "30 days"],
  ["90", "90 days"],
  ["year", "Year"],
] as const;

type Need = keyof Agents | undefined;

const KPIS: { label: string; value: string; delta: string; good?: boolean; icon: IconName; href: string; need?: Need; static?: boolean }[] = [
  { label: "Posts published", value: "5", delta: "+2 vs. last period", good: true, icon: "check", href: "/planner" },
  { label: "Scheduled", value: "6", delta: "Next: Thu 08:00", icon: "clock", href: "/planner", static: true },
  { label: "Calls answered", value: "59", delta: "+18%", good: true, icon: "phone", href: "/phone-ai", need: "phone" },
  { label: "Meetings booked", value: "38", delta: "64% of calls", icon: "calendar", href: "/phone-ai", need: "phone" },
  { label: "Chat conversations", value: "214", delta: "+31%", good: true, icon: "chat", href: "/chat-ai", need: "chat" },
  { label: "Leads from ads", value: "46", delta: "83 kr per lead", icon: "adsSmall", href: "/ads", need: "ads" },
  { label: "AI visibility score", value: "42", delta: "+6 pts", good: true, icon: "seo", href: "/seo", need: "seo" },
];

const PUBS: [string, number, number][] = [
  ["Jun", 6, 0],
  ["Jul", 7, 0],
  ["Aug", 9, 0],
  ["Sep", 11, 0],
  ["Oct", 12, 0],
  ["Nov", 5, 6],
];
const CALLS = [4, 6, 5, 8, 7, 9, 10, 10];
const MEETS = [2, 4, 3, 5, 5, 6, 6, 7];
const CHANNELS: [string, number, string][] = [
  ["LinkedIn", 4, "#223439"],
  ["Instagram", 3, "#16A34A"],
  ["Facebook", 3, "#6DFF8E"],
  ["TikTok", 3, "#9FB3B0"],
  ["Blog", 1, "#D97706"],
  ["Newsletter", 1, "#F5D08A"],
];
const USAGE = [
  { label: "Brand images", value: "3 of 50", pct: 6, color: "#223439" },
  { label: "Knowledge documents", value: "0 of 100", pct: 0, color: "#223439" },
  { label: "Products in catalog", value: "7", pct: 35, color: "#223439" },
  { label: "Storage", value: "48 MB of 5 GB", pct: 1, color: "#223439" },
  { label: "AI credits this month", value: "1 240 of 5 000", pct: 25, color: "#16A34A" },
];
const SETUP: { label: string; note: string; done: boolean; href: string; need?: Need }[] = [
  { label: "Brand profile", note: "Done", done: true, href: "/settings#business" },
  { label: "Products added", note: "7", done: true, href: "/settings#business" },
  { label: "Monthly theme set", note: "Nov", done: true, href: "/planner" },
  { label: "Social accounts connected", note: "1 of 4", done: false, href: "/settings" },
  { label: "Phone number linked", note: "", done: false, href: "/phone-ai", need: "phone" },
  { label: "Chatbot installed on site", note: "", done: false, href: "/chat-ai", need: "chat" },
];
const ATTENTION: { title: string; sub: string; cta: string; href: string; dot: string; need?: Need }[] = [
  { title: "4 drafts waiting for review", sub: "Instagram, TikTok, Newsletter, LinkedIn", cta: "Review", href: "/planner", dot: "#8A9A98" },
  { title: "December has no theme", sub: "Needed to generate the month", cta: "Choose", href: "/planner", dot: "#D97706" },
  { title: "Phone AI has no number", sub: "Callers can’t reach the agent yet", cta: "Link number", href: "/phone-ai", dot: "#B42318", need: "phone" },
  { title: "3 SEO issues found", sub: "Missing meta descriptions on 3 pages", cta: "Fix", href: "/seo", dot: "#D97706", need: "seo" },
];
const UPCOMING = [
  { wd: "THU", d: "12", title: "The possibilities of AI at work", meta: "Blog · 08:00 · Scheduled" },
  { wd: "FRI", d: "13", title: "Small steps, big impact", meta: "Instagram · 15:30 · Draft" },
  { wd: "MON", d: "16", title: "From ideas to impact", meta: "LinkedIn · 09:00 · Scheduled" },
];
const AEO: [string, number][] = [
  ["ChatGPT", 12],
  ["Google AI Overviews", 9],
  ["Perplexity", 7],
  ["Gemini", 4],
];

const fmt = (n: number, spaced: boolean) => (spaced ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(n));

// Counts up the first number in a string ("1 240 of 5 000" → only 1 240 animates).
const countUp = (str: string, e: number) =>
  str.replace(/\d{1,3}(?: \d{3})+|\d+/, (m) => fmt(Math.round(Number(m.replace(/ /g, "")) * e), m.includes(" ")));

function joinList(parts: string[]) {
  return parts.join(", ").replace(/, ([^,]*)$/, " and $1");
}

export function OverviewDashboard() {
  const [period, setPeriod] = useState<(typeof PERIODS)[number][0]>("30");
  const { t: e, replay } = useCountIn();
  const ag = useAgents();

  const kpis = KPIS.filter((k) => !k.need || ag[k.need]);
  const setup = SETUP.filter((s) => !s.need || ag[s.need]);
  const attention = ATTENTION.filter((a) => !a.need || ag[a.need]);
  const setupDone = (setup.filter((s) => s.done).length / setup.length) * 100;

  const subtitle = `Here’s how ${joinList(["your marketing", ...(ag.phone ? ["your phone agent"] : []), ...(ag.chat ? ["your chatbot"] : []), ...(ag.ads ? ["your ads"] : [])])} are doing.`;

  // Bar chart
  const maxBar = 14;
  const barH = 170;

  // Line chart: draws in from the y-axis to the right as e goes 0 → 1.
  const X = (i: number) => 50 + i * 70;
  const Y = (v: number) => 200 - v * 15;
  const reach = e * (CALLS.length - 1);
  const drawn = (vals: number[]) => {
    const pts: string[] = [];
    for (let i = 0; i < vals.length; i++) {
      if (i <= reach) pts.push(`${X(i)},${Y(vals[i])}`);
      else {
        const f = reach - (i - 1);
        if (f > 0) {
          pts.push(
            `${(X(i - 1) + f * (X(i) - X(i - 1))).toFixed(1)},${(Y(vals[i - 1]) + f * (Y(vals[i]) - Y(vals[i - 1]))).toFixed(1)}`,
          );
        }
        break;
      }
    }
    if (pts.length === 1) pts.push(pts[0]);
    return pts.join(" ");
  };

  // Donut: the ring sweeps around once, each slice filling in turn.
  const total = CHANNELS.reduce((a, c) => a + c[1], 0);
  const CIRC = 2 * Math.PI * 60;
  let acc = 0;
  const donut = CHANNELS.map(([name, n, color]) => {
    const len = (n / total) * CIRC;
    const shown = Math.max(0, Math.min(len, e * CIRC - acc) - 2);
    const d = { name, n, color, dash: `${shown.toFixed(1)} ${(CIRC - shown).toFixed(1)}`, offset: (-acc).toFixed(1) };
    acc += len;
    return d;
  });

  return (
    <div className="page">
      <header className="page__head">
        <div className="page__title-wrap">
          <span className="eyebrow">Overview · Holdflight</span>
          <h1 className="page__title">Good morning, Robin</h1>
          <p className="page__sub">{subtitle}</p>
        </div>
        <div className="segmented" role="group" aria-label="Period">
          {PERIODS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={period === id}
              onClick={() => {
                setPeriod(id);
                replay();
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="kpis">
        {kpis.map((k) => (
          <Link key={k.label} href={k.href} className="kpi">
            <span className="kpi__top">
              {k.label}
              <span className="kpi__icon">
                <Icon name={k.icon} size={15} strokeWidth={1.9} />
              </span>
            </span>
            <span className="kpi__value">{countUp(k.value, e)}</span>
            <span className="kpi__delta" style={{ color: k.good ? "var(--link)" : "var(--muted)" }}>
              {k.static ? k.delta : countUp(k.delta, e)}
            </span>
          </Link>
        ))}
      </div>

      <div className="grid grid--2">
        <section className="card">
          <div className="card__head">
            <h2 className="card__title">Content per month</h2>
            <span className="legend">
              <span><i className="swatch" style={{ background: "#223439" }} />Published</span>
              <span><i className="swatch" style={{ background: "#6DFF8E" }} />Scheduled</span>
            </span>
          </div>
          <div className="bars" role="img" aria-label="Bar chart of published and scheduled posts, June to November">
            {PUBS.map(([m, p, sc]) => (
              <div key={m} className="bars__col">
                <span className="bars__total">{Math.round((p + sc) * e)}</span>
                <div className="bars__stack">
                  <span style={{ display: "block", height: `${((sc / maxBar) * barH * e).toFixed(1)}px`, background: "#6DFF8E" }} />
                  <span style={{ display: "block", height: `${((p / maxBar) * barH * e).toFixed(1)}px`, background: "#223439" }} />
                </div>
              </div>
            ))}
          </div>
          <div className="bars__labels">
            {PUBS.map(([m]) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </section>

        {ag.phone && (
          <section className="card">
            <div className="card__head">
              <h2 className="card__title">Phone AI · last 8 weeks</h2>
              <span className="legend">
                <span><i className="swatch swatch--line" style={{ background: "#223439" }} />Calls</span>
                <span><i className="swatch swatch--line" style={{ background: "#16A34A" }} />Meetings booked</span>
              </span>
            </div>
            <svg viewBox="0 0 560 230" role="img" aria-label="Line chart: calls and meetings booked per week" style={{ width: "100%", height: "auto", display: "block" }}>
              <line x1="30" y1="200" x2="550" y2="200" stroke="#E3E9E7" />
              <line x1="30" y1="140" x2="550" y2="140" stroke="#F0F3F2" />
              <line x1="30" y1="80" x2="550" y2="80" stroke="#F0F3F2" />
              <line x1="30" y1="20" x2="550" y2="20" stroke="#F0F3F2" />
              {[["0", 204], ["4", 144], ["8", 84], ["12", 24]].map(([l, y]) => (
                <text key={l} x="22" y={y} textAnchor="end" fontSize="11" fill="#5A6B69">{l}</text>
              ))}
              <polyline points={drawn(CALLS)} fill="none" stroke="#223439" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
              <polyline points={drawn(MEETS)} fill="none" stroke="#16A34A" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
              {CALLS.map((v, i) => {
                const r = i <= reach + 0.001 ? 4 : 0;
                return (
                  <g key={i}>
                    <circle cx={X(i)} cy={Y(v)} r={r} fill="#223439" />
                    <circle cx={X(i)} cy={Y(MEETS[i])} r={r} fill="#16A34A" />
                    <text x={X(i)} y="222" textAnchor="middle" fontSize="11" fill="#5A6B69">W{39 + i}</text>
                  </g>
                );
              })}
            </svg>
          </section>
        )}
      </div>

      <div className="grid grid--3">
        <section className="card">
          <h2 className="card__title">Content by channel · Nov</h2>
          <div className="donut">
            <div className="donut__ring">
              <svg viewBox="0 0 160 160" role="img" aria-label="Donut chart of November posts by channel">
                {donut.map((d) => (
                  <circle key={d.name} cx="80" cy="80" r="60" fill="none" stroke={d.color} strokeWidth="22" strokeDasharray={d.dash} strokeDashoffset={d.offset} />
                ))}
              </svg>
              <span className="donut__center">
                <span className="donut__total">{Math.round(total * e)}</span>
                <span className="donut__caption">posts</span>
              </span>
            </div>
            <div className="donut__legend">
              {donut.map((d) => (
                <div key={d.name}>
                  <span><i className="swatch" style={{ background: d.color }} />{d.name}</span>
                  <b>{Math.round(d.n * e)}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="card__title">Library &amp; usage</h2>
          {USAGE.map((u) => (
            <div key={u.label} className="meter-row">
              <span className="meter-row__top">
                <span>{u.label}</span>
                <span>{countUp(u.value, e)}</span>
              </span>
              <span className="track">
                <span style={{ width: `${(u.pct * e).toFixed(2)}%`, background: u.color }} />
              </span>
            </div>
          ))}
        </section>

        <section className="card card--dark">
          <div className="card__head" style={{ flexWrap: "nowrap" }}>
            <h2 className="card__title">Setup progress</h2>
            <span className="setup__pct">{Math.round(setupDone * e)}%</span>
          </div>
          <span className="track">
            <span style={{ width: `${(setupDone * e).toFixed(2)}%`, background: "var(--brand)" }} />
          </span>
          {setup.map((s) => (
            <Link key={s.label} href={s.href} className="setup__row">
              {s.done ? (
                <span className="setup__dot setup__dot--done">
                  <Icon name="check" size={11} strokeWidth={3.2} />
                </span>
              ) : (
                <span className="setup__dot" />
              )}
              <span style={{ flex: 1 }}>{s.label}</span>
              <small>{countUp(s.note, e)}</small>
            </Link>
          ))}
        </section>
      </div>

      <div className="grid grid--3">
        <section className="card card--list">
          <h2 className="card__title card__title--tight">Needs your attention</h2>
          {attention.map((a) => (
            <div key={a.title} className="row">
              <span className="row__dot" style={{ background: a.dot }} />
              <span className="row__text">
                <span className="row__title">{a.title}</span>
                <span className="row__sub">{a.sub}</span>
              </span>
              <Link href={a.href} className="card__link">{a.cta} →</Link>
            </div>
          ))}
        </section>

        <section className="card card--list">
          <h2 className="card__title card__title--tight">Coming up this week</h2>
          {UPCOMING.map((u) => (
            <div key={u.title} className="row">
              <span className="date-chip">
                <small>{u.wd}</small>
                <b>{u.d}</b>
              </span>
              <span className="row__text">
                <span className="row__title row__title--clip">{u.title}</span>
                <span className="row__sub">{u.meta}</span>
              </span>
            </div>
          ))}
        </section>

        {ag.seo && (
          <section className="card" style={{ gap: 12 }}>
            <div className="card__head" style={{ flexWrap: "nowrap" }}>
              <h2 className="card__title">AI answer visibility</h2>
              <Link href="/seo" className="card__link">SEO/AEO →</Link>
            </div>
            <span className="card__note">Times Holdflight was mentioned in AI answers to tracked questions</span>
            {AEO.map(([name, n]) => (
              <div key={name} className="aeo">
                <span>{name}</span>
                <span className="track" style={{ height: 10 }}>
                  <span style={{ width: `${((n / 14) * 100 * e).toFixed(2)}%`, background: "#223439" }} />
                </span>
                <b>{Math.round(n * e)}</b>
              </div>
            ))}
          </section>
        )}
      </div>

      <p className="footnote">Example data for the prototype.</p>
    </div>
  );
}
