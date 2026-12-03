"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCountIn } from "@/components/overview/useCountIn";
import {
  AI_CAROUSEL, AI_SINGLE, AI_STYLES, AI_WRITE, AUD_TOGGLES, BASE_CAMPAIGNS, CAMP_KPIS, FORMATS, GOALS, IMGS, INTERESTS, PLACEMENTS, PLACES,
  PLATS, RADII, RADIUS_FACTOR, STATUS_CLR, STEP_DEFS,
} from "./adsData";

type Loc = { name: string; radius: string | null };
type S = {
  tab: "create" | "campaigns"; step: number; maxStep: number; deleted: string[]; confirmDel: string | null; goal: string;
  plat: Record<string, boolean>; placeMode: "auto" | "manual"; place: Record<string, boolean>;
  locs: Loc[]; locQuery: string; radiusNew: string; ageMin: number; ageMax: number; gender: string;
  interests: Record<string, boolean>; advantage: boolean; visitors: boolean; customers: boolean;
  format: string; media: number[]; primary: string; headline: string; cta: string; ctaCustom: boolean; ctaText: string; link: string;
  budgetType: "daily" | "total"; budget: number; aiSplit: boolean; recOpen: boolean;
  vt: number | null; aiOpen: boolean; aiFormat: "single" | "carousel"; aiSlides: number; aiMode: "suggest" | "prompt"; aiPick: number; aiPrompt: string;
  aiStyle: Record<string, boolean>; aiResult: boolean; aiSeed: number; preview: string; published: boolean; reviewSent: boolean; tiktok: boolean;
};

const INITIAL: S = {
  tab: "create", step: 1, maxStep: 1, deleted: [], confirmDel: null, goal: "leads",
  plat: { fb: true, ig: true, tt: false }, placeMode: "auto", place: { feeds: true, stories: true, reels: true, tiktok: true, messenger: false },
  locs: [{ name: "Sverige", radius: null }], locQuery: "", radiusNew: "20", ageMin: 25, ageMax: 65, gender: "all",
  interests: { owners: true, entre: true, ai: true, mkt: false, cs: false, saas: false }, advantage: true, visitors: true, customers: false,
  format: "image", media: [1],
  primary: "Missa aldrig ett samtal igen. Phone AI svarar dygnet runt, bokar möten direkt i din kalender och skickar en sammanfattning efter varje samtal.",
  headline: "Boka en demo av Phone AI", cta: "Book now", ctaCustom: false, ctaText: "", link: "https://holdflight.se/produkter/phone-ai",
  budgetType: "daily", budget: 200, aiSplit: true, recOpen: false,
  vt: null, aiOpen: false, aiFormat: "single", aiSlides: 3, aiMode: "suggest", aiPick: 0, aiPrompt: "",
  aiStyle: { brand: true, d3: true, nopeople: true, text: false }, aiResult: false, aiSeed: 1, preview: "fb", published: false, reviewSent: false, tiktok: false,
};

// Counts up every number in a string, keeping space-grouped thousands ("6 150 kr").
const countUp = (str: string, e: number) =>
  e >= 1 ? str : str.replace(/\d+(?: \d{3})*/g, (m) => String(Math.round(parseInt(m.replace(/ /g, ""), 10) * e)).replace(/\B(?=(\d{3})+(?!\d))/g, " "));
const kr = (n: number) => n.toLocaleString("sv-SE").replace(/ /g, " ") + " kr";
const svNum = (n: number) => n.toLocaleString("sv-SE").replace(/ /g, " ");
const placeOf = (name: string) => PLACES.find((p) => p[0] === name);
const locLabel = (l: Loc) => (l.radius != null ? (l.radius === "0" ? l.name : `${l.name} +${l.radius} km`) : l.name);

function Svg({ d, size = 16, sw = 2 }: { d: string; size?: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const D = {
  spark: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  x: "M6 6l12 12M18 6L6 18",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",
  upload: "M12 16V4M7 9l5-5 5 5M5 20h14",
  plus: "M12 5v14M5 12h14",
};
const goalDefs = Object.fromEntries(GOALS.map((g) => [g[0], g]));
const Img = ({ i, className }: { i: number; className?: string }) => <span className={`ad-img ${className ?? ""}`} style={{ background: IMGS[i % 3] }} role="img" aria-label="Ad image" />;

function Select({ value, onChange, children, label }: { value: string; onChange: (v: string) => void; children: React.ReactNode; label?: string }) {
  return <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="ad-input">{children}</select>;
}
function Switch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className="ad-sw" onClick={onClick}>
      <span />
    </button>
  );
}
function Stepper({ value, onDown, onUp, down, up }: { value: string; onDown: () => void; onUp: () => void; down: string; up: string }) {
  return (
    <span className="ad-stepper">
      <button type="button" aria-label={down} onClick={onDown}>−</button>
      <b>{value}</b>
      <button type="button" aria-label={up} onClick={onUp}>+</button>
    </span>
  );
}

