"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useActiveCompany, useActiveCompanyId } from "@/lib/companies";
import { contentService } from "@/lib/api/services/content.service";
import { plannersService } from "@/lib/api/services/planners.service";
import { themesService } from "@/lib/api/services/themes.service";
import { CHANNELS, MONTHS_SHORT, WD_SHORT, thumbBg, type ChannelId, type Post, type Status } from "./data";

type Step = "channels" | "method" | "themes" | "specify" | "manual" | "product" | "video" | "upload" | "result";
type Method = "themes" | "specify" | "manual" | "product" | "video" | "upload";

type ThemeCard = { title: string; description: string; pillar: string };
const pillarLabel = (p: string) => { const t = p.replace(/[_-]+/g, " ").trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : ""; };

/** Accepts both shapes: `data: [...]` or `data: { month, themes: [...] }` (GET and regenerate). */
function parseThemes(res: unknown): { themes: ThemeCard[]; month: string } {
  const r = (res ?? {}) as { month?: string; data?: unknown };
  const d = r.data as { month?: string; themes?: unknown[] } | unknown[] | undefined;
  const raw = Array.isArray(d) ? d : Array.isArray(d?.themes) ? d.themes : [];
  const month = (!Array.isArray(d) && d?.month) || r.month || "";
  const themes = raw
    .map((x) => {
      const t = (x ?? {}) as Record<string, unknown>;
      return { title: String(t.theme_title ?? t.title ?? ""), description: String(t.theme_description ?? t.description ?? ""), pillar: String(t.pillar ?? "").trim() };
    })
    .filter((t) => t.title || t.description);
  return { themes, month };
}
const FALLBACK_PRODUCTS = ["Phone AI Receptionist", "Chat AI Assistant", "Lead Qualifier Agent", "Content Planner", "SEO/AEO Insights"];
const TAGS: Record<ChannelId, string> = { li: "#ai #smallbusiness #productivity", ig: "#ai #smallbusiness #holdflight #entrepreneur", fb: "#ai #holdflight", tt: "#ai #smallbusiness #fyp", blog: "", nl: "" };

const METHOD_ICONS: Record<Method, string> = {
  themes: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
  video: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z",
  specify: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  manual: "M4 4h16v16H4zM4 15l4-4 4 4 3-3 5 5",
  product: "M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
};
const METHOD_TONE: Record<Method, [string, string]> = {
  themes: ["#DDFBE5", "#0F6B32"], video: ["#DDFBE5", "#0F6B32"], specify: ["#FFF4DB", "#8A4B00"],
  manual: ["#E3EEFF", "#1E4E9C"], upload: ["#E3EEFF", "#1E4E9C"], product: ["#FDE7E5", "#B42318"],
};

// Channels can only be combined within a group: once one is picked, the other groups are locked.
const GROUP: Record<ChannelId, 1 | 2 | 3> = { ig: 1, fb: 1, li: 1, tt: 2, nl: 3, blog: 3 };

const pad = (n: number) => String(n).padStart(2, "0");
const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseIso = (s: string) => { const [y, m, d] = s.split("-").map(Number); return y && m && d ? new Date(y, m - 1, d) : null; };

