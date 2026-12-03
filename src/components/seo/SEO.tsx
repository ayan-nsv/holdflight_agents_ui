"use client";

import Link from "next/link";
import { useState } from "react";
import { useCountIn } from "@/components/overview/useCountIn";
import {
  COMPARE, CUR, ISSUES, KEYWORDS, KPIS, LEVELS, OPPS, PAGES, PREV, PRIO, READINESS, SECS, SOURCES, STATUS, TECH_KPIS, X_LABELS, posStyle,
  type SecId,
} from "./seoData";

function Svg({ d, size = 14, sw = 2, stroke = "currentColor" }: { d: string; size?: number; sw?: number; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const D = {
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z",
  down: "M7 10l5 5 5-5",
  plus: "M12 5v14M5 12h14",
  out: "M7 17L17 7M8 7h9v9",
  up: "M7 17L17 7M9 7h8v8",
  refresh: "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  spark: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  chev: "M9 6l6 6-6 6",
};

const fmtN = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
function count(str: string, e: number) {
  return str.replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/, (m) => {
    const dec = (m.split(".")[1] ?? "").length;
    let out = (Number(m.replace(/,/g, "")) * e).toFixed(dec);
    if (m.includes(",")) {
      const p = out.split(".");
      p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      out = p.join(".");
    }
    return out;
  });
}

const X = (i: number) => 50 + i * (575 / 13);
const Y = (v: number) => 210 - (v - 500) * 0.12;

function Chart({ e }: { e: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const reach = e * (CUR.length - 1);
  const maxI = Math.max(0, Math.floor(reach + 0.001));
  const hi = hover == null ? null : Math.min(hover, maxI);

  const drawn = (vals: number[]) => {
    const pts: [number, number][] = [];
    for (let i = 0; i < vals.length; i++) {
      if (i <= reach) pts.push([X(i), Y(vals[i])]);
      else {
        const f = reach - (i - 1);
        if (f > 0) pts.push([X(i - 1) + f * (X(i) - X(i - 1)), Y(vals[i - 1]) + f * (Y(vals[i]) - Y(vals[i - 1]))]);
        break;
      }
    }
    if (pts.length === 1) pts.push(pts[0]);
    return pts;
  };
  const str = (pts: [number, number][]) => pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ");
  const cur = drawn(CUR);
  const curPts = str(cur);
  const area = `${curPts} ${cur[cur.length - 1][0].toFixed(1)},210 ${X(0).toFixed(1)},210`;

  const pick = (ev: React.PointerEvent<SVGSVGElement>) => {
    const r = ev.currentTarget.getBoundingClientRect();
    if (!r.width) return;
    const vx = ((ev.clientX - r.left) / r.width) * 640;
    setHover(Math.max(0, Math.min(maxI, Math.round((vx - X(0)) / (X(1) - X(0))))));
  };
  const key = (ev: React.KeyboardEvent) => {
    const c = hover == null ? maxI : hover;
    let n: number | null = null;
    if (ev.key === "ArrowLeft") n = Math.max(0, c - 1);
    else if (ev.key === "ArrowRight") n = Math.min(maxI, c + 1);
    else if (ev.key === "Home") n = 0;
    else if (ev.key === "End") n = maxI;
    else if (ev.key === "Escape") return setHover(null);
    if (n != null) { ev.preventDefault(); setHover(n); }
  };

  const delta = hi == null ? 0 : ((CUR[hi] - PREV[hi]) / PREV[hi]) * 100;
  return (
    <div className="seo-chart">
      <svg
        viewBox="0 0 640 250"
        role="img"
        tabIndex={0}
        aria-label="Line chart: organic clicks rising from about 1,000 to 1,900 per week, above the previous period. Use the left and right arrow keys to read each week."
        aria-describedby="seo-chart-tip"
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={() => setHover(null)}
        onKeyDown={key}
        onFocus={() => hover == null && setHover(maxI)}
        onBlur={() => setHover(null)}
      >
        {[210, 150, 90, 30].map((y, i) => <line key={y} x1="44" y1={y} x2="630" y2={y} stroke={i === 0 ? "#E3E9E7" : "#F0F3F2"} />)}
        {[["500", 214], ["1,000", 154], ["1,500", 94], ["2,000", 34]].map(([t, y]) => (
          <text key={t} x="36" y={y} textAnchor="end" fontSize="11" fill="#5A6B69">{t}</text>
        ))}
        <polygon points={area} fill="rgba(109,255,142,0.18)" />
        <polyline points={str(drawn(PREV))} fill="none" stroke="#9FB3B0" strokeWidth="2" strokeDasharray="5 5" />
        <polyline points={curPts} fill="none" stroke="#223439" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {X_LABELS.map(([t, i]) => <text key={t} x={X(i).toFixed(1)} y="236" textAnchor="middle" fontSize="11" fill="#5A6B69">{t}</text>)}
        {hi != null && (
          <g>
            <line x1={X(hi)} y1="24" x2={X(hi)} y2="210" stroke="#223439" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="3 4" />
            <circle cx={X(hi)} cy={Y(PREV[hi])} r="4.5" fill="#fff" stroke="#9FB3B0" strokeWidth="2.5" />
            <circle cx={X(hi)} cy={Y(CUR[hi])} r="11" fill="#6DFF8E" fillOpacity="0.35" />
            <circle cx={X(hi)} cy={Y(CUR[hi])} r="6" fill="#fff" stroke="#223439" strokeWidth="3" />
          </g>
        )}
      </svg>
      <div id="seo-chart-tip" role="status" aria-live="polite">
        {hi != null && (
          <div
            className="seo-tip"
            style={{ left: `${(X(hi) / 640) * 100}%`, top: `${(Y(CUR[hi]) / 250) * 100}%`, transform: `translate(${hi <= 1 ? "-12%" : hi >= 12 ? "-88%" : "-50%"}, calc(-100% - 16px))` }}
          >
            <span className="seo-tip__wk">WEEK {hi + 1} OF {CUR.length}</span>
            <span><i style={{ background: "#223439" }} />Current<strong>{fmtN(CUR[hi])} clicks</strong></span>
            <span><i style={{ background: "#9FB3B0" }} />Previous<strong>{fmtN(PREV[hi])}</strong></span>
            <span style={{ color: delta >= 0 ? "#127A3A" : "#B42318", fontWeight: 600 }}>{delta >= 0 ? "+" : ""}{delta.toFixed(1)}% vs previous period</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Pill({ bg, fg, children }: { bg: string; fg: string; children: React.ReactNode }) {
  return <span className="seo-pill" style={{ background: bg, color: fg }}>{children}</span>;
}
function Bar({ v, e, color = "#223439" }: { v: number; e: number; color?: string }) {
  return <span className="seo-bar"><span style={{ width: `${(v * e).toFixed(2)}%`, background: color }} /></span>;
}
function Card({ title, sub, right, children }: { title?: string; sub?: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="seo-card">
      {(title || right) && (
        <div className="seo-card__head">
          <div>{title && <h2>{title}</h2>}{sub && <span>{sub}</span>}</div>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}
function Search({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="seo-search">
      <Svg d={D.search} size={16} stroke="#5A6B69" />
      <span className="sr-only">{label}</span>
      <input type="search" placeholder={placeholder} />
    </label>
  );
}
function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="seo-select">
      <span className="sr-only">{label}</span>
      <select>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );
}

export function SEO() {
  const [sec, setSec] = useState<SecId>("overview");
  const [studio, setStudio] = useState<"editor" | "plan" | "copilot">("editor");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [showDone, setShowDone] = useState(false);
  const [draft, setDraft] = useState(false);
  const { t: e, replay } = useCountIn();

  const go = (id: SecId) => { setSec(id); replay(); };
  const toStudio = () => { setStudio("editor"); go("studio"); };
  const cur = SECS.find((s) => s[0] === sec)!;
  const openCount = OPPS.filter((o) => !done[o[0]]).length;

  return (
    <div className="seo">
      <div className="seo-top">
        <button type="button" className="seo-site" aria-label="Choose website, current: holdflight.se">
          <Svg d={D.globe} size={16} sw={1.8} stroke="#127A3A" />
          holdflight.se
          <Svg d={D.down} stroke="#5A6B69" />
        </button>
        <div className="seo-top__r">
          <span className="seo-example"><i />EXAMPLE DATA</span>
          <button type="button" className="seo-btn seo-btn--dark"><Svg d={D.plus} sw={2.2} />Add website</button>
        </div>
      </div>

      <div className="seo-body">
        <header className="seo-head">
          <div className="seo-head__t">
            <span className="eyebrow">SEO / AEO · {cur[1]}</span>
            <h1 className="page__title">{cur[2]}</h1>
            <p className="page__sub">{cur[3]}</p>
          </div>
          {sec === "overview" && <button type="button" className="seo-btn seo-btn--line"><Svg d={D.out} />View report</button>}
          {sec === "pages" && <button type="button" className="seo-btn seo-btn--line"><Svg d={D.refresh} />Scan website</button>}
          {sec === "keywords" && (
            <div className="seo-row">
              <button type="button" className="seo-btn seo-btn--line"><Svg d={D.download} />Export CSV</button>
              <button type="button" className="seo-btn seo-btn--dark"><Svg d={D.plus} sw={2.2} />Import CSV</button>
            </div>
          )}
          {sec === "opp" && <span className="seo-note-pill">{openCount} open opportunities</span>}
          {sec === "studio" && <span className="seo-note-pill">Draft workspace</span>}
          {sec === "tech" && <span className="seo-note-pill">Last scan: today 06:00</span>}
        </header>

        <nav aria-label="SEO sections" className="seo-nav">
          {SECS.map(([id, label]) => (
            <button key={id} type="button" aria-current={sec === id ? "page" : undefined} onClick={() => go(id)}>{label}</button>
          ))}
        </nav>

        {sec === "overview" && (
          <>
            <div className="seo-kpis">
              {KPIS.map(([label, value, delta]) => (
                <section key={label} className="seo-kpi">
                  <span>{label}</span>
                  <b>{count(value, e)}</b>
                  <span className="seo-kpi__d"><Svg d={D.up} size={12} sw={2.4} />{count(delta, e)}</span>
                </section>
              ))}
            </div>

            <div className="seo-split">
              <Card
                title="Organic search performance"
                sub="Clicks per week · last 90 days"
                right={<Select label="Period" options={["Last 90 days", "Last 30 days", "Last 12 months"]} />}
              >
                <Chart e={e} />
                <div className="seo-legend">
                  <span><i style={{ background: "#223439" }} />Current period</span>
                  <span><i className="seo-legend__dash" />Previous period</span>
                </div>
              </Card>

              <section className="seo-ai">
                <span className="seo-ai__t"><Svg d={D.spark} size={18} stroke="#6DFF8E" />Your AI SEO summary</span>
                <div className="seo-ai__msg">
                  <b>A strong opportunity to grow</b>
                  <span>Organic clicks are up 18.4%. Several commercial keywords still rank outside the top five. Optimizing your existing product pages is a sensible next step.</span>
                </div>
                <div className="seo-ai__m">
                  <span><span>Technical health</span><strong>{Math.round(82 * e)}/100</strong></span>
                  <Bar v={82} e={e} color="#6DFF8E" />
                </div>
                <div className="seo-ai__m">
                  <span><span>AI search readiness</span><strong>{Math.round(70 * e)}/100</strong></span>
                  <Bar v={70} e={e} color="#3FD3C2" />
                </div>
                <button type="button" className="seo-ai__go" onClick={() => go("opp")}>Explore opportunities →</button>
              </section>
            </div>

            <Card
              title="Recommended next steps"
              sub="Prioritized by likely impact, relevance and effort"
              right={<button type="button" className="seo-link" onClick={() => go("opp")}>View all →</button>}
            >
              {OPPS.slice(0, 3).map(([id, score, title, desc, p], i) => (
                <div key={id} className="seo-opp">
                  <span className="seo-opp__n">{i + 1}</span>
                  <div className="seo-opp__t">
                    <b>{title}</b>
                    <span>{desc}</span>
                    <span className="seo-opp__m"><Pill bg={PRIO[p][0]} fg={PRIO[p][1]}>{p} priority</Pill>Opportunity {score}/100</span>
                  </div>
                  <button type="button" className="seo-btn seo-btn--line" onClick={toStudio}>Improve →</button>
                </div>
              ))}
            </Card>
          </>
        )}

        {sec === "pages" && (
          <>
            <Card title="Analyzed pages" sub="Page-level intelligence">
              <div className="seo-filters">
                <Search label="Search pages" placeholder="Search by page or URL…" />
                <Select label="Filter pages" options={["All pages", "Needs optimizing", "Healthy"]} />
              </div>
              <div className="seo-table">
                <table>
                  <thead><tr><th>PAGE</th><th>CLICKS</th><th>IMPRESSIONS</th><th>AVG. POSITION</th><th>STATUS</th></tr></thead>
                  <tbody>
                    {PAGES.map(([title, path, clicks, impr, pos, status]) => (
                      <tr key={path}>
                        <td><span className="seo-cell"><a href="#">{title}</a><small>{path}</small></span></td>
                        <td>{clicks}</td><td>{impr}</td><td>{pos}</td>
                        <td><Pill bg={STATUS[status][0]} fg={STATUS[status][1]}>{status}</Pill></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <Card title="Business profile" sub="Keep your priorities clear as you improve your website." right={<span className="seo-note-pill">Editable</span>}>
              <div className="seo-form">
                <label>Primary goal<input type="text" defaultValue="Fler kvalificerade demobokningar" /></label>
                <label>Target market<input type="text" defaultValue="Sverige" /></label>
              </div>
            </Card>
          </>
        )}

        {sec === "keywords" && (
          <Card title="Keyword performance" sub="Search Console data">
            <div className="seo-filters">
              <Search label="Search keywords" placeholder="Search keywords…" />
              <Select label="Filter by position" options={["All positions", "Top 5", "6–20", "Beyond 20"]} />
            </div>
            <div className="seo-table">
              <table>
                <thead><tr><th>KEYWORD</th><th>POSITION</th><th>CLICKS</th><th>IMPRESSIONS</th><th>CTR</th><th>LANDING PAGE</th></tr></thead>
                <tbody>
                  {KEYWORDS.map(([kw, intent, pos, clicks, impr, ctr, url]) => (
                    <tr key={kw}>
                      <td><span className="seo-cell"><b>{kw}</b><small>{intent}</small></span></td>
                      <td><Pill bg={posStyle(pos)[0]} fg={posStyle(pos)[1]}>{pos}</Pill></td>
                      <td>{clicks}</td><td>{impr}</td><td>{ctr}</td>
                      <td><a href="#">{url}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <span className="seo-fine">Search Console positions are averages, not location-specific rank checks.</span>
          </Card>
        )}

        {sec === "opp" && (
          <>
            <div className="seo-tipbox">
              <Svg d={D.spark} size={18} stroke="#127A3A" />
              <span><b>AI recommendation</b><span>Focus on existing pages with strong search impressions before publishing more content. This may offer a more efficient starting point.</span></span>
            </div>
            <Card
              title="Priority action plan"
              right={
                <div className="seo-row">
                  <button type="button" role="checkbox" aria-checked={showDone} className="seo-check" onClick={() => setShowDone((v) => !v)}>
                    <span data-on={showDone}>{showDone && <Svg d={D.check} size={11} sw={3} />}</span>Show completed
                  </button>
                  <Select label="Filter by priority" options={["All priorities", "High", "Medium"]} />
                </div>
              }
            >
              {OPPS.filter((o) => showDone || !done[o[0]]).map(([id, score, title, desc, p, path]) => (
                <div key={id} className="seo-opp" style={{ opacity: done[id] ? 0.6 : 1 }}>
                  <span className="seo-opp__score">{score}</span>
                  <div className="seo-opp__t">
                    <b>{title}</b>
                    <span>{desc}</span>
                    <span className="seo-opp__m"><Pill bg={PRIO[p][0]} fg={PRIO[p][1]}>{p} priority</Pill>{path} · Suggested action</span>
                  </div>
                  <div className="seo-row">
                    <button type="button" className="seo-btn seo-btn--line" aria-pressed={!!done[id]} style={{ background: done[id] ? "#DDFBE5" : "#fff" }} onClick={() => setDone((d) => ({ ...d, [id]: !d[id] }))}>
                      {done[id] && <Svg d={D.check} sw={2.6} />}{done[id] ? "Completed" : "Done"}
                    </button>
                    <button type="button" className="seo-btn seo-btn--dark" onClick={toStudio}>Improve</button>
                  </div>
                </div>
              ))}
              <span className="seo-fine">Opportunity scores are estimates. Review all suggestions before implementation.</span>
            </Card>
          </>
        )}

        {sec === "comp" && (
          <>
            <Card title="Run a SERP gap analysis" sub="Select a target keyword and the depth of your analysis.">
              <div className="seo-serp">
                <label>Target keyword<input type="text" defaultValue="ai telefonist" /></label>
                <label>Depth<select><option>Top 10</option><option>Top 20</option></select></label>
                <button type="button" className="seo-btn seo-btn--dark">Analyze SERP<Svg d={D.arrow} /></button>
              </div>
              <div className="seo-empty">
                <span className="seo-empty__ico"><Svg d={D.search} size={22} /></span>
                <b>Ready for competitor research</b>
                <span>A live SERP data source is required to retrieve the top-ranking pages and compare their content with yours.</span>
                <button type="button" className="seo-btn seo-btn--line" onClick={() => go("reports")}>Connect a data source →</button>
              </div>
            </Card>
            <Card title="What the analysis will compare">
              <div className="seo-compare">
                {COMPARE.map(([title, desc, icon]) => (
                  <div key={title}>
                    <span className="ph-ico"><Svg d={icon} size={18} sw={1.8} /></span>
                    <span><b>{title}</b><small>{desc}</small></span>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}

        {sec === "studio" && (
          <>
            <div role="tablist" aria-label="Content studio" className="ph-tabs">
              {([["editor", "Editor"], ["plan", "Content plan"], ["copilot", "Copilot"]] as const).map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={studio === id} onClick={() => setStudio(id)}>{label}</button>
              ))}
            </div>
            {studio === "editor" && (
              <Card title="Content optimization" sub="Choose a page from your website or paste your own text. Uses your brand profile and tone of voice.">
                <div className="seo-serp">
                  <label>Page<select><option>Phone AI Receptionist</option><option>Chat AI för hemsidan</option><option>AI-agenter för företag – guide</option></select></label>
                  <label>Action<select><option>Rewrite introduction</option><option>Write meta description</option><option>Add FAQ section</option><option>Improve headings</option></select></label>
                  <button type="button" className="seo-btn seo-btn--dark" onClick={() => setDraft(true)}><Svg d={D.spark} />Generate suggestion</button>
                </div>
                <div className="seo-compare2">
                  <label>
                    <span>CURRENT CONTENT</span>
                    <textarea defaultValue="Vår AI-receptionist hjälper företag att svara i telefon. Vi erbjuder samtalshantering, mötesbokning och SMS-uppföljning." />
                  </label>
                  <div>
                    <span>SUGGESTED DRAFT<Pill bg="#DDFBE5" fg="#0F6B32">Brand voice</Pill></span>
                    {draft ? (
                      <p>Missa aldrig ett samtal igen. Phone AI Receptionist svarar dygnet runt på svenska, bokar möten direkt i din kalender och skickar en sammanfattning efter varje samtal – så att du kan fokusera på kunderna som redan står framför dig.</p>
                    ) : (
                      <p className="seo-muted">Choose an action and generate a suggestion.</p>
                    )}
                  </div>
                </div>
                <span className="seo-fine">Drafts are suggestions only. Review all claims before publishing. Nothing is published to your website automatically.</span>
                <div className="seo-foot">
                  <div className="seo-row">
                    <button type="button" className="seo-btn seo-btn--line">Copy draft</button>
                    <button type="button" className="seo-btn seo-btn--line">Apply to editor</button>
                  </div>
                  <button type="button" className="seo-btn seo-btn--dark">✓ Save draft</button>
                </div>
              </Card>
            )}
            {studio === "plan" && (
              <section className="seo-card seo-center">
                <b>Your content plan lives in the Planner</b>
                <span>SEO articles and page updates you add from Opportunities show up in the Planner next to your social posts.</span>
                <Link href="/planner" className="seo-btn seo-btn--dark">Open Planner</Link>
              </section>
            )}
            {studio === "copilot" && (
              <section className="seo-card seo-center">
                <b>Copilot</b>
                <span>Ask about your SEO, e.g. “Why does the Chat AI page rank lower than Phone AI?”</span>
                <label className="seo-ask">
                  <span className="sr-only">Ask Copilot</span>
                  <input type="text" placeholder="Ask a question about your website…" />
                  <button type="button" aria-label="Send"><Svg d={D.arrow} size={16} /></button>
                </label>
              </section>
            )}
          </>
        )}

        {sec === "aeo" && (
          <>
            <Card
              title="AI search readiness"
              sub="Content signals that help AI assistants understand and quote you. Not a measure of real ChatGPT or Google citations."
              right={<span className="seo-note-pill">Readiness assessment</span>}
            >
              {READINESS.map(([label, v]) => (
                <div key={label} className="seo-meter">
                  <span><span>{label}</span><b>{Math.round(v * e)}/100</b></span>
                  <Bar v={v} e={e} />
                </div>
              ))}
            </Card>
            <Card title="Track brand mentions & citations">
              <div className="seo-empty">
                <span className="seo-empty__ico"><Svg d={D.spark} size={22} /></span>
                <b>Connect an AI visibility source</b>
                <span>Seeing when ChatGPT, Gemini, Perplexity or Google AI Overviews mention Holdflight requires a monitoring source. Connect one to start tracking.</span>
                <button type="button" className="seo-btn seo-btn--line" onClick={() => go("reports")}>View integration requirements<Svg d={D.arrow} /></button>
              </div>
            </Card>
          </>
        )}

        {sec === "tech" && (
          <>
            <div className="seo-kpis">
              {TECH_KPIS.map(([label, value, sub, subColor, dark]) => (
                <section key={label} className="seo-kpi" style={dark ? { background: "#223439", color: "#fff", borderColor: "#223439" } : undefined}>
                  <span style={dark ? { color: "#C9D6D4" } : undefined}>{label}</span>
                  <b>{count(value, e)}</b>
                  <span style={{ color: subColor }}>{sub}</span>
                </section>
              ))}
            </div>
            <Card title="Issues detected" right={<button type="button" className="seo-link">How we check <Svg d={D.out} size={12} /></button>}>
              {ISSUES.map(([title, desc, level, path, canFix]) => (
                <div key={title} className="seo-opp">
                  <span className="seo-opp__n seo-opp__n--warn">!</span>
                  <div className="seo-opp__t">
                    <b>{title}</b>
                    <span>{desc}</span>
                    <span className="seo-opp__m"><Pill bg={LEVELS[level][0]} fg={LEVELS[level][1]}>{level}</Pill>{path}</span>
                  </div>
                  <div className="seo-row">
                    {canFix && <button type="button" className="seo-btn seo-btn--dark" onClick={toStudio}>Fix with AI</button>}
                    <button type="button" className="seo-btn seo-btn--line">Review →</button>
                  </div>
                </div>
              ))}
              <span className="seo-fine">Health is an internal diagnostic, not an official search engine score.</span>
            </Card>
          </>
        )}

        {sec === "reports" && (
          <>
            <Card title="Data sources" sub="Integrations">
              {SOURCES.map(([name, desc, icon, on]) => (
                <button key={name} type="button" className="seo-src">
                  <span className="ph-ico"><Svg d={icon} size={18} sw={1.8} /></span>
                  <span className="seo-src__t"><b>{name}</b><small>{desc}</small></span>
                  <Pill bg={on ? "#DDFBE5" : "#FFF4DB"} fg={on ? "#0F6B32" : "#8A4B00"}>{on ? "Connected" : "Not connected"}</Pill>
                  <Svg d={D.chev} size={16} stroke="#5A6B69" />
                </button>
              ))}
              <div className="seo-import">
                <span><b>Have a Search Console export?</b><small>Import a CSV to explore your queries without connecting an account.</small></span>
                <button type="button" className="seo-btn seo-btn--line">+ Import CSV</button>
              </div>
            </Card>
            <section className="seo-card seo-report">
              <span><b>Download a report</b><small>Export your SEO and AEO data as a CSV or PDF report.</small></span>
              <button type="button" className="seo-btn seo-btn--dark"><Svg d={D.download} />Export report</button>
            </section>
          </>
        )}

        <div className="seo-foot2">
          <span>Transparent data. Practical next steps.</span>
          <span>Example data for the prototype</span>
        </div>
      </div>
    </div>
  );
}