export function Ads() {
  const [s, setS] = useState<S>(INITIAL);
  const { t: cnt, replay } = useCountIn();
  const tabRef = useRef<S["tab"]>("create");
  const set = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
  const delRef = useRef<HTMLElement>(null);
  const aiRef = useRef<HTMLElement>(null);

  const goalName = goalDefs[s.goal][1];
  const platNames = PLATS.filter((p) => s.plat[p[0]]).map((p) => p[1]);
  const nInt = INTERESTS.filter(([id]) => s.interests[id]).length;
  const n = s.step;
  const maxStep = Math.max(s.maxStep, s.step);

  // ----- derived: budget -----
  const stepAmt = s.budgetType === "daily" ? 50 : 500;
  const days = 29;
  const daily = s.budgetType === "daily" ? s.budget : Math.round(s.budget / days);
  const fmtK = (v: number) => (v >= 1000 ? (Math.round(v / 100) / 10).toString().replace(".", ",") + " k" : String(Math.round(v)));
  const resultName = ({ awareness: "People reached", traffic: "Link clicks", engagement: "Engagements", leads: "Leads", app: "App installs", sales: "Purchases" } as Record<string, string>)[s.goal];
  const rpk = ({ awareness: [18, 45], traffic: [0.25, 0.6], engagement: [1.5, 4], leads: [1 / 140, 1 / 70], app: [1 / 40, 1 / 15], sales: [1 / 400, 1 / 180] } as Record<string, number[]>)[s.goal];
  const estimates = [
    ["People reached per day", `${fmtK(daily * 18)} – ${fmtK(daily * 45)}`],
    [`${resultName} per day`, `${Math.max(0, Math.round(daily * rpk[0]))} – ${Math.max(1, Math.round(daily * rpk[1]))}`],
    ["Total over 29 days", kr(daily * days)],
  ];
  const budgetText = s.budgetType === "daily" ? `${kr(s.budget)}/day` : `${kr(s.budget)} total`;

  // ----- derived: audience size -----
  let size = s.locs.some((l) => l.name === "Sverige")
    ? s.locs.filter((l) => placeOf(l.name)?.[2] === "country").reduce((a, l) => a + placeOf(l.name)![3], 0)
    : s.locs.reduce((a, l) => {
        const p = placeOf(l.name);
        if (!p) return a;
        return a + (p[2] === "city" ? p[3] * (RADIUS_FACTOR[l.radius ?? "10"] || 1) : p[3]);
      }, 0);
  size *= Math.max(0.05, (s.ageMax - s.ageMin) / 47);
  if (nInt) size *= Math.min(0.6, 0.06 + 0.05 * nInt);
  if (s.gender !== "all") size /= 2;
  if (s.advantage) size *= 1.5;
  const round = (v: number) => (v < 200000 ? Math.round(v / 1000) * 1000 : Math.round(v / 10000) * 10000);
  const lo = round(size * 0.85), hi = round(size * 1.15);
  const audienceText = lo > 0 ? `${svNum(lo)} – ${svNum(hi)} people` : "Add a location";
  const audPos = Math.min(95, Math.max(5, (Math.log10(Math.max(size, 10000)) / Math.log10(10000000)) * 100 - 40) * 1.6);
  const audienceWord = size < 150000 ? "Narrow" : size < 1500000 ? "Well defined" : "Broad";

  // ----- preview -----
  const pvDefs = ([["fb", "Facebook", "fb"], ["ig", "Instagram", "ig"], ["story", "Stories", "ig"], ["tt", "TikTok", "tt"]] as const).filter((p) => s.plat[p[2]] || (p[0] === "story" && s.plat.fb));
  const pvId = pvDefs.find((p) => p[0] === s.preview) ? s.preview : pvDefs[0]?.[0] ?? "fb";
  const firstMedia = s.media.length ? s.media[0] : 1;
  const vtReady = s.format === "image" && s.vt !== null;
  const domain = (s.link || "").replace(/^https?:\/\//, "").split("/")[0] || "holdflight.se";

  // ----- AI dialog derived -----
  const sugCar = AI_CAROUSEL;
  const aiImgIdx = (s.aiPick + s.aiSeed) % 3;
  const capList = s.aiFormat === "carousel" ? sugCar[s.aiPick][2] : [];
  const aiCards = capList.slice(0, s.aiSlides).map((caption, i) => ({ n: i + 1, caption: s.aiMode === "prompt" ? `Card ${i + 1}` : caption, src: (aiImgIdx + i) % 3 }));
  function aiUse() {
    if (s.aiFormat === "carousel") set({ format: "carousel", media: aiCards.map((c) => c.src), aiOpen: false, aiResult: false });
    else set({ format: "image", media: [aiImgIdx], vt: aiImgIdx, aiOpen: false, aiResult: false });
  }

  // ----- recommendations -----
  type Rec = [string, string, string, string, string, Partial<S>, boolean];
  const matches = (patch: Partial<S>) => (Object.keys(patch) as (keyof S)[]).every((k) => JSON.stringify(s[k]) === JSON.stringify(patch[k]));
  const recDefs: Record<number, { summary: string; basis: string[]; items: Rec[]; tips: [string, string][] }> = {
    1: {
      summary: "Go for Leads. You sell services that start with a conversation, and your goal is more qualified demo bookings.",
      basis: ["Business goal: more demo bookings", "7 products", "B2B services"],
      items: [
        ["g-leads", "Leads", "An instant form inside Facebook, Instagram and TikTok — people book a demo without leaving the app.", "Your products are sold through demos and meetings. Forms usually give cheaper leads than sending people to the website.", "Choose Leads", { goal: "leads" }, true],
        ["g-traffic", "Traffic", "Send people to the Phone AI page on holdflight.se.", "Good if the product page converts well, or for retargeting later.", "Choose Traffic", { goal: "traffic" }, false],
      ],
      tips: [["Awareness", "fits when few people know your brand yet — results are reach, not leads."], ["Sales", "needs the Meta Pixel and TikTok Pixel with purchase events on your website."], ["Engagement", "is good for growing followers and messages, but rarely gives leads directly."]],
    },
    2: {
      summary: "Start with Facebook and Instagram on automatic placements. Add TikTok when you have a short vertical video.",
      basis: ["Audience: business owners 30–60", "Format: image", "Goal: " + goalName],
      items: [
        ["p-meta", "Facebook + Instagram", "Automatic placements across feeds, Stories and Reels.", "Decision makers at small businesses are most active on Meta. Automatic placement lets Meta find the cheapest results.", "Use this setup", { plat: { fb: true, ig: true, tt: false }, placeMode: "auto" }, true],
        ["p-all", "All three platforms", "Facebook, Instagram and TikTok.", "Reaches a younger audience too. TikTok requires a video and gets its own campaign.", "Use all three", { plat: { fb: true, ig: true, tt: true }, placeMode: "auto" }, false],
      ],
      tips: [["Automatic placement", "usually lowers the cost per result by 10–30 % compared with picking placements yourself."], ["TikTok", "works best with native-looking, vertical videos of 9–30 seconds."]],
    },
    3: {
      summary: "Three audiences built from your company profile, products and website visitors.",
      basis: ["Company: Holdflight", "Products: Phone AI, Chat AI, Lead Qualifier", "Target market: Sverige", "Website visitors"],
      items: [
        ["a-sme", "Small business owners in Sweden", "Sverige · 30–60 · Small business owners, Entrepreneurship, Customer service", "Phone AI and Chat AI solve missed calls and slow replies — a daily problem for owner-run businesses.", "Use this audience", { locs: [{ name: "Sverige", radius: null }], ageMin: 30, ageMax: 60, gender: "all", interests: { owners: true, entre: true, ai: false, mkt: false, cs: true, saas: false }, advantage: true }, true],
        ["a-local", "Service businesses near you", "Stockholm +40 km · 28–60 · Small business owners, Customer service", "Local businesses trust a nearby supplier, and your demos can be held in person in Danderyd.", "Use this audience", { locs: [{ name: "Stockholm", radius: "40" }], ageMin: 28, ageMax: 60, gender: "all", interests: { owners: true, entre: false, ai: false, mkt: false, cs: true, saas: false }, advantage: false }, false],
        ["a-warm", "Warm audience: website visitors", "People who visited holdflight.se in the last 30 days, plus similar people", "They already know you — usually the cheapest leads. Works best with a budget of 100 kr/day or more.", "Use this audience", { visitors: true, advantage: true }, false],
      ],
      tips: [["Broad beats narrow", "on Meta today — 500 000+ people gives the algorithm room to find the right ones."], ["Interests", "are a starting signal, not a fence, when audience expansion is on."], ["Exclude customers", "by uploading a customer list, so you don’t pay to reach people who already buy."]],
    },
    4: {
      summary: "Use one strong image in both sizes, a clear benefit in the first line and a “Book now” button.",
      basis: ["Goal: " + goalName, "Tone of voice from brand profile", "Product: Phone AI"],
      items: [
        ["c-text", "Rewrite the text with AI", "Leads with the benefit, keeps under 125 characters, matches your tone of voice.", "The first line is all most people read in the feed.", "Write it for me", AI_WRITE, true],
        ["c-cta", "Button: Book now", "Matches the Leads goal and your demo offer.", "“Learn more” gets more clicks but fewer bookings.", "Use “Book now”", { cta: "Book now", ctaCustom: false }, false],
      ],
      tips: [["Both sizes", "(1080×1080 and 1080×1920) make the ad look native in feeds and Stories."], ["Little text in the image", "keeps reach high and passes review faster."], ["Test 2–3 versions", "of the image — the platforms show the best one more often."]],
    },
    5: {
      summary: "Start at 250 kr/day for at least 2 weeks so the platforms can learn.",
      basis: ["Goal: " + goalName, "Estimated cost per lead 70–140 kr", "Audience size"],
      items: [
        ["b-250", "250 kr/day · 2–4 weeks", "About 2–3 leads per day once the campaign has learned.", "Meta needs around 50 results a week to optimize well. Lower budgets work, but learn slower.", "Set 250 kr/day", { budgetType: "daily", budget: 250 }, true],
        ["b-split", "Let AI split the budget", "Moves money between Meta and TikTok based on cost per lead.", "Saves you from checking every day which platform performs.", "Turn on", { aiSplit: true }, false],
      ],
      tips: [["The first 3–7 days", "are a learning phase — results vary, avoid big changes."], ["Change the budget", "by at most 20 % at a time to keep the campaign stable."]],
    },
    6: {
      summary: "Everything looks good. One last thing worth doing before you publish.",
      basis: ["Your choices in steps 1–5"],
      items: [["r-review", "Send for review first", "Let an editor check the text and image before it goes live.", "A second pair of eyes catches mistakes that cost money once the ad runs.", "Send for review", { published: true, reviewSent: true }, false]],
      tips: [["Platform review", "usually takes up to 24 hours, sometimes longer for new ad accounts."], ["Follow up after 7 days", "in Campaigns — AI suggests changes when it has enough data."]],
    },
  };
  const rd = recDefs[n];

  // ----- campaigns -----
  const newStatus: [string, string][] = [];
  if (s.plat.fb || s.plat.ig) newStatus.push(["Meta", s.reviewSent ? "Draft" : "In review"]);
  if (s.plat.tt) newStatus.push(["TikTok", s.reviewSent ? "Draft" : "In review"]);
  const campaigns = [
    ...BASE_CAMPAIGNS,
    ...(s.published ? [[`New ad – ${goalName.toLowerCase()}`, `${platNames.join(", ")} · ${goalName}`, newStatus, budgetText, "0 kr", "—", "—"] as (typeof BASE_CAMPAIGNS)[number]] : []),
  ]
    .map((c, i) => ({ id: i < 3 ? "c" + i : "new", c }))
    .filter((x) => !s.deleted.includes(x.id));
  const campTabCount = campaigns.length;
  const confirmName = campaigns.find((x) => x.id === s.confirmDel)?.c[0] ?? "";

  // ----- review checks -----
  const ttNeeded = s.plat.tt && !s.tiktok;
  const checks: [string, boolean][] = [
    ["Meta ad account connected", true],
    ttNeeded ? ["TikTok Ads is not connected — connect it to publish on TikTok, or untick TikTok.", false] : [s.plat.tt ? "TikTok Ads connected" : "TikTok not selected", true],
    ["AI policy check: no issues found in the text or image", true],
    ...(s.plat.tt && s.format !== "video" ? ([["TikTok needs a video — add one in step 4, or untick TikTok.", false]] as [string, boolean][]) : []),
  ];
  const summary: [string, string, number][] = [
    ["Goal", goalName, 1],
    ["Platforms", platNames.join(", ") || "None selected", 2],
    ["Audience", `${s.locs.map(locLabel).join(", ") || "No location"} · ${s.ageMin}–${s.ageMax >= 65 ? "65+" : s.ageMax} · ${nInt} interests`, 3],
    ["Ad", `${FORMATS.find((f) => f[0] === s.format)![1]} · “${s.headline}”`, 4],
    ["Budget", `${budgetText} · 17 Nov – 15 Dec`, 5],
  ];
  const bothCampaigns = (s.plat.fb || s.plat.ig) && s.plat.tt;
  const toCreate = [
    s.plat.fb || s.plat.ig ? { title: "Meta campaign", desc: `${[s.plat.fb ? "Facebook" : "", s.plat.ig ? "Instagram" : ""].filter(Boolean).join(" + ")} · objective: ${goalName}` } : null,
    s.plat.tt ? { title: "TikTok campaign", desc: "TikTok · " + goalDefs[s.goal][3].replace("TikTok: ", "objective: ") } : null,
  ].filter(Boolean) as { title: string; desc: string }[];

  // ----- location search -----
  const q = s.locQuery.trim().toLowerCase();
  const taken = s.locs.map((l) => l.name);
  const rNew = parseInt(s.radiusNew, 10);
  const locResults = q ? PLACES.filter((p) => p[0].toLowerCase().includes(q) && !taken.includes(p[0])).slice(0, 5) : [];

  // Replay the Campaigns count-up whenever that tab opens.
  useEffect(() => {
    if (s.tab === "campaigns" && tabRef.current !== "campaigns") replay();
    tabRef.current = s.tab;
  }, [s.tab, replay]);

  // Dialog focus + Esc handling
  useEffect(() => {
    if (s.confirmDel) delRef.current?.querySelector<HTMLElement>("button")?.focus();
  }, [s.confirmDel]);
  useEffect(() => {
    if (s.aiOpen) aiRef.current?.querySelector<HTMLElement>("button")?.focus();
  }, [s.aiOpen]);

  const makeVertical = () => set({ vt: s.media.length ? s.media[0] : 1 });

  return (
    <div className="ad">
      <header className="ad-head">
        <div className="ad-head__t">
          <span className="eyebrow">Ads · Meta &amp; TikTok</span>
          <h1 className="page__title">{s.tab === "create" ? "Create an ad" : "Campaigns"}</h1>
          <p className="page__sub">Reach new customers on Facebook, Instagram and TikTok — in six simple steps.</p>
        </div>
        <div className="ad-conn">
          <span className="ad-conn__on"><i />Meta · Holdflight ad account</span>
          {s.tiktok ? (
            <span className="ad-conn__on"><i />TikTok Ads · Holdflight</span>
          ) : (
            <button type="button" className="ad-conn__off" onClick={() => set({ tiktok: true })}><i />Connect TikTok Ads</button>
          )}
        </div>
      </header>

      <div role="tablist" aria-label="Ads" className="ph-tabs">
        {([["create", "Create ad"], ["campaigns", `Campaigns (${campTabCount})`]] as const).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={s.tab === id} onClick={() => set({ tab: id })}>{label}</button>
        ))}
      </div>

      {s.tab === "create" && s.published && (
        <section role="status" className="ad-done">
          <span className="ad-done__ico"><Svg d={D.check} size={28} sw={2.4} /></span>
          <h2>Your ad is on its way</h2>
          <p>
            {s.reviewSent
              ? `The ad was sent to an editor for approval. When it’s approved it goes to Meta${s.plat.tt ? " and TikTok" : ""} for their review, usually within 24 hours.`
              : `Meta${s.plat.tt ? " and TikTok" : ""} are reviewing the ad, usually within 24 hours. You’ll get a notification when it’s live.`}
          </p>
          <div className="seo-row">
            <button type="button" className="seo-btn seo-btn--dark" onClick={() => set({ tab: "campaigns" })}>See campaigns</button>
            <button type="button" className="seo-btn seo-btn--line" onClick={() => set({ published: false, step: 1, maxStep: 1 })}>Create another ad</button>
          </div>
        </section>
      )}

      {s.tab === "create" && !s.published && (
        <div className="ad-grid">
          <div className="ad-main">
            <nav aria-label="Steps" className="ad-steps">
              {STEP_DEFS.map(([label], i) => {
                const num = i + 1, cur = s.step === num, locked = num > maxStep, done = num < maxStep && !cur;
                return (
                  <button
                    key={label}
                    type="button"
                    className="ad-step"
                    data-cur={cur}
                    data-done={done}
                    aria-current={cur ? "step" : undefined}
                    aria-disabled={locked}
                    title={locked ? "Complete the previous steps first" : `Go to step ${num}: ${label}`}
                    onClick={() => { if (num <= maxStep) set({ step: num, maxStep }); }}
                  >
                    <span>{done ? "✓" : num}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            <section className="ad-card">
              <div className="ad-card__head">
                <div>
                  <span className="ad-eyebrow">STEP {n} OF 6</span>
                  <h2>{STEP_DEFS[n - 1][1]}</h2>
                  <span>{STEP_DEFS[n - 1][2]}</span>
                </div>
                <button type="button" className="ad-rec-btn" data-on={s.recOpen} aria-expanded={s.recOpen} onClick={() => set({ recOpen: !s.recOpen })}>
                  <Svg d={D.spark} size={16} />
                  {s.recOpen ? "Hide recommendations" : "Get recommendations from AI"}
                </button>
              </div>

              {s.recOpen && (
                <div role="region" aria-label="AI recommendations" className="ad-rec">
                  <div className="ad-rec__top">
                    <span className="ad-rec__tag"><Svg d={D.spark} size={14} />AI RECOMMENDATION</span>
                    <span className="ad-rec__sum">{rd.summary}</span>
                    <span className="ad-rec__basis">Based on: {rd.basis.map((b) => <span key={b}>{b}</span>)}</span>
                  </div>
                  <div className="ad-rec__items">
                    {rd.items.map(([id, title, detail, why, applyLabel, patch, best]) => (
                      <div key={id} className="ad-rec__item" data-best={best}>
                        <span className="ad-rec__title">{title}{best && <em>BEST FIT</em>}</span>
                        <span>{detail}</span>
                        <span><strong>Why:</strong> {why}</span>
                        {matches(patch) ? <span className="ad-rec__ok">✓ Applied</span> : <button type="button" onClick={() => set(patch)}>{applyLabel}</button>}
                      </div>
                    ))}
                  </div>
                  <div className="ad-rec__tips">
                    <span className="ad-eyebrow">GOOD TO KNOW</span>
                    {rd.tips.map(([k, v]) => <span key={k}><span aria-hidden="true">•</span><span><strong>{k}</strong> {v}</span></span>)}
                  </div>
                </div>
              )}

              {n === 1 && (
                <div className="ad-opts ad-opts--3">
                  {GOALS.map(([id, name, desc, meta, icon]) => (
                    <button key={id} type="button" className="ad-opt" aria-pressed={s.goal === id} onClick={() => set({ goal: id })}>
                      <span className="ad-opt__ico"><Svg d={icon} size={20} sw={1.8} /></span>
                      <b>{name}</b>
                      <span>{desc}</span>
                      <small>{meta}</small>
                    </button>
                  ))}
                </div>
              )}

              {n === 2 && (
                <>
                  <div className="ad-opts ad-opts--3">
                    {PLATS.map(([id, name, desc]) => (
                      <button key={id} type="button" role="checkbox" aria-checked={!!s.plat[id]} className="ad-opt ad-opt--row" aria-pressed={!!s.plat[id]} onClick={() => set({ plat: { ...s.plat, [id]: !s.plat[id] } })}>
                        <span className="ad-box" data-on={!!s.plat[id]}>{s.plat[id] && <Svg d={D.check} size={12} sw={3} />}</span>
                        <span className="ad-opt__t"><b>{name}</b><span>{desc}</span></span>
                      </button>
                    ))}
                  </div>
                  <div className="ad-sub">
                    <span className="ad-label">Where should the ad show?</span>
                    <div role="group" aria-label="Placements" className="ad-opts ad-opts--2">
                      {([["auto", "Automatic (recommended)", "Meta and TikTok show the ad where it performs best."], ["manual", "Choose placements", "Pick exactly where the ad may appear."]] as const).map(([id, name, desc]) => (
                        <button key={id} type="button" className="ad-opt" aria-pressed={s.placeMode === id} onClick={() => set({ placeMode: id })}><b>{name}</b><span>{desc}</span></button>
                      ))}
                    </div>
                    {s.placeMode === "manual" && (
                      <div className="ad-chips">
                        {PLACEMENTS.map(([id, name]) => (
                          <button key={id} type="button" className="ad-chip" aria-pressed={!!s.place[id]} onClick={() => set({ place: { ...s.place, [id]: !s.place[id] } })}>{name}</button>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {n === 3 && (
                <>
                  {!s.recOpen && (
                    <div className="ad-hint">
                      <span><b>Not sure who to target?</b><span>AI suggests audiences based on your company, products and business goal.</span></span>
                      <button type="button" className="seo-btn seo-btn--line" onClick={() => set({ recOpen: true })}>Suggest audiences</button>
                    </div>
                  )}
                  <div className="ad-sub">
                    <span className="ad-label">Locations</span>
                    <div className="ad-loc">
                      <label className="seo-search">
                        <Svg d={D.search} />
                        <span className="sr-only">Search for a city, region or country</span>
                        <input type="search" value={s.locQuery} onChange={(e) => set({ locQuery: e.target.value })} placeholder="Search city, region or country, e.g. Sundsvall" />
                      </label>
                      <label className="ad-field">Radius
                        <Select value={s.radiusNew} onChange={(v) => set({ radiusNew: v })}>
                          {RADII.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                        </Select>
                      </label>
                    </div>
                    {locResults.length > 0 && (
                      <div aria-label="Matching locations" className="ad-results">
                        {locResults.map((p) => (
                          <button key={p[0]} type="button" onClick={() => set({ locs: [...s.locs, { name: p[0], radius: p[2] === "city" ? String(rNew) : null }], locQuery: "" })}>
                            <Svg d={D.pin} />
                            <span><b>{p[0]}</b><small>{p[1]}</small></span>
                            <em>{p[2] === "city" ? (rNew ? `+ Add with ${rNew} km` : "+ Add city only") : "+ Add"}</em>
                          </button>
                        ))}
                      </div>
                    )}
                    {!!q && locResults.length === 0 && <span className="seo-fine">No places match “{s.locQuery}”.</span>}
                    <div className="ad-chips">
                      {s.locs.map((l, i) => (
                        <span key={l.name} className="ad-loc-chip">
                          <Svg d={D.pin} size={14} />
                          {l.name}
                          {l.radius != null && (
                            <label>
                              <span className="sr-only">Radius around {l.name}</span>
                              <Select value={l.radius} onChange={(v) => set({ locs: s.locs.map((x, j) => (j === i ? { ...x, radius: v } : x)) })}>
                                {RADII.map(([v, , l2]) => <option key={v} value={v}>{l2}</option>)}
                              </Select>
                            </label>
                          )}
                          <button type="button" aria-label={`Remove ${l.name}`} onClick={() => set({ locs: s.locs.filter((_, j) => j !== i) })}><Svg d={D.x} size={12} sw={2.4} /></button>
                        </span>
                      ))}
                      {s.locs.length === 0 && <span className="seo-fine">Add at least one location.</span>}
                    </div>
                  </div>
                  <div className="ad-two">
                    <div className="ad-sub">
                      <span className="ad-label">Age</span>
                      <span className="ad-row">
                        <Stepper value={String(s.ageMin)} down="Lower minimum age" up="Raise minimum age" onDown={() => set({ ageMin: Math.max(18, s.ageMin - 1) })} onUp={() => set({ ageMin: Math.min(s.ageMax - 1, s.ageMin + 1) })} />
                        <span>to</span>
                        <Stepper value={s.ageMax >= 65 ? "65+" : String(s.ageMax)} down="Lower maximum age" up="Raise maximum age" onDown={() => set({ ageMax: Math.max(s.ageMin + 1, s.ageMax - 1) })} onUp={() => set({ ageMax: Math.min(65, s.ageMax + 1) })} />
                      </span>
                    </div>
                    <div className="ad-sub">
                      <span className="ad-label">Gender</span>
                      <div role="group" aria-label="Gender" className="ad-seg">
                        {[["all", "All"], ["women", "Women"], ["men", "Men"]].map(([id, name]) => (
                          <button key={id} type="button" aria-pressed={s.gender === id} onClick={() => set({ gender: id })}>{name}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="ad-sub">
                    <span className="ad-label">Interests <span className="seo-fine">· suggested from your brand profile</span></span>
                    <div className="ad-chips">
                      {INTERESTS.map(([id, name]) => (
                        <button key={id} type="button" className="ad-chip" aria-pressed={!!s.interests[id]} onClick={() => set({ interests: { ...s.interests, [id]: !s.interests[id] } })}>{name}</button>
                      ))}
                    </div>
                  </div>
                  <div className="ad-toggles">
                    {AUD_TOGGLES.map(([id, name, desc]) => (
                      <div key={id}>
                        <span><b>{name}</b><small>{desc}</small></span>
                        <Switch on={!!s[id as "advantage" | "visitors" | "customers"]} label={name} onClick={() => set({ [id]: !s[id as "advantage"] } as Partial<S>)} />
                      </div>
                    ))}
                  </div>
                </>
              )}

              {n === 4 && (
                <>
                  <div className="ad-sub">
                    <span className="ad-label">Ad format</span>
                    <div role="group" aria-label="Ad format" className="ad-opts ad-opts--3">
                      {FORMATS.map(([id, name, desc]) => (
                        <button key={id} type="button" className="ad-opt" aria-pressed={s.format === id} onClick={() => set({ format: id, media: id === "carousel" ? [0, 1, 2] : [s.media[0] ?? 1] })}>
                          <b>{name}</b><span>{desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  {s.plat.tt && s.format !== "video" && (
                    <div className="ad-hint ad-hint--warn">
                      <span><strong>TikTok needs a video.</strong> Your image is used on Facebook and Instagram. Add a short vertical video for the TikTok campaign.</span>
                      <button type="button" className="seo-btn seo-btn--line">Upload video for TikTok</button>
                    </div>
                  )}
                  {s.format !== "video" && (
                    <div className="ad-hint">
                      <span><b>No image yet? Let AI make it.</b><span>Pick a suggestion or describe what you want. You get every size the placements need.</span></span>
                      <button type="button" className="seo-btn seo-btn--dark" onClick={() => set({ aiOpen: true, aiFormat: s.format === "carousel" ? "carousel" : "single", aiResult: false })}><Svg d={D.spark} />Create image ad with AI</button>
                    </div>
                  )}
                  <div className="ad-sub">
                    <span className="ad-label">{s.format === "carousel" ? "Images (in order)" : s.format === "video" ? "Video" : "Image"} <span className="seo-fine">{s.format === "video" ? "MP4 or MOV · 9:16 for Stories, Reels and TikTok" : "1080×1080 for feeds · 1080×1920 for Stories and TikTok"}</span></span>
                    <div className="ad-media">
                      {IMGS.map((_, i) => {
                        const pos = s.media.indexOf(i), on = pos >= 0;
                        return (
                          <button
                            key={i}
                            type="button"
                            aria-pressed={on}
                            aria-label={`${on ? "Remove" : "Use"} brand image ${i + 1}`}
                            onClick={() => set({ media: s.format === "carousel" ? (on ? s.media.filter((x) => x !== i) : [...s.media, i]) : [i], vt: s.format === "carousel" ? s.vt : null })}
                          >
                            <Img i={i} />
                            {on && <span className="ad-media__n">{pos + 1}</span>}
                          </button>
                        );
                      })}
                      <button type="button" className="ad-media__up"><Svg d={D.upload} />{s.format === "video" ? "Upload video" : "Upload image"}</button>
                      <Link href="/planner" className="ad-media__up"><Svg d="M4 6h16v15H4zM4 10h16M8 3v5M16 3v5" />Use a post from Planner</Link>
                    </div>
                  </div>
                  {s.format === "image" && (
                    <div className="ad-sub">
                      <span className="ad-label">Sizes for each placement <span className="seo-fine" style={{ color: vtReady ? "#127A3A" : "#8A4B00" }}>{vtReady ? "Both sizes ready" : "1 of 2 sizes"}</span></span>
                      <div className="ad-sizes">
                        <div>
                          <Img i={s.media[0] ?? 1} className="ad-img--sq" />
                          <span><b>Square · 1080×1080</b><small>Facebook &amp; Instagram feeds</small><em>✓ Ready</em></span>
                        </div>
                        <div>
                          <Img i={vtReady ? s.vt! : s.media[0] ?? 1} className={vtReady ? "ad-img--v" : "ad-img--v ad-img--ghost"} />
                          <span>
                            <b>Vertical · 1080×1920</b><small>Stories &amp; Reels</small>
                            {vtReady ? <em>✓ Ready</em> : (
                              <span className="ad-row">
                                <button type="button" className="ad-mini" onClick={makeVertical}>Make with AI</button>
                                <button type="button" className="ad-mini">Upload</button>
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                      {!vtReady && <span className="seo-fine">Only a square image? The ad still runs everywhere. In Stories and Reels it’s shown on a background — see the Stories preview. A vertical version fills the whole screen and usually performs better.</span>}
                    </div>
                  )}
                  <div className="ad-hint">
                    <span>Let AI write the text from your brand profile, tone of voice and products.</span>
                    <button type="button" className="seo-btn seo-btn--line" onClick={() => set(AI_WRITE)}><Svg d={D.spark} />Write with AI</button>
                  </div>
                  <label className="ad-field">
                    <span className="ad-field__l">Primary text<span style={{ color: s.primary.length > 125 ? "#8A4B00" : undefined }}>{s.primary.length} / 125 recommended</span></span>
                    <textarea className="ad-input" value={s.primary} onChange={(e) => set({ primary: e.target.value })} />
                  </label>
                  <div className="ad-three">
                    <label className="ad-field">
                      <span className="ad-field__l">Headline<span>{s.headline.length} / 40</span></span>
                      <input className="ad-input" type="text" value={s.headline} onChange={(e) => set({ headline: e.target.value })} />
                    </label>
                    <label className="ad-field">Button
                      <Select
                        value={s.ctaCustom ? "Custom text…" : s.cta}
                        onChange={(v) => (v === "Custom text…" ? set({ ctaCustom: true, cta: s.ctaText || "" }) : set({ ctaCustom: false, cta: v }))}
                      >
                        {["Book now", "Learn more", "Sign up", "Contact us", "Get quote", "Custom text…"].map((o) => <option key={o}>{o}</option>)}
                      </Select>
                      {s.ctaCustom && (
                        <span className="ad-field">
                          <span className="ad-field__l">Your button text<span>{s.ctaText.length} / 25</span></span>
                          <input className="ad-input" type="text" maxLength={25} placeholder="e.g. Try it free for 14 days" aria-label="Custom button text" value={s.ctaText} onChange={(e) => { const v = e.target.value.slice(0, 25); set({ ctaText: v, cta: v }); }} />
                        </span>
                      )}
                    </label>
                    <label className="ad-field">Link
                      <input className="ad-input" type="url" value={s.link} onChange={(e) => set({ link: e.target.value })} />
                    </label>
                  </div>
                </>
              )}

              {n === 5 && (
                <>
                  <div className="ad-two">
                    <div className="ad-sub">
                      <span className="ad-label">Budget type</span>
                      <div role="group" aria-label="Budget type" className="ad-seg">
                        {([["daily", "Daily budget"], ["total", "Total budget"]] as const).map(([id, name]) => (
                          <button key={id} type="button" aria-pressed={s.budgetType === id} onClick={() => set({ budgetType: id, budget: id === "daily" ? 200 : 5000 })}>{name}</button>
                        ))}
                      </div>
                    </div>
                    <div className="ad-sub">
                      <span className="ad-label">{s.budgetType === "daily" ? "Amount per day" : "Total amount"}</span>
                      <Stepper value={budgetText} down="Lower budget" up="Raise budget" onDown={() => set({ budget: Math.max(stepAmt, s.budget - stepAmt) })} onUp={() => set({ budget: s.budget + stepAmt })} />
                      <div className="ad-chips">
                        {(s.budgetType === "daily" ? [100, 200, 500] : [2000, 5000, 10000]).map((v) => (
                          <button key={v} type="button" className="ad-chip" onClick={() => set({ budget: v })}>{kr(v)}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="ad-two">
                    <label className="ad-field">Start<input className="ad-input" type="date" defaultValue="2026-11-17" /></label>
                    <label className="ad-field">End<input className="ad-input" type="date" defaultValue="2026-12-15" /></label>
                  </div>
                  <div className="ad-toggles">
                    <div>
                      <span><b>Let AI split the budget between platforms</b><small>Moves money to where results are cheapest, Meta or TikTok.</small></span>
                      <Switch on={s.aiSplit} label="Let AI split the budget between platforms" onClick={() => set({ aiSplit: !s.aiSplit })} />
                    </div>
                  </div>
                  <div className="ad-est">
                    {estimates.map(([k, v]) => <span key={k}><span>{k}</span><b>{v}</b></span>)}
                  </div>
                  <span className="seo-fine">Estimates come from Meta and TikTok and vary with competition and your ad.</span>
                </>
              )}

              {n === 6 && (
                <>
                  <div className="ad-create">
                    <b>{bothCampaigns ? "Publishing creates 2 campaigns, one on each platform" : "Publishing creates 1 campaign"}</b>
                    <div>{toCreate.map((c) => <span key={c.title}><b>{c.title}</b><small>{c.desc}</small></span>)}</div>
                    <span className="seo-fine">Each platform reviews and bills its own campaign. You follow both here.</span>
                  </div>
                  <div className="ad-summary">
                    {summary.map(([k, v, num]) => (
                      <div key={k}>
                        <span>{k}</span>
                        <b>{v}</b>
                        <button type="button" aria-label={`Edit ${k}`} onClick={() => set({ step: num, maxStep: Math.max(s.maxStep, num) })}>Edit</button>
                      </div>
                    ))}
                  </div>
                  <div className="ad-checks">
                    {checks.map(([text, ok]) => (
                      <span key={text} data-ok={ok}><span>{ok ? "✓" : "!"}</span>{text}</span>
                    ))}
                  </div>
                </>
              )}

              <div className="ad-foot">
                {n > 1 ? <button type="button" className="seo-btn seo-btn--line" onClick={() => set({ step: n - 1 })}>← Back</button> : <button type="button" className="seo-btn seo-btn--line">Save as draft</button>}
                {n < 6 ? (
                  <button type="button" className="seo-btn seo-btn--dark" onClick={() => set({ step: n + 1, maxStep: Math.max(s.maxStep, n + 1) })}>Continue →</button>
                ) : (
                  <div className="seo-row">
                    <button type="button" className="seo-btn seo-btn--line">Save as draft</button>
                    <button type="button" className="seo-btn seo-btn--line" onClick={() => set({ published: true, reviewSent: true })}>Send for review</button>
                    <button type="button" className="seo-btn seo-btn--brand" onClick={() => set({ published: true, reviewSent: false })}>Publish ad · {budgetText}</button>
                  </div>
                )}
              </div>
            </section>
          </div>

          <aside aria-label="Ad preview" className="ad-preview">
            <span className="ad-eyebrow">LIVE PREVIEW</span>
            <div role="group" aria-label="Preview placement" className="ad-seg ad-seg--dark">
              {pvDefs.map(([id, name]) => <button key={id} type="button" aria-pressed={pvId === id} onClick={() => set({ preview: id })}>{name}</button>)}
            </div>
            {(pvId === "fb" || pvId === "ig") && (
              <div className="ad-pv">
                <div className="ad-pv__who"><span className="ad-pv__av">H</span><span><b>Holdflight</b><small>Sponsored</small></span></div>
                {pvId === "fb" && <p>{s.primary || "Your primary text"}</p>}
                <div className="ad-pv__img">
                  <Img i={firstMedia} className="ad-img--fill" />
                  {s.format === "carousel" && s.media.length > 1 && <span>1/{s.media.length}</span>}
                </div>
                <div className="ad-pv__cta"><span><small>{domain}</small><b>{s.headline || "Your headline"}</b></span><em>{s.cta || "Your button"}</em></div>
                {pvId === "ig" && <p><strong>holdflight</strong> {s.primary || "Your primary text"}</p>}
              </div>
            )}
            {(pvId === "story" || pvId === "tt") && (
              <div className="ad-pv ad-pv--v">
                {s.format !== "image" || vtReady || pvId === "tt" ? <Img i={vtReady ? s.vt! : firstMedia} className="ad-img--fill" /> : (
                  <>
                    <div className="ad-pv__boxed"><Img i={firstMedia} className="ad-img--sq" /></div>
                    <span className="ad-pv__note">Square image · no vertical version</span>
                  </>
                )}
                <div className="ad-pv__top"><span className="ad-pv__av">H</span><b>Holdflight</b><small>Sponsored</small></div>
                <div className="ad-pv__bot"><span>{(s.primary || "Your text").slice(0, 90) + (s.primary.length > 90 ? "…" : "")}</span><em>{s.cta || "Your button"}</em></div>
              </div>
            )}
            <div className="ad-aud">
              <span className="ad-eyebrow">ESTIMATED AUDIENCE</span>
              <b>{audienceText}</b>
              <span className="ad-aud__bar"><span style={{ left: `${audPos}%` }} /></span>
              <span className="ad-aud__l"><span>Specific</span><span>{audienceWord}</span><span>Broad</span></span>
            </div>
          </aside>
        </div>
      )}

      {s.tab === "campaigns" && (
        <>
          <div className="ch-stats ch-stats--sm">
            {CAMP_KPIS.map(([label, value]) => (
              <section key={label} className="ch-stat"><span>{label}</span><b>{countUp(value, cnt)}</b></section>
            ))}
          </div>
          <section className="seo-card">
            <div className="seo-table">
              <table>
                <thead><tr><th>CAMPAIGN</th><th>STATUS</th><th>BUDGET</th><th>SPENT</th><th>RESULTS</th><th>COST / RESULT</th><th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>
                  {campaigns.map(({ id, c: [name, meta, sts, budget, spent, results, cpr] }) => (
                    <tr key={id}>
                      <td><span className="seo-cell"><b>{name}</b><small>{meta}</small></span></td>
                      <td><span className="ad-sts">{sts.map(([pl, st]) => <span key={pl} className="seo-pill" style={{ background: STATUS_CLR[st][0], color: STATUS_CLR[st][1] }}>{pl} · {st}</span>)}</span></td>
                      <td>{budget}</td><td>{spent}</td><td>{results}</td><td>{cpr}</td>
                      <td><button type="button" className="ad-del" aria-label={`Delete campaign: ${name}`} title="Delete campaign" onClick={() => set({ confirmDel: id })}><Svg d={D.trash} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {campaigns.length === 0 && <div className="seo-empty">No campaigns left. Create a new ad to start one.</div>}
          </section>
        </>
      )}

      <p className="ch-foot">Example data for the prototype.</p>

      {s.confirmDel && (
        <div className="pl-modal ad-modal" onKeyDown={(e) => { if (e.key === "Escape") set({ confirmDel: null }); }} onClick={() => set({ confirmDel: null })}>
          <section ref={delRef} role="alertdialog" aria-modal="true" aria-labelledby="del-title" aria-describedby="del-desc" className="pl-dialog ad-confirm" onClick={(e) => e.stopPropagation()}>
            <span className="ad-confirm__ico"><Svg d={D.trash} size={20} /></span>
            <h2 id="del-title">Delete this campaign?</h2>
            <p id="del-desc">“{confirmName}” will be lost forever. It is deleted permanently, along with its results, and it can’t be restored.</p>
            <div className="ad-confirm__btns">
              <button type="button" className="seo-btn seo-btn--line" onClick={() => set({ confirmDel: null })}>Cancel</button>
              <button type="button" className="seo-btn ad-danger" onClick={() => set({ deleted: [...s.deleted, s.confirmDel!], confirmDel: null })}>Delete forever</button>
            </div>
          </section>
        </div>
      )}

      {s.aiOpen && (
        <div className="pl-modal ad-modal" onKeyDown={(e) => { if (e.key === "Escape") set({ aiOpen: false }); }} onClick={() => set({ aiOpen: false })}>
          <section ref={aiRef} role="dialog" aria-modal="true" aria-label="Create image ad with AI" className="pl-dialog ad-ai" onClick={(e) => e.stopPropagation()}>
            <div className="pl-dialog__head ad-ai__head">
              <span>
                <span className="pl-theme__eyebrow">CREATE IMAGE AD WITH AI</span>
                <h2>What should the ad show?</h2>
                <span>Uses your brand colors, style and products from the brand profile.</span>
              </span>
              <button type="button" aria-label="Close" className="ad-x" onClick={() => set({ aiOpen: false })}><Svg d={D.x} /></button>
            </div>
            <div className="ad-ai__body">
              <div className="ad-sub">
                <span className="ad-label">Format</span>
                <div role="group" aria-label="Format" className="ad-opts ad-opts--2">
                  {([["single", "Single image", "1080×1080 + 1080×1920, for every placement"], ["carousel", "Carousel", "1080×1080 per card, 2–10 cards"]] as const).map(([id, name, desc]) => (
                    <button key={id} type="button" className="ad-opt" aria-pressed={s.aiFormat === id} onClick={() => set({ aiFormat: id, aiPick: 0, aiResult: false })}><b>{name}</b><span>{desc}</span></button>
                  ))}
                </div>
                {s.aiFormat === "carousel" && (
                  <span className="ad-row"><span className="ad-label">Number of cards</span>
                    <Stepper value={String(s.aiSlides)} down="Fewer cards" up="More cards" onDown={() => set({ aiSlides: Math.max(2, s.aiSlides - 1), aiResult: false })} onUp={() => set({ aiSlides: Math.min(5, s.aiSlides + 1), aiResult: false })} />
                  </span>
                )}
              </div>
              <div role="tablist" aria-label="How to create" className="ad-seg">
                {([["suggest", "Suggestions"], ["prompt", "Write a prompt"]] as const).map(([id, name]) => (
                  <button key={id} type="button" role="tab" aria-selected={s.aiMode === id} aria-pressed={s.aiMode === id} onClick={() => set({ aiMode: id, aiResult: false })}>{name}</button>
                ))}
              </div>
              {s.aiMode === "suggest" && (
                <div className="ad-opts ad-opts--1">
                  {(s.aiFormat === "carousel" ? sugCar.map((g) => [g[0], g[1]]) : AI_SINGLE).map(([title, desc], i) => (
                    <button key={title} type="button" className="ad-opt" aria-pressed={s.aiPick === i} onClick={() => set({ aiPick: i, aiResult: false })}><b>{title}</b><span>{desc}</span></button>
                  ))}
                </div>
              )}
              {s.aiMode === "prompt" && (
                <>
                  <label className="ad-field">Describe the image
                    <textarea className="ad-input" value={s.aiPrompt} onChange={(e) => set({ aiPrompt: e.target.value })} placeholder="E.g. a calm office at night where a glowing phone answers a call, brand green and blue, no people" />
                  </label>
                  <div className="ad-chips">
                    {AI_STYLES.map(([id, name]) => (
                      <button key={id} type="button" className="ad-chip" aria-pressed={!!s.aiStyle[id]} onClick={() => set({ aiStyle: { ...s.aiStyle, [id]: !s.aiStyle[id] } })}>{name}</button>
                    ))}
                  </div>
                </>
              )}
              {s.aiResult && (
                <div className="ad-sub">
                  <span className="ad-label">{s.aiFormat === "carousel" ? `${s.aiSlides} carousel cards · 1080×1080` : "Two sizes from one idea"}</span>
                  {s.aiFormat === "single" ? (
                    <div className="ad-res">
                      <figure><Img i={aiImgIdx} className="ad-img--sq" /><figcaption>1080×1080 · Feeds</figcaption></figure>
                      <figure><Img i={aiImgIdx} className="ad-img--v" /><figcaption>1080×1920 · Stories, Reels</figcaption></figure>
                    </div>
                  ) : (
                    <div className="ad-res">
                      {aiCards.map((c) => (
                        <figure key={c.n}><Img i={c.src} className="ad-img--sq" /><span className="ad-media__n">{c.n}</span><figcaption>{c.caption}</figcaption></figure>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="pl-dialog__foot ad-ai__foot">
              <span className="seo-fine">Uses AI credits · review images before publishing</span>
              <div className="seo-row">
                {!s.aiResult ? (
                  <button type="button" className="seo-btn seo-btn--brand" onClick={() => set({ aiResult: true })}>Generate</button>
                ) : (
                  <>
                    <button type="button" className="seo-btn seo-btn--line" onClick={() => set({ aiResult: true, aiSeed: s.aiSeed + 1 })}>Try again</button>
                    <button type="button" className="seo-btn seo-btn--brand" onClick={aiUse}>Use in ad</button>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