export function CreatePostDialog({
  today,
  initialDate,
  onClose,
  onCreate,
}: {
  today: Date;
  initialDate: Date;
  onClose: () => void;
  onCreate: (posts: Post[], st: Status, when: string) => void;
}) {
  const { company } = useActiveCompany();
  const products = useMemo(() => {
    const list = Array.isArray(company?.products) ? (company!.products as unknown[]).filter((p): p is string => typeof p === "string" && !!p.trim()) : [];
    return list.length ? list : FALLBACK_PRODUCTS;
  }, [company]);

  const [step, setStep] = useState<Step>("channels");
  const [date, setDate] = useState(initialDate);
  const [time, setTime] = useState("09:00");
  const [chs, setChs] = useState<Record<ChannelId, boolean>>({ li: true, ig: true, fb: false, tt: false, blog: false, nl: false });
  const [method, setMethod] = useState<Method | null>(null);
  const companyId = useActiveCompanyId();
  const [themeList, setThemeList] = useState<ThemeCard[]>([]);
  const [themeMonth, setThemeMonth] = useState("");
  const [themesLoading, setThemesLoading] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [rewriting, setRewriting] = useState<ChannelId | null>(null);
  const [genImgs, setGenImgs] = useState<Partial<Record<ChannelId, string>>>({});
  const [imgGen, setImgGen] = useState<ChannelId | null>(null);
  const [imgErr, setImgErr] = useState("");
  const [rewriteErr, setRewriteErr] = useState("");
  const [saving, setSaving] = useState<Status | null>(null);
  const [saveErr, setSaveErr] = useState("");
  const [genErr, setGenErr] = useState("");
  const [gen, setGen] = useState<Partial<Record<ChannelId, { caption: string; tags: string; hashtags: string[]; channel: string; overlay: string; prompt: string }>>>({});
  const busy = regenerating || generating || rewriting !== null || imgGen !== null || saving !== null;
  const [themesErr, setThemesErr] = useState("");
  const themeReq = useRef(0);
  const [themePick, setThemePick] = useState<number | null>(null);
  const [themeName, setThemeName] = useState("");
  const [themeDesc, setThemeDesc] = useState("");
  const [caption, setCaption] = useState("");
  const [tags, setTags] = useState("");
  const [imgKind, setImgKind] = useState<"upload" | "ai" | null>(null);
  const [imgUrl, setImgUrl] = useState<string | undefined>();
  const [picked, setPicked] = useState<number[]>([]);
  const [vPrompt, setVPrompt] = useState("");
  const [vTitle, setVTitle] = useState("");
  const [vFile, setVFile] = useState<File | null>(null);
  const [inter, setInter] = useState({ comment: true, duet: false, stitch: false });
  const [promo, setPromo] = useState(true);
  const [resTab, setResTab] = useState<ChannelId | null>(null);
  const [edits, setEdits] = useState<Partial<Record<ChannelId, string>>>({});
  const [seed, setSeed] = useState(0);

  const ref = useRef<HTMLElement>(null);
  const imgInput = useRef<HTMLInputElement>(null);
  const vidInput = useRef<HTMLInputElement>(null);
  const objectUrls = useRef<string[]>([]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const urls = objectUrls.current;
    return () => { prev?.focus(); urls.forEach((u) => URL.revokeObjectURL(u)); };
  }, []);

  const selCh = CHANNELS.filter((c) => chs[c.id]);
  const activeGroup = selCh.length ? GROUP[selCh[0].id] : null;
  const ttOnly = selCh.length === 1 && selCh[0].id === "tt";
  const ttMixed = !!chs.tt && selCh.length > 1;
  const textOnly = selCh.length > 0 && selCh.every((c) => c.id === "blog" || c.id === "nl");
  const single = selCh.length === 1 ? selCh[0] : null;

  const methods: { id: Method; title: string; desc: string; rec: boolean }[] = ttOnly
    ? [
        { id: "video", title: "Generate video", desc: "Write a prompt and let AI create a TikTok video.", rec: true },
        { id: "upload", title: "Upload from device", desc: "Choose a video from your computer and post it to TikTok.", rec: false },
      ]
    : [
        { id: "themes", title: "From themes", desc: "Let AI suggest themes and choose the one that fits best.", rec: true },
        { id: "specify", title: "From custom themes", desc: "Write your own theme and create a customized post.", rec: false },
        { id: "manual", title: "Manual post", desc: "Write your own text and upload your own image.", rec: false },
        ...(textOnly ? [] : [{ id: "product" as Method, title: "Post from product", desc: "Use a product image to create a post.", rec: false }]),
      ];

  const requestClose = () => {
    if (busy) { window.alert(imgGen ? "The image is being generated. Please wait until it finishes before closing." : saving ? "Your posts are being saved. Please wait until it finishes before closing." : generating ? "Your posts are being created. Please wait until it finishes before closing." : "Themes are being regenerated. Please wait until it finishes before closing."); return; }
    onClose();
  };
  const loadThemes = (regenerate = false) => {
    if (!companyId) { setThemesErr("No active company selected."); setThemeList([]); return; }
    const req = ++themeReq.current;
    const monthId = date.getMonth() + 1;
    setThemesLoading(true); setRegenerating(regenerate); setThemesErr(""); setThemePick(null); setThemeList([]);
    const request: Promise<unknown> = regenerate
      ? themesService.regenerateMonthTheme(companyId, monthId)
      : themesService.getTheme(companyId, monthId);
    request
      .then((res) => {
        if (req !== themeReq.current) return;
        const { themes, month } = parseThemes(res);
        setThemeList(themes);
        setThemeMonth(month);
      })
      .catch(() => { if (req === themeReq.current) setThemesErr("We couldn’t load theme suggestions. Please try again."); })
      .finally(() => { if (req === themeReq.current) { setThemesLoading(false); setRegenerating(false); } });
  };

  // What the post says, from whichever method was used.
  let pb = { title: "New post", hook: "", body: "", img: 1, imageUrl: undefined as string | undefined, manual: false, video: false };
  if (method === "themes" && themePick !== null) { const t = themeList[themePick]; if (t) pb = { ...pb, title: t.title, hook: t.title, body: t.description, img: themePick % 3 }; }
  if (method === "specify") pb = { ...pb, title: themeName || "Your theme", hook: themeName || "Your theme", body: themeDesc || "Your description becomes the post.", img: 2 };
  if (method === "manual") pb = { ...pb, title: (caption || "Manual post").slice(0, 60), hook: caption, body: "", img: imgKind === "ai" ? 2 : 0, imageUrl: imgKind === "upload" ? imgUrl : undefined, manual: true };
  if (method === "product") { const ps = picked.map((i) => products[i]); pb = { ...pb, title: "Spotlight: " + (ps.join(" & ") || "product"), hook: "Meet " + (ps.join(" and ") || "our product") + ".", body: ps.map((p) => `${p}.`).join(" "), img: (picked[0] ?? 0) % 3 }; }
  if (method === "video" || method === "upload") pb = { ...pb, title: vTitle || "TikTok video", hook: vTitle || "New video", body: vPrompt, video: true };

  const opener = ["", "Quick question: ", "Here’s the thing: "][seed % 3];
  const captionFor = (id: ChannelId) => {
    if (pb.manual) return caption;
    if (method === "themes" && gen[id]) return gen[id]!.caption;
    const h = opener + pb.hook, b = pb.body;
    return { li: `${h}\n\n${b}\n\nWhat would you do with the time you get back?`, ig: `${h}\n\n${b}\n\nLink in bio.`, fb: `${h}\n\n${b}`, tt: h, blog: `Blog post: ${pb.title}\n\n${b}`, nl: `Subject: ${pb.title}\nPreview: ${pb.hook}` }[id];
  };
  const needImg = method === "themes" && !pb.imageUrl ? selCh.filter((c) => !!gen[c.id]?.prompt && !genImgs[c.id]) : [];
  const resCh = selCh.find((c) => c.id === resTab) ?? selCh[0] ?? CHANNELS[0];
  const resCaption = edits[resCh.id] ?? captionFor(resCh.id);
  const resVideo = resCh.id === "tt" || pb.video;
  const dateLabel = `${WD_SHORT[date.getDay()]} ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;

  async function commit(st: Status) {
    if (saving) return;
    const [h, m] = time.split(":").map(Number);
    const when = new Date(date.getFullYear(), date.getMonth(), date.getDate(), h || 0, m || 0);
    const saves = { ig: contentService.saveInstagramPostToDb, fb: contentService.saveFacebookPostToDb, li: contentService.saveLinkedinPostToDb } as const;
    const targets = method === "themes" && companyId ? selCh.filter((c) => gen[c.id] && c.id in saves) : [];
    if (targets.length) {
      setSaving(st); setSaveErr("");
      try {
        await Promise.all(targets.map((c) => {
          const g = gen[c.id]!;
          return saves[c.id as "ig" | "fb" | "li"](companyId!, {
            image_url: genImgs[c.id] ?? null,
            caption: edits[c.id] ?? captionFor(c.id),
            hashtags: g.hashtags,
            status: st === "sched" ? "scheduled" : "draft",
            scheduled_datetime: when.toISOString(),
            scheduled_month: when.getMonth() + 1,
            overlay_text: g.overlay || null,
            month_id: when.getMonth() + 1,
            theme_index: themePick,
          });
        }));
      } catch {
        setSaveErr(st === "sched" ? "We couldn’t schedule the posts. Please try again." : "We couldn’t save the drafts. Please try again.");
        setSaving(null);
        return;
      }
      setSaving(null);
    }
    const stamp = Date.now();
    const posts: Post[] = selCh.map((c, i) => ({
      id: `new-${stamp}-${i}`,
      date: when,
      ch: c.id, title: pb.title, time, st, isNew: true, img: pb.img, imageUrl: pb.imageUrl ?? genImgs[c.id],
    }));
    onCreate(posts, st, `${posts.length} ${posts.length === 1 ? "post" : "posts"} ${st === "sched" ? "scheduled" : "saved as drafts"} for ${dateLabel} — outlined in green.`);
  }

  const generatePosts = async () => {
    const t = themePick !== null ? themeList[themePick] : undefined;
    if (!t || !companyId) return;
    const body = { theme_title: t.title, theme_description: t.description };
    const calls: Partial<Record<ChannelId, () => Promise<{ caption: string; hashtags: string[]; channel?: string; overlay_text?: string; image_prompt?: string }>>> = {
      li: () => plannersService.generateLinkedinPlanner(companyId, body),
      fb: () => plannersService.generateFacebookPlanner(companyId, body),
      ig: () => plannersService.generateInstagramPlanner(companyId, body),
    };
    const ids = selCh.map((c) => c.id).filter((id) => calls[id]);
    setGen({}); setGenImgs({}); setImgErr(""); setGenerating(true); setGenErr(""); toResult();
    try {
      const out = await Promise.all(ids.map((id) => calls[id]!()));
      const next: typeof gen = {};
      ids.forEach((id, i) => {
        const r = out[i];
        const hashtags = r?.hashtags ?? [];
        next[id] = { caption: String(r?.caption ?? ""), tags: hashtags.map((h) => (h.startsWith("#") ? h : `#${h}`)).join(" "), hashtags, channel: String(r?.channel ?? CHANNELS.find((c) => c.id === id)?.name ?? id), overlay: String(r?.overlay_text ?? ""), prompt: String(r?.image_prompt ?? "") };
      });
      setGen(next);
    } catch {
      setGenErr("We couldn’t create the posts. Please try again.");
    } finally {
      setGenerating(false);
    }
  };
  const rewrite = async (id: ChannelId, current: string) => {
    const g = gen[id];
    if (!g || !companyId) { setEdits((s) => { const n = { ...s }; delete n[id]; return n; }); setSeed((v) => v + 1); return; }
    setRewriting(id); setRewriteErr("");
    try {
      const res = await plannersService.regenerateCaptionRoute({ channel: g.channel, caption: current, hashtags: g.hashtags, overlay_text: g.overlay, company_id: companyId });
      const next = String((res as { caption?: string } | undefined)?.caption ?? "").trim();
      if (!next) throw new Error("empty");
      setEdits((s) => ({ ...s, [id]: next }));
    } catch {
      setRewriteErr("We couldn’t rewrite the text. Please try again.");
    } finally {
      setRewriting(null);
    }
  };
  const findImageUrl = (v: unknown, depth = 0): string => {
    if (typeof v === "string") return /^(https?:|data:image)/.test(v) ? v : "";
    if (!v || typeof v !== "object" || depth > 3) return "";
    if (Array.isArray(v)) { for (const x of v) { const u = findImageUrl(x, depth + 1); if (u) return u; } return ""; }
    const o = v as Record<string, unknown>;
    for (const k of ["image_url", "url", "image", "media_url", "media_urls", "data"]) { const u = findImageUrl(o[k], depth + 1); if (u) return u; }
    for (const k of Object.keys(o)) { const u = findImageUrl(o[k], depth + 1); if (u) return u; }
    return "";
  };
  const generateImage = async (id: ChannelId) => {
    const g = gen[id];
    if (!g || !companyId || imgGen) return;
    const call = { ig: contentService.generateImageInstagram, fb: contentService.generateImageFacebook, li: contentService.generateImageLinkedin }[id as "ig" | "fb" | "li"];
    if (!call) return;
    setImgGen(id); setImgErr("");
    try {
      const url = findImageUrl(await call(companyId, { image_prompt: g.prompt }));
      if (!url) throw new Error("no image");
      setGenImgs((m) => ({ ...m, [id]: url }));
    } catch {
      setImgErr("We couldn’t generate the image. Please try again.");
    } finally {
      setImgGen(null);
    }
  };
  const toResult = () => { setEdits({}); setResTab(null); setStep("result"); };
  const stepFor: Record<Method, Step> = { themes: "themes", specify: "specify", manual: "manual", product: "product", video: "video", upload: "upload" };
  const backTo: Record<Step, Step | null> = { channels: null, method: "channels", themes: "method", specify: "method", manual: "method", product: "method", video: "method", upload: "method", result: method ? stepFor[method] : "method" };

  let primary: { label: string; disabled: boolean; run: () => void } = { label: "Continue", disabled: false, run: () => {} };
  switch (step) {
    case "channels": primary = { label: "Continue", disabled: selCh.length === 0, run: () => { setMethod(methods.some((m) => m.id === method) ? method : methods[0].id); setStep("method"); } }; break;
    case "method": primary = { label: "Continue", disabled: !method, run: () => { if (!method) return; if (method === "themes") loadThemes(); setStep(stepFor[method]); } }; break;
    case "themes": primary = { label: "Create posts", disabled: themePick === null || themesLoading, run: generatePosts }; break;
    case "specify": primary = { label: "Create post", disabled: !themeName.trim(), run: toResult }; break;
    case "manual": primary = { label: "Create post", disabled: !caption.trim(), run: toResult }; break;
    case "product": primary = { label: "Continue", disabled: picked.length === 0, run: toResult }; break;
    case "video": primary = { label: "Generate video", disabled: !vPrompt.trim(), run: toResult }; break;
    case "upload": primary = { label: "Continue", disabled: !vFile, run: toResult }; break;
    case "result": primary = { label: saving === "sched" ? "Scheduling…" : `Schedule ${selCh.length} ${selCh.length === 1 ? "post" : "posts"}`, disabled: selCh.length === 0 || generating || !!genErr || saving !== null || imgGen !== null || needImg.length > 0, run: () => commit("sched") }; break;
  }
  const back = backTo[step];
  const green = step === "themes" || step === "video" || step === "result";

  const titles: Record<Step, string> = {
    channels: "Create new post",
    method: ttOnly ? "Create new TikTok video" : single ? `Create new ${single.name} post` : "Create new posts",
    themes: "Pick a theme", specify: "Create a theme", manual: "Create manual post", product: "Create post from product",
    video: "Generate TikTok video", upload: "Upload TikTok video", result: pb.video ? "Review your video" : "Review your posts",
  };
  const subs: Record<Step, string> = {
    channels: "Choose where to publish and when.",
    method: `Choose how you want to create ${ttOnly ? "your TikTok video" : "your content"}`,
    themes: "AI suggestions for this month. Pick one and we create a post for each channel.",
    specify: "Write your own custom theme.", manual: "Write your own text and add an image.",
    product: "Pick one or two products, or upload from your device.", video: "Describe the video, choose options, then generate.",
    upload: "Choose a video and set how it’s posted.", result: "One version per channel. Edit anything before you schedule.",
  };

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") { e.stopPropagation(); requestClose(); return; }
    if (e.key !== "Tab" || !ref.current) return;
    const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), textarea, select"));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  const minIso = isoDate(today);
  const chips = [`${dateLabel} · ${time}`, ...selCh.map((c) => c.name)];

  return (
    <div className="pc-modal" onClick={(e) => { if (e.target !== e.currentTarget) return;
      if (step !== "channels" && !busy) { window.alert("Please use the Close or Cancel button to leave. Clicking outside the window won’t close it, so your progress isn’t lost by accident."); return; }
      requestClose();
    }} onKeyDown={onKey}>
      <section ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={titles[step]} className={`pc-dialog${step === "result" ? " pc-dialog--xl" : step === "themes" ? " pc-dialog--lg" : ""}`}>
        <div className="pc-head">
          <span className="pc-glyph">{single ? single.g : selCh.length ? selCh.length : "+"}</span>
          <span className="pc-head__t">
            <b>{titles[step]}</b>
            <span>{subs[step]}</span>
            <span className="pc-chips">{chips.map((c) => <span key={c} className="pc-chip"><i />{c}</span>)}</span>
          </span>
          <button type="button" className="pc-x" aria-label="Close" onClick={requestClose}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="pc-body">
          {step === "channels" && (
            <>
              <span className="pc-eyebrow">CHANNELS</span>
              <div className="pc-grid">
                {CHANNELS.map((c) => {
                  const locked = activeGroup !== null && GROUP[c.id] !== activeGroup;
                  return (
                  <button key={c.id} type="button" role="checkbox" aria-checked={chs[c.id]} disabled={locked}
                    title={locked ? "Can’t be combined with the selected channels" : undefined} className="pc-pick"
                    onClick={() => { setChs((s) => ({ ...s, [c.id]: !s[c.id] })); setMethod(null); }}>
                    <span className="pc-g">{c.g}</span>
                    <span className="pc-pick__n">{c.name}</span>
                    <span className="pc-box" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    </span>
                  </button>
                  );
                })}
              </div>
              <div className="pc-two">
                <label className="pc-field">Date
                  <input type="date" value={isoDate(date)} min={minIso} onChange={(e) => { const d = parseIso(e.target.value); if (d && d >= today) setDate(d); }} />
                </label>
                <label className="pc-field">Time
                  <input type="time" value={time} onChange={(e) => setTime(e.target.value || "09:00")} />
                </label>
              </div>
              <Hint>One post per channel. Each version is adapted to the channel’s format and length. Instagram, Facebook and LinkedIn can be combined, as can Newsletter and Blog; TikTok is created on its own.</Hint>
            </>
          )}

          {step === "method" && (
            <>
              <span className="pc-eyebrow">CHOOSE METHOD</span>
              <div role="radiogroup" aria-label="Method" className="pc-methods">
                {methods.map((m) => (
                  <button key={m.id} type="button" role="radio" aria-checked={method === m.id} className="pc-method" onClick={() => setMethod(m.id)}>
                    <span className="pc-method__i" style={{ background: METHOD_TONE[m.id][0], color: METHOD_TONE[m.id][1] }}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={METHOD_ICONS[m.id]} /></svg>
                    </span>
                    <span className="pc-method__t">
                      <b>{m.title}{m.rec && <em>RECOMMENDED</em>}</b>
                      <span>{m.desc}</span>
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A9A98" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                  </button>
                ))}
              </div>
              {ttMixed && <div className="pc-warn">TikTok needs a video. We make a short video version from the same content, and you can review it before it’s scheduled.</div>}
              <Hint>You can always edit the post before publishing.</Hint>
            </>
          )}

          {step === "themes" && (
            <>
              <div className="pc-row">
                <span className="pc-basis">Based on
                  {["Brand profile", "Season", "Products", themeMonth ? `Month: ${themeMonth}` : "Month theme"].map((b) => <span key={b} className="pc-chip pc-chip--plain">{b}</span>)}
                </span>
                <button type="button" className="pc-ghost" disabled={themesLoading || generating} onClick={() => loadThemes(true)}>
                  <svg className={regenerating ? "pc-spin" : undefined} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" /></svg>
                  Regenerate
                </button>
              </div>
              {themesLoading ? (
                <div className="pc-themes" role="status" aria-busy="true" aria-label="Loading theme suggestions">
                  {[0, 1].map((i) => (
                    <div key={i} className="pc-theme pc-theme--sk" aria-hidden="true">
                      <span className="pc-theme__top"><span className="sk" style={{ width: 96, height: 12 }} /><span className="sk" style={{ width: 18, height: 18, borderRadius: 99 }} /></span>
                      <span className="sk" style={{ width: "80%", height: 22 }} />
                      <span className="sk" style={{ width: "100%", height: 12 }} />
                      <span className="sk" style={{ width: "92%", height: 12 }} />
                      <span className="sk" style={{ width: "60%", height: 12 }} />
                    </div>
                  ))}
                </div>
              ) : themesErr ? (
                <div role="alert" className="pc-small">{themesErr} <button type="button" className="pc-ghost" onClick={() => loadThemes()}>Retry</button></div>
              ) : themeList.length === 0 ? (
                <span className="pc-small">No theme suggestions yet for this month.</span>
              ) : (
                <div role="radiogroup" aria-label="Theme suggestions" className="pc-themes">
                  {themeList.map((t, i) => (
                    <button key={`${t.title}-${i}`} type="button" role="radio" aria-checked={themePick === i} className="pc-theme" onClick={() => setThemePick(i)}>
                      <span className="pc-theme__top"><b>SUGGESTION {i + 1}</b><span className="pc-radio"><i /></span></span>
                      {t.pillar && <span className="pc-chip pc-chip--plain pc-theme__pillar">{pillarLabel(t.pillar)}</span>}
                      <span className="pc-theme__title">{t.title}</span>
                      <span className="pc-theme__desc">{t.description}</span>
                    </button>
                  ))}
                </div>
              )}
              {genErr && <div role="alert" className="pc-small">{genErr}</div>}
              <span className="pc-small">Regenerate as many times as you like.</span>
            </>
          )}

          {step === "specify" && (
            <>
              <Tip>Write your own theme. We use it together with your brand profile and tone of voice to make one post per channel.</Tip>
              <label className="pc-field">Theme name
                <input type="text" value={themeName} onChange={(e) => setThemeName(e.target.value)} placeholder="E.g. Year-end without missed calls" />
              </label>
              <label className="pc-field">Description
                <textarea value={themeDesc} onChange={(e) => setThemeDesc(e.target.value)} placeholder="What is this theme about, and what kind of content do you want?" style={{ minHeight: 110 }} />
              </label>
            </>
          )}

          {step === "manual" && (
            <>
              <label className="pc-field">Caption
                <textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Write your post caption…" style={{ minHeight: 120 }} />
              </label>
              <label className="pc-field">Hashtags
                <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="#ai #smallbusiness #holdflight" />
                <span className="pc-small">Separate hashtags with spaces</span>
              </label>
              <div className="pc-field">
                <span>Image</span>
                <div className="pc-two">
                  <button type="button" className="pc-drop" aria-pressed={imgKind === "upload"} onClick={() => imgInput.current?.click()}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 20h16" /></svg>
                    {imgKind === "upload" ? "Image added" : "Upload image"}
                  </button>
                  <button type="button" className="pc-drop pc-drop--ai" aria-pressed={imgKind === "ai"} onClick={() => setImgKind("ai")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d={METHOD_ICONS.themes} /></svg>
                    Generate with AI
                  </button>
                </div>
                <input ref={imgInput} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const u = URL.createObjectURL(f);
                  objectUrls.current.push(u);
                  setImgUrl(u); setImgKind("upload");
                }} />
                {imgKind && (
                  <span className="pc-picked">
                    <span className="pc-picked__img" style={{ background: imgKind === "upload" && imgUrl ? `url("${imgUrl}") center / cover no-repeat` : thumbBg({ img: 2 } as Post) }} />
                    {imgKind === "ai" ? "AI image in your brand style" : "Uploaded image"}
                  </span>
                )}
              </div>
            </>
          )}

          {step === "product" && (
            <>
              <Tip>Pick one or two products. We use their details to write a post for each channel.</Tip>
              <span className="pc-between">From your product list<span>{picked.length} of 2 selected</span></span>
              <div className="pc-grid">
                {products.map((name, i) => {
                  const on = picked.includes(i), full = picked.length >= 2 && !on;
                  return (
                    <button key={name + i} type="button" role="checkbox" aria-checked={on} aria-disabled={full} className="pc-pick" style={{ opacity: full ? 0.5 : 1 }}
                      onClick={() => { if (on) setPicked((p) => p.filter((x) => x !== i)); else if (!full) setPicked((p) => [...p, i]); }}>
                      <span className="pc-g" style={{ background: thumbBg({ img: i % 3 } as Post) }} />
                      <span className="pc-pick__n">{name}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === "upload" && (
            <>
              <button type="button" className="pc-video" data-has={!!vFile} onClick={() => vidInput.current?.click()}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 20h16" /></svg>
                <b>{vFile ? vFile.name : "Choose a video from your computer"}</b>
                <span>MP4 or MOV · up to 600 seconds</span>
              </button>
              <input ref={vidInput} type="file" accept="video/mp4,video/quicktime" hidden onChange={(e) => setVFile(e.target.files?.[0] ?? null)} />
            </>
          )}

          {step === "video" && (
            <section className="pc-card">
              <b>Video generation</b>
              <label className="pc-field">Prompt
                <textarea value={vPrompt} onChange={(e) => setVPrompt(e.target.value)} placeholder="Describe the TikTok video you want to generate" style={{ minHeight: 80 }} />
              </label>
              <div className="pc-three">
                <label className="pc-field">Ratio<select defaultValue="9:16"><option>9:16</option><option>1:1</option><option>16:9</option></select></label>
                <label className="pc-field">Resolution<select defaultValue="1080p"><option>1080p</option><option>720p</option></select></label>
                <label className="pc-field">Duration<select defaultValue="10 seconds"><option>10 seconds</option><option>15 seconds</option><option>30 seconds</option><option>60 seconds</option></select></label>
              </div>
            </section>
          )}

          {(step === "video" || step === "upload") && (
            <section className="pc-card">
              <b>TikTok post settings</b>
              <label className="pc-field">Post title
                <input type="text" value={vTitle} onChange={(e) => setVTitle(e.target.value)} placeholder="Title shown with the video" />
              </label>
              <label className="pc-field">Privacy status
                <select defaultValue="Everyone"><option>Everyone</option><option>Followers</option><option>Only me</option></select>
              </label>
              <span className="pc-sub">Interaction settings</span>
              {([["comment", "Allow comment"], ["duet", "Allow Duet"], ["stitch", "Allow Stitch"]] as const).map(([id, label]) => (
                <label key={id} className="pc-check">
                  <input type="checkbox" checked={inter[id]} onChange={() => setInter((s) => ({ ...s, [id]: !s[id] }))} />
                  {label}
                </label>
              ))}
              <div className="pc-promo">
                <span><small>Commercial content</small><b>Disclose promotional content</b><small>Turn on if this post promotes you, a brand, product or service.</small></span>
                <button type="button" role="switch" aria-checked={promo} aria-label="Disclose promotional content" className="pc-switch" onClick={() => setPromo((v) => !v)}><i /></button>
              </div>
            </section>
          )}

          {step === "result" && !generating && genErr && (
            <div role="alert" className="pc-small">{genErr} <button type="button" className="pc-ghost" onClick={generatePosts}>Retry</button></div>
          )}

          {step === "result" && !genErr && (
            <>
              <div role="tablist" aria-label="Channel versions" aria-busy={generating} className="pc-tabs">
                {selCh.map((c) => (
                  <button key={c.id} type="button" role="tab" aria-selected={resCh.id === c.id} onClick={() => setResTab(c.id)}>
                    <span className="pc-g pc-g--sm">{c.g}</span>{c.name}
                  </button>
                ))}
              </div>
              <div className="pc-res">
                <div className="pc-preview">
                  <div className="pc-preview__who">
                    <span className="pc-avatar">H</span>
                    <span><b>Holdflight</b><small>{dateLabel} at {time} · {resCh.name}</small></span>
                  </div>
                  {generating ? (
                    <div className="pc-sk" role="status" aria-busy="true" aria-label="Creating post">
                      <span className="sk pc-sk__img" />
                      <span className="sk" style={{ height: 12, width: "100%" }} />
                      <span className="sk" style={{ height: 12, width: "92%" }} />
                      <span className="sk" style={{ height: 12, width: "76%" }} />
                      <span className="sk" style={{ height: 12, width: "40%" }} />
                    </div>
                  ) : (
                    <>
                  <div className={resVideo ? "pc-preview__video" : "pc-preview__img"} style={{ background: (pb.imageUrl ?? genImgs[resCh.id]) ? `url("${pb.imageUrl ?? genImgs[resCh.id]}") center / cover no-repeat` : thumbBg({ img: pb.img } as Post) }}>
                    {imgGen === resCh.id && <span className="sk pc-genimg__sk" role="status" aria-label="Generating image" />}
                    {!resVideo && !!gen[resCh.id]?.prompt && method === "themes" && (
                      <button type="button" className="pc-genimg" disabled={imgGen !== null} onClick={() => generateImage(resCh.id)}>
                        <svg className={imgGen === resCh.id ? "pc-spin" : undefined} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg>
                        {imgGen === resCh.id ? "Generating…" : genImgs[resCh.id] ? "Regenerate image with AI" : "Generate image with AI"}
                      </button>
                    )}
                    {resVideo && (
                      <>
                        <span className="pc-play"><svg width="18" height="18" viewBox="0 0 24 24" fill="#0E1A1A" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg></span>
                        <span className="pc-ratio">0:10 · 9:16</span>
                      </>
                    )}
                  </div>
                  {imgErr && !resVideo && <p className="pc-note" role="alert" style={{ padding: "8px 14px 0" }}>{imgErr}</p>}
                  <p className="pc-preview__cap">{resCaption}</p>
                  <p className="pc-preview__tags">{pb.manual ? tags : method === "themes" && gen[resCh.id] ? gen[resCh.id]!.tags : TAGS[resCh.id]}</p>
                    </>
                  )}
                </div>
                <div className="pc-edit">
                  {generating ? (
                    <div className="pc-sk pc-sk--edit" role="status" aria-busy="true" aria-label="Creating post">
                      <span className="sk" style={{ height: 12, width: 150 }} />
                      <span className="sk" style={{ height: 150, width: "100%", borderRadius: 12 }} />
                      <span className="sk" style={{ height: 38, width: "100%", borderRadius: 12 }} />
                      <span className="sk" style={{ height: 12, width: "80%" }} />
                    </div>
                  ) : (
                    <>
                  <label className="pc-field">Edit text for {resCh.name}
                    <textarea value={resCaption} disabled={rewriting === resCh.id} onChange={(e) => setEdits((s) => ({ ...s, [resCh.id]: e.target.value }))} style={{ minHeight: 150, fontSize: 13 }} />
                  </label>
                  <button type="button" className="pc-ghost pc-ghost--full" disabled={rewriting !== null || imgGen !== null} onClick={() => rewrite(resCh.id, resCaption)}>
                    <svg className={rewriting === resCh.id ? "pc-spin" : undefined} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /></svg>
                    {rewriting === resCh.id ? "Rewriting…" : "Rewrite with AI"}
                  </button>
                  {rewriteErr && <span role="alert" className="pc-note">{rewriteErr}</span>}
                  {saveErr && <span role="alert" className="pc-note">{saveErr}</span>}
                  {!generating && needImg.length > 0 && <span className="pc-note">Generate an image to schedule or save: {needImg.map((c) => c.name).join(", ")}.</span>}
                  <span className="pc-note">{resCh.id === "tt" && !pb.video ? "TikTok gets a 10-second vertical video made from the same content. You can replace it with your own video." : `Written in your tone of voice from the brand profile. Hashtags and length are adapted for ${resCh.name}.`}</span>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="pc-foot">
          {back ? <button type="button" className="pc-ghost" disabled={busy} onClick={() => { if (step === "result" && !window.confirm("Going back may lose your progress, including any edits to the generated text. Do you want to continue?")) return; setStep(back); }}>← Back</button> : <button type="button" className="pc-cancel" onClick={requestClose}>Cancel</button>}
          <div className="pc-foot__r">
            {step === "result" && <button type="button" className="pc-ghost" onClick={() => commit("draft")} disabled={selCh.length === 0 || generating || !!genErr || saving !== null || imgGen !== null || needImg.length > 0}>{saving === "draft" ? "Saving…" : "Save as draft"}</button>}
            <button type="button" className={`pc-primary${green ? " pc-primary--brand" : ""}`} disabled={primary.disabled} onClick={primary.run}>{primary.label} →</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return (
    <span className="pc-hint">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01" /></svg>
      {children}
    </span>
  );
}
function Tip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pc-tip">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" /></svg>
      {children}
    </span>
  );
}
