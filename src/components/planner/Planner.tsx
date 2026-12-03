"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { useActiveCompanyId } from "@/lib/companies";
import { CreatePostDialog } from "./CreatePostDialog";
import { BulkDialog, type Plan, type StartAs } from "./BulkDialog";
import { ThemePanel } from "./ThemePanel";
import { FeedSkeleton, FeedView, MonthSkeleton, MonthView, WeekSkeleton, WeekView, YearSkeleton, YearView } from "./views";
import { fetchPlannerPosts } from "./posts";
import {
  CHANNELS,
  IDEA_POOL,
  MONTHS,
  MONTHS_SHORT,
  addDays,
  daysBetween,
  inRange,
  mondayOf,
  sortPosts,
  startOfDay,
  type ChannelId,
  type Post,
  type Status,
  type View,
} from "./data";

const VIEWS: [View, string][] = [
  ["year", "Year"],
  ["month", "Month"],
  ["week", "Week"],
  ["feed", "Feed"],
];

const monthName = (d: Date) => MONTHS[d.getMonth()];

export function Planner() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const origin = useMemo(() => mondayOf(today), [today]); // week view: offset 0 = Monday of this week
  const todayOff = daysBetween(origin, today);

  const companyId = useActiveCompanyId();
  const [fetched, setFetched] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [pending, setPending] = useState<ChannelId[]>([]);

  const [view, setView] = useState<View>("month");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [chans, setChans] = useState<Record<ChannelId, boolean>>({ li: true, ig: true, fb: true, tt: true, blog: true, nl: true });
  const [bulkOpen, setBulkOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [plan, setPlanState] = useState<Plan>({ li: 2, ig: 2, fb: 1, tt: 1, blog: 0, nl: 0 });
  const [startAs, setStartAs] = useState<StartAs>("draft");
  const [generated, setGenerated] = useState<Post[]>([]);
  const [toast, setToast] = useState<{ count: number; startAs: StartAs; month: string; msg?: string } | null>(null);
  const [ideaCount, setIdeaCount] = useState(3);
  const [mo, setMo] = useState(0); // months from the current month
  const [slide, setSlide] = useState(0);
  const [yrOff, setYrOff] = useState(0); // years from the current year
  const [rs, setRs] = useState(0); // week view: first day of the highlighted range (offset from `origin`)
  const [selD, setSelD] = useState<number | null>(null);

  // Load the active company's posts (Instagram + Facebook + LinkedIn). Reloads when the company changes.
  useEffect(() => {
    if (!companyId) return;
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    setGenerated([]);
    setPending([]);
    fetchPlannerPosts(companyId, (posts, left) => {
      if (cancelled) return;
      setFetched(posts);
      setPending(left);
      if (posts.length || left.length === 0) setLoading(false); // show what has arrived; the rest keeps loading
    })
      .then((posts) => {
        if (cancelled) return;
        setFetched(posts);
        // If nothing is scheduled in the current month, open the month with the post nearest to today.
        const now = new Date();
        const inThisMonth = posts.some((p) => p.date.getFullYear() === now.getFullYear() && p.date.getMonth() === now.getMonth());
        if (posts.length && !inThisMonth) {
          const near = posts.reduce((a, b) => (Math.abs(b.date.getTime() - now.getTime()) < Math.abs(a.date.getTime() - now.getTime()) ? b : a));
          setSlide(0);
          setMo((near.date.getFullYear() - now.getFullYear()) * 12 + near.date.getMonth() - now.getMonth());
        }
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setFetched([]);
        setLoadError(true);
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [companyId]);

  const all = useMemo(() => sortPosts([...fetched, ...generated]), [fetched, generated]);

  // ---- Where we are in time ----
  const mIdx = today.getMonth() + mo;
  const yr = today.getFullYear() + Math.floor(mIdx / 12);
  const mon = ((mIdx % 12) + 12) % 12;
  const monthLabel = `${MONTHS[mon]} ${yr}`;
  const year = today.getFullYear() + yrOff;

  const wkSel = selD != null ? selD : todayOff >= rs && todayOff <= rs + 6 ? todayOff : rs + 3;
  const wkStart = addDays(origin, rs);
  const wkEnd = addDays(origin, rs + 6);
  const wkLabel =
    wkStart.getFullYear() === wkEnd.getFullYear()
      ? `${monthName(wkStart)} ${wkStart.getDate()} – ${monthName(wkEnd)} ${wkEnd.getDate()}, ${wkEnd.getFullYear()}`
      : `${monthName(wkStart)} ${wkStart.getDate()}, ${wkStart.getFullYear()} – ${monthName(wkEnd)} ${wkEnd.getDate()}, ${wkEnd.getFullYear()}`;
  const navLabel = view === "week" ? wkLabel : monthLabel;

  // ---- Filtering: channel → timeframe (set by the view) → status ----
  // `label` range = what the header shows (and what the status counts cover).
  // `render` range = what the view draws (the month grid also shows days of the neighbouring months).
  const monthFirst = new Date(yr, mon, 1);
  const monthLast = new Date(yr, mon + 1, 0);
  const lead = (monthFirst.getDay() + 6) % 7;
  const [labelRange, renderRange] = useMemo((): [[Date, Date], [Date, Date]] => {
    switch (view) {
      case "year": { const r: [Date, Date] = [new Date(year, 0, 1), new Date(year, 11, 31)]; return [r, r]; }
      case "week": return [[wkStart, wkEnd], [addDays(origin, rs - 28), addDays(origin, rs + 34)]];
      case "feed": return [[monthFirst, monthLast], [monthFirst, monthLast]];
      default: return [[monthFirst, monthLast], [addDays(monthFirst, -lead), addDays(monthFirst, 41 - lead)]];
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, year, yr, mon, rs, origin]);

  const chanVisible = useMemo(() => all.filter((p) => chans[p.ch]), [all, chans]);
  const scoped = useMemo(() => chanVisible.filter((p) => inRange(p.date, labelRange[0], labelRange[1])), [chanVisible, labelRange]);
  const count = (s: Status) => scoped.filter((p) => p.st === s).length;
  const visible = useMemo(
    () => chanVisible.filter((p) => (status === "all" || p.st === status) && inRange(p.date, renderRange[0], renderRange[1])),
    [chanVisible, status, renderRange],
  );
  const monthPosts = useMemo(() => chanVisible.filter((p) => inRange(p.date, monthFirst, monthLast)), [chanVisible, yr, mon]); // eslint-disable-line react-hooks/exhaustive-deps
  const upcoming = useMemo(() => chanVisible.filter((p) => p.date > new Date()).slice(0, 4), [chanVisible]);

  function changeView(id: View) {
    setView(id);
    if (id === "year") setYrOff(Math.floor((today.getMonth() + mo) / 12));
    if (id === "week") {
      setRs(0);
      setSelD(null);
    }
  }
  function prev() {
    if (view === "week") { setRs((r) => r - 7); setSelD(null); }
    else { setSlide(-1); setMo((m) => m - 1); }
  }
  function next() {
    if (view === "week") { setRs((r) => r + 7); setSelD(null); }
    else { setSlide(1); setMo((m) => m + 1); }
  }
  function pickDay(off: number) {
    if (off < rs || off > rs + 6) { setSelD(off); setRs(off - 3); }
    else setSelD(off);
  }

  function setPlan(id: ChannelId, v: number) {
    setPlanState((p) => ({ ...p, [id]: Math.max(0, Math.min(8, v)) }));
  }

  // "Generate whole month" fills the month on screen (or this month if that one has passed).
  const genMonth = mo >= 0 ? new Date(yr, mon, 1) : new Date(today.getFullYear(), today.getMonth(), 1);
  const genDays = useMemo(() => {
    const dim = new Date(genMonth.getFullYear(), genMonth.getMonth() + 1, 0).getDate();
    const taken = new Set(all.map((p) => `${p.date.getFullYear()}-${p.date.getMonth()}-${p.date.getDate()}`));
    const days: Date[] = [];
    for (let d = 1; d <= dim; d++) {
      const dt = new Date(genMonth.getFullYear(), genMonth.getMonth(), d);
      if (dt > today) days.push(dt);
    }
    const free = days.filter((dt) => !taken.has(`${dt.getFullYear()}-${dt.getMonth()}-${dt.getDate()}`));
    return { free: free.length ? free : days, all: days };
  }, [all, genMonth.getFullYear(), genMonth.getMonth(), today]); // eslint-disable-line react-hooks/exhaustive-deps
  const genName = `${MONTHS[genMonth.getMonth()]} ${genMonth.getFullYear()}`;
  const genRange = genDays.all.length
    ? `${MONTHS_SHORT[genMonth.getMonth()]} ${genDays.all[0].getDate()} and ${MONTHS_SHORT[genMonth.getMonth()]} ${genDays.all[genDays.all.length - 1].getDate()}`
    : "no days left";

  function runBulk() {
    const total = CHANNELS.reduce((a, c) => a + plan[c.id], 0);
    if (total === 0 || genDays.free.length === 0) return;
    // Round-robin channels so posts alternate instead of clumping.
    const queue: typeof CHANNELS = [];
    let left = true, round = 0;
    while (left) {
      left = false;
      CHANNELS.forEach((c) => { if (plan[c.id] > round) { queue.push(c); left = true; } });
      round++;
    }
    const slots = genDays.free;
    const stamp = Date.now();
    const gen: Post[] = queue.map((c, i) => {
      const day = slots[Math.floor((i * slots.length) / queue.length)];
      const [h, m] = c.time.split(":").map(Number);
      return {
        id: `gen-${stamp}-${i}`,
        date: new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m),
        ch: c.id,
        title: IDEA_POOL[i % IDEA_POOL.length],
        time: c.time,
        st: startAs,
        isNew: true,
        img: (i + 1) % 3,
      };
    });
    setGenerated((g) => g.concat(gen));
    setBulkOpen(false);
    setToast({ count: gen.length, startAs, month: MONTHS[genMonth.getMonth()] });
    setStatus("all");
  }

  const statusChips: ["all" | Status, string, string, number][] = [
    ["all", "All", "#6DFF8E", scoped.length],
    ["draft", "Draft", "#8A9A98", count("draft")],
    ["sched", "Scheduled", "#D97706", count("sched")],
    ["pub", "Published", "#16A34A", count("pub")],
  ];

  const ideas = IDEA_POOL.slice(0, ideaCount);

  return (
    <div className="pl">
      <header className="pl__head">
        <h1 className="page__title">Content planner</h1>
        <p className="page__sub">Plan, create and publish AI-powered content for your channels.</p>
      </header>

      <div className="pl__channels">
        <span className="pl__channels-label">Channels</span>
        {CHANNELS.map((c) => (
          <button
            key={c.id}
            type="button"
            className="pl-ch"
            aria-pressed={chans[c.id]}
            onClick={() => setChans((s) => ({ ...s, [c.id]: !s[c.id] }))}
          >
            <span className="pl-ch__g">{c.g}</span>
            {c.name}
            {chans[c.id] && <Icon name="check" size={14} strokeWidth={2.6} />}
          </button>
        ))}
      </div>

      <div className="pl__bar">
        <div className="pl__nav">
          {view === "year" ? (
            <>
              <button type="button" className="pl-sq" aria-label="Previous year" onClick={() => setYrOff(yrOff - 1)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" className="pl-sq" aria-label="Next year" onClick={() => setYrOff(yrOff + 1)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
              <h2 className="pl__nav-label" style={{ minWidth: 70 }} aria-live="polite">{year}</h2>
            </>
          ) : (
            <>
              <button type="button" className="pl-sq" aria-label={view === "week" ? "Previous week" : "Previous month"} onClick={prev}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" className="pl-sq" aria-label={view === "week" ? "Next week" : "Next month"} onClick={next}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
              <span className="pl__nav-label" style={{ minWidth: 190 }} aria-live="polite">{navLabel}</span>
            </>
          )}
        </div>
        <div className="pl__actions">
          <div className="segmented segmented--sm" role="group" aria-label="View">
            {VIEWS.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => changeView(id)}>
                {label}
              </button>
            ))}
          </div>
          <button type="button" className="pl-btn pl-btn--brand" onClick={() => setBulkOpen(true)}>
            <Icon name="sparkle" size={16} strokeWidth={2} />
            Generate whole month
          </button>
          <button type="button" className="pl-btn pl-btn--dark" aria-haspopup="dialog" onClick={() => setCreateOpen(true)}>
            <Icon name="plus" size={16} strokeWidth={2} />
            Create post
          </button>
        </div>
      </div>

      <div role="group" aria-label="Status" className="pl__status">
        {statusChips.map(([id, label, dot, n]) => (
          <button key={id} type="button" className="pl-st" aria-pressed={status === id} onClick={() => setStatus(id)}>
            <span className="pl-dot" style={{ background: dot, width: 8, height: 8 }} />
            {label} ({n})
          </button>
        ))}
      </div>

      {loading && <span role="status" className="sr-only">Loading posts…</span>}
      {!loading && pending.length > 0 && (
        <div role="status" className="pl-note pl-note--info">Still loading {pending.map((c) => CHANNELS.find((x) => x.id === c)?.name).join(", ")} posts…</div>
      )}
      {!loading && loadError && <div role="alert" className="pl-note">We couldn’t load this company’s posts. Switch company or reload to try again.</div>}

      {toast && (
        <div role="status" className="pl-toast">
          <span className="pl-toast__msg">
            <span className="pl-toast__tick"><Icon name="check" size={13} strokeWidth={3} /></span>
            {toast.msg ?? `${toast.count} posts created for ${toast.month}${toast.startAs === "draft" ? " as drafts — they’re outlined in green." : " and scheduled — they’re outlined in green."}`}
          </span>
          <span className="pl-toast__actions">
            <button type="button" onClick={() => { setGenerated([]); setToast(null); }}>Undo</button>
            <button type="button" className="pl-toast__ok" onClick={() => setToast(null)}>Got it</button>
          </span>
        </div>
      )}

      <div className="pl__body">
        {loading ? (
          <>
            {view === "year" && <YearSkeleton year={year} />}
            {view === "feed" && <FeedSkeleton />}
            {view === "week" && <WeekSkeleton origin={origin} rs={rs} today={today} />}
            {view === "month" && <MonthSkeleton yr={yr} mon={mon} today={today} />}
          </>
        ) : (
          <>
            {view === "year" && <YearView year={year} curMonth={year === today.getFullYear() ? today.getMonth() : null} posts={visible} onOpen={(mi) => { setView("month"); setSlide(0); setMo((year - today.getFullYear()) * 12 + mi - today.getMonth()); }} />}
            {view === "feed" && <FeedView posts={visible} label={monthLabel} />}
            {view === "week" && <WeekView origin={origin} today={today} rs={rs} selected={wkSel} posts={visible} onPick={pickDay} label={navLabel} />}
            {view === "month" && <MonthView yr={yr} mon={mon} posts={visible} today={today} slide={slide} />}

          </>
        )}

        <ThemePanel all={monthPosts} monthShort={MONTHS_SHORT[mon]} upcoming={upcoming} ideas={ideas} canMore={ideaCount < IDEA_POOL.length} onMoreIdeas={() => setIdeaCount((n) => Math.min(IDEA_POOL.length, n + 1))} />
      </div>

      {createOpen && (
        <CreatePostDialog
          today={today}
          initialDate={addDays(today, 1)}
          onClose={() => setCreateOpen(false)}
          onCreate={(posts, st, msg) => {
            setGenerated((g) => g.concat(posts));
            setCreateOpen(false);
            setToast({ count: posts.length, startAs: st === "sched" ? "sched" : "draft", month: "", msg });
            setStatus("all");
            // Jump to the month of the new post so it is visible.
            const d = posts[0].date;
            setSlide(0);
            setMo((d.getFullYear() - today.getFullYear()) * 12 + d.getMonth() - today.getMonth());
          }}
        />
      )}

      {bulkOpen && (
        <BulkDialog plan={plan} setPlan={setPlan} startAs={startAs} setStartAs={setStartAs} onClose={() => setBulkOpen(false)} onRun={runBulk} monthName={genName} range={genRange} />
      )}
    </div>
  );
}
