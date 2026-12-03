"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { readAgents, saveAgents, type Agents } from "@/lib/agents";
import {
  AGENT_DEFS, BK_AI_KEYWORDS, BK_ANALYSIS, BK_KEYWORDS, BK_TABS, CAT_NAMES, CHANNEL_DEFS, COS, LEVEL_NAMES, MATRIX, MENU_PREVIEW, PEOPLE, PRODUCTS, RN, ROLE_CARDS,
  ROLE_CHIP, SUBS, type SubId,
} from "./settingsData";
import { setTheme, useTheme } from "@/lib/theme";
import { useActiveCompany, useActiveCompanyId } from "@/lib/companies";
import { getImageSettingCached, writeImageSetting } from "@/lib/imageSettingCache";
import { imageConfigService } from "@/lib/api/services/image-config.service";
import { channelService } from "@/lib/api/services/channel.service";
import { getChannelConfigCached, writeChannelConfig } from "@/lib/channelConfigCache";
import { documentsService } from "@/lib/api/services/documents.service";
import type { ChannelConfigRequest, ChannelConfigResponse, DocumentItem } from "@/lib/api/types/api.types";
import { authObserver, logout } from "@/components/auth/firebase_auth/firebase_auth";

function Svg({ d, size = 18, sw = 1.8 }: { d: string; size?: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const D = {
  check: "M5 12.5l4.5 4.5L19 7.5", plus: "M12 5v14M5 12h14", minus: "M5 12h14", x: "M6 6l12 12M18 6L6 18", search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  chev: "M9 6l6 6-6 6", info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01", pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  verified: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5", refresh: "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5", lock: "M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3",
  img: "M4 4h16v16H4zM4 15l4-4 4 4 3-3 5 5", sparkle: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z", userSearch: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0",
};

function Switch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className="ad-sw" onClick={onClick}><span /></button>;
}
const Tile = ({ children, size = 36, bg, fg }: { children: React.ReactNode; size?: number; bg?: string; fg?: string }) => <span className="ph-ico" style={{ width: size, height: size, flex: "none", ...(bg ? { background: bg } : null), ...(fg ? { color: fg } : null) }}>{children}</span>;

// ---------------------------------------------------------------- Channels
type ChState = Record<string, { on: boolean; n: number }>;
const CH_DEFAULT: ChState = { email: { on: false, n: 0 }, blog: { on: false, n: 0 }, instagram: { on: false, n: 0 }, facebook: { on: false, n: 0 }, linkedin: { on: false, n: 0 }, tiktok: { on: false, n: 0 } };

// API shape <-> UI state. TikTok has an on/off flag but no monthly post count on the backend.
function fromConfig(raw: unknown): ChState {
  const r = raw as { data?: Partial<ChannelConfigResponse> } & Partial<ChannelConfigResponse>;
  const c = (r && typeof r === "object" && r.data && typeof r.data === "object" ? r.data : r) as Partial<ChannelConfigResponse>;
  return {
    email: { on: !!c.email_campaign_active, n: c.email_campaign_count ?? 0 },
    blog: { on: !!c.blog_post_active, n: c.blog_post_count ?? 0 },
    instagram: { on: !!c.instagram_active, n: c.instagram_post_count ?? 0 },
    facebook: { on: !!c.facebook_active, n: c.facebook_post_count ?? 0 },
    linkedin: { on: !!c.linkedin_active, n: c.linkedin_post_count ?? 0 },
    tiktok: { on: !!c.tiktok_active, n: 1 },
  };
}
function toConfig(ch: ChState): ChannelConfigRequest {
  return {
    email_campaign_active: ch.email.on, email_campaign_count: ch.email.n,
    blog_post_active: ch.blog.on, blog_post_count: ch.blog.n,
    instagram_active: ch.instagram.on, instagram_post_count: ch.instagram.n,
    facebook_active: ch.facebook.on, facebook_post_count: ch.facebook.n,
    linkedin_active: ch.linkedin.on, linkedin_post_count: ch.linkedin.n,
    tiktok_active: ch.tiktok.on,
  };
}

function Channels() {
  const companyId = useActiveCompanyId();
  const [ch, setCh] = useState<ChState>(CH_DEFAULT);
  const [loading, setLoading] = useState(true);
  const [exists, setExists] = useState(true); // false when the company has no channel config yet
  const [error, setError] = useState("");
  const [conn, setConn] = useState<Record<string, boolean>>({ instagram: true, facebook: true, linkedin: false, tiktok: true });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const patch = (id: string, p: Partial<{ on: boolean; n: number }>) => { setSaved(false); setCh((c) => ({ ...c, [id]: { ...c[id], ...p } })); };

  // Load the active company's channel settings; reload when the company changes.
  useEffect(() => {
    if (!companyId) return;
    let cancelled = false;
    setLoading(true); setError(""); setSaved(false);
    getChannelConfigCached(companyId)
      .then((e) => { if (!cancelled) { setCh(e.exists ? fromConfig(e.config) : CH_DEFAULT); setExists(e.exists); } })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load channel settings:", err);
        setError("We couldn’t load the channel settings. Please try again.");
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [companyId]);

  async function save() {
    if (!companyId || saving) return;
    setSaving(true); setError(""); setSaved(false);
    try {
      // First save for a company creates the config; later saves update it.
      const body = toConfig(ch);
      if (exists) await channelService.updateChannelConfig(companyId, body);
      else { await channelService.configureChannel(companyId, body); setExists(true); }
      // Keep the cached copy in step with what was just saved (30 minute timer restarts).
      writeChannelConfig(companyId, { exists: true, config: body });
      setSaved(true);
    } catch (err) {
      console.error("Failed to save channel settings:", err);
      setError("We couldn’t save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <>
      <div className="st-note"><Svg d={D.info} /><span>Choose which channels to use and how often to post. These settings will be tied to subscription plans later on.</span></div>
      {loading && <div role="status" aria-busy="true" aria-label="Loading channel settings">{CHANNEL_DEFS.map((d) => <section key={d.id} className="seo-card" aria-hidden="true"><div className="st-row"><div className="st-row__l"><span className="sk" style={{ width: 40, height: 40, borderRadius: 10 }} /><span className="sk" style={{ width: 120, height: 14, borderRadius: 7 }} /></div><span className="sk" style={{ width: 44, height: 24, borderRadius: 999 }} /></div></section>)}</div>}
      {!loading && CHANNEL_DEFS.map((d) => {
        const c = ch[d.id];
        const connected = !!conn[d.id];
        return (
          <section key={d.id} className="seo-card" style={{ borderColor: c.on ? "#BFE9CB" : undefined }}>
            <div className="st-row">
              <div className="st-row__l">
                {d.glyph ? <span className="pl-glyph" style={{ width: 40, height: 40, fontSize: 13, borderRadius: 10 }}>{d.glyph}</span> : <Tile size={40}><Svg d={d.icon!} /></Tile>}
                <div className="st-col"><b>{d.name}</b><small style={{ color: c.on ? "#127A3A" : undefined }}>{c.on ? "Active" : "Off"}</small></div>
              </div>
              <Switch on={c.on} label={`Use ${d.name}`} onClick={() => patch(d.id, { on: !c.on })} />
            </div>
            {c.on && (
              <div className="st-split">
                <div className="st-col">
                  <span className="ad-label">Posts per month</span>
                  <span className="ad-stepper">
                    <button type="button" aria-label={`Fewer ${d.name} posts per month`} onClick={() => patch(d.id, { n: Math.max(0, c.n - 1) })}>−</button>
                    <b>{c.n} {c.n === 1 ? "post" : "posts"}</b>
                    <button type="button" aria-label={`More ${d.name} posts per month`} onClick={() => patch(d.id, { n: Math.min(30, c.n + 1) })}>+</button>
                  </span>
                </div>
                {d.social && (
                  <div className="st-col">
                    <span className="ad-label">Connected account</span>
                    {connected ? (
                      <div className="st-acct">
                        <span className="st-row__l"><span className="st-ok"><Svg d={D.check} size={14} sw={2.6} /></span><span className="st-col"><b>{d.handle}</b><small>{d.accountType}</small></span></span>
                        <button type="button" className="seo-btn seo-btn--line" onClick={() => setConn((x) => ({ ...x, [d.id]: false }))}>Disconnect</button>
                      </div>
                    ) : (
                      <>
                        <div className="st-acct"><span className="seo-fine">No account connected</span><button type="button" className="seo-btn seo-btn--dark" onClick={() => setConn((x) => ({ ...x, [d.id]: true }))}>Connect {d.name}</button></div>
                        <a href="#" className="seo-fine">How to connect {d.name} →</a>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}
      <div className="st-save">
        {error && <span role="alert" className="st-saved" style={{ color: "#B42318" }}>{error}</span>}
        {saved && <span role="status" className="st-saved">✓ Settings saved</span>}
        <button type="button" className="seo-btn seo-btn--dark" onClick={save} disabled={loading || saving || !companyId}><Svg d={D.check} size={16} sw={2.4} />{saving ? "Saving…" : "Save settings"}</button>
      </div>
    </>
  );
}

// ---------------------------------------------------------------- Users
function Users() {
  const [tab, setTab] = useState<"team" | "roles">("team");
  const [access, setAccess] = useState<Record<string, Record<string, string>>>({
    robin: { hf: "admin", fb: "admin" }, sara: { hf: "editor", fb: "writer" }, jonas: { hf: "writer" }, maja: { hf: "viewer", fb: "viewer" }, erik: { fb: "editor" }, anna: { fb: "writer" },
  });
  const [coFilter, setCoFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selId, setSelId] = useState<string | null>(null);
  const [permCo, setPermCo] = useState<string | null>(null);

  const roleText = (id: string, co: string) => {
    const a = access[id] ?? {};
    if (co !== "all") return a[co] ? RN[a[co]] : "—";
    const ks = Object.keys(a);
    if (!ks.length) return "No access";
    if (ks.length === 2 && a.hf === a.fb) return RN[a.hf] + " in both";
    return ks.map((k) => `${RN[a[k]]} · ${COS.find((c) => c.id === k)!.name}`).join(", ");
  };
  const accessOf = (id: string): [string, string, string] => {
    const ks = Object.keys(access[id] ?? {});
    return ks.length === 2 ? ["Both companies", "#DDFBE5", "#0F6B32"] : ks.length === 0 ? ["No access", "#EEF2F1", "#3F4F4D"] : ks[0] === "hf" ? ["Holdflight", "#EAF1F0", "#223439"] : ["Funnelbud", "#FFF4DB", "#8A4B00"];
  };
  const q = query.trim().toLowerCase();
  const rows = PEOPLE.filter(([id, , name, email]) => (coFilter === "all" || !!(access[id] ?? {})[coFilter]) && (!q || `${name} ${email} ${roleText(id, "all")}`.toLowerCase().includes(q)));
  const setAcc = (uid: string, p: Record<string, string>) => setAccess((a) => ({ ...a, [uid]: p }));
  const person = PEOPLE.find((p) => p[0] === selId);
  const myAcc = selId ? access[selId] ?? {} : {};
  const myCos = COS.filter((c) => myAcc[c.id]);
  const pc = myCos.find((c) => c.id === permCo) ?? myCos[0];
  const pRole = pc ? myAcc[pc.id] : "viewer";
  const rIdx: Record<string, number> = { admin: 0, editor: 1, writer: 2, viewer: 3 };
  const countRole = (r: string) => Object.values(access).reduce((n, a) => n + (Object.values(a).includes(r) ? 1 : 0), 0);

  return (
    <>
      <div className="st-row">
        <div role="tablist" aria-label="Users and roles" className="st-utabs">
          {([["team", "Team & access"], ["roles", "Roles explained"]] as const).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        <button type="button" className="seo-btn seo-btn--dark"><Svg d={D.plus} size={14} sw={2.2} />Add user</button>
      </div>

      {tab === "team" && (
        <div className="st-users">
          <div className="st-col" style={{ flex: "999 1 480px", minWidth: 0, gap: 14 }}>
            <div className="seo-filters">
              <div role="group" aria-label="Filter by company" className="ad-chips">
                {[["all", "All companies"], ["hf", "Holdflight"], ["fb", "Funnelbud"]].map(([id, label]) => (
                  <button key={id} type="button" className="ad-chip" aria-pressed={coFilter === id} onClick={() => setCoFilter(id)}>
                    {label} ({PEOPLE.filter((p) => id === "all" || (access[p[0]] ?? {})[id]).length})
                  </button>
                ))}
              </div>
              <label className="seo-search">
                <Svg d={D.search} size={16} />
                <span className="sr-only">Search users</span>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, role or company…" />
              </label>
            </div>
            <section className="seo-card" style={{ padding: 8 }}>
              <div className="seo-table">
                <table>
                  <thead><tr><th>User</th><th>Role</th><th>Company access</th><th>Status</th></tr></thead>
                  <tbody>
                    {rows.map(([id, init, name, email, status]) => {
                      const ac = accessOf(id);
                      return (
                        <tr key={id} style={{ background: selId === id ? "#F4FFF7" : undefined }}>
                          <td>
                            <button type="button" className="st-user" aria-pressed={selId === id} onClick={() => { setSelId(id); setPermCo(null); }}>
                              <span className="st-av">{init}</span><span className="st-col"><b>{name}</b><small>{email}</small></span>
                            </button>
                          </td>
                          <td>{roleText(id, coFilter)}</td>
                          <td><span className="seo-pill" style={{ background: ac[1], color: ac[2] }}>{ac[0]}</span></td>
                          <td><span className="seo-pill" style={{ background: status === "Active" ? "#DDFBE5" : "#FFF4DB", color: status === "Active" ? "#0F6B32" : "#8A4B00" }}>{status}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {rows.length === 0 && <p className="seo-empty">No users match your search.</p>}
            </section>
            <span className="seo-fine">Each person can have a different role in each company. Only admins can change access.</span>
          </div>

          <aside aria-label="User details" className="seo-card st-detail">
            {!person ? (
              <div className="seo-empty"><Svg d={D.userSearch} size={24} /><span>Select a user to review their role, company access and permissions.</span></div>
            ) : (
              <>
                <div className="st-row">
                  <span className="st-row__l"><span className="st-av st-av--lg">{person[1]}</span><span className="st-col"><b>{person[2]}</b><small>{person[3]}</small></span></span>
                  <button type="button" aria-label="Close details" className="ad-x ad-x--light" onClick={() => setSelId(null)}><Svg d={D.x} size={16} /></button>
                </div>
                <div className="st-col">
                  <span className="ad-eyebrow">COMPANY ACCESS</span>
                  {myCos.map((c) => (
                    <div key={c.id} className="st-acc">
                      <span className="st-mark" style={{ background: c.logo ? "#EAF1F0" : "#6DFF8E" }}>{c.tile}</span>
                      <span className="st-col" style={{ flex: 1, minWidth: 0 }}><b>{c.name}</b><small>{c.type}</small></span>
                      {selId === "robin" ? <span className="seo-pill" style={{ background: "#223439", color: "#6DFF8E" }}>Admin · Owner</span> : (
                        <>
                          <label>
                            <span className="sr-only">Role at {c.name}</span>
                            <select className="ad-input" value={myAcc[c.id]} onChange={(e) => setAcc(selId!, { ...myAcc, [c.id]: e.target.value })}>
                              {Object.entries(RN).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                            </select>
                          </label>
                          <button type="button" aria-label={`Remove access to ${c.name}`} className="ad-del" onClick={() => { const n = { ...myAcc }; delete n[c.id]; setAcc(selId!, n); }}><Svg d={D.minus} size={16} /></button>
                        </>
                      )}
                    </div>
                  ))}
                  {selId !== "robin" && COS.filter((c) => !myAcc[c.id]).map((c) => (
                    <button key={c.id} type="button" className="ad-media__up" style={{ width: "100%", minHeight: 44, flexDirection: "row" }} onClick={() => setAcc(selId!, { ...myAcc, [c.id]: "viewer" })}>+ Give access to {c.name}</button>
                  ))}
                </div>
                <div className="st-col">
                  <span className="ad-eyebrow">WHAT {person[2].split(" ")[0].toUpperCase()} CAN DO</span>
                  <div role="group" aria-label="Company" className="ad-seg ad-seg--dark">
                    {myCos.map((c) => <button key={c.id} type="button" aria-pressed={pc?.id === c.id} onClick={() => setPermCo(c.id)}>{c.name}</button>)}
                  </div>
                  {MATRIX.map(([label, p]) => {
                    const yes = p[rIdx[pRole]] === "Y";
                    return (
                      <span key={label} className="st-perm" data-yes={yes}>
                        <span>{yes && <Svg d={D.check} size={12} sw={3} />}</span>{label}
                      </span>
                    );
                  })}
                </div>
                <div className="seo-row">
                  {person[4] === "Invited" && <button type="button" className="seo-btn seo-btn--line">Resend invite</button>}
                  {selId !== "robin" && <button type="button" className="seo-btn seo-btn--line" style={{ color: "#B42318" }}>Remove from workspace</button>}
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {tab === "roles" && (
        <>
          <div className="st-roles">
            {ROLE_CARDS.map(([id, name, desc, dark]) => {
              const n = countRole(id);
              return (
                <section key={id} className="seo-card" style={dark ? { background: "#223439", color: "#fff", borderColor: "#223439" } : undefined}>
                  <span className="st-row"><b>{name}</b><span className="seo-pill" style={{ background: ROLE_CHIP[id][0], color: ROLE_CHIP[id][1] }}>{n} {n === 1 ? "person" : "people"}</span></span>
                  <span className="seo-fine" style={dark ? { color: "#C9D6D4" } : undefined}>{desc}</span>
                </section>
              );
            })}
          </div>
          <section className="seo-card">
            <div className="seo-card__head"><div><h2>What each role can do</h2><span>Writers send posts for review. Editors and admins are notified and approve with one click.</span></div></div>
            <div className="seo-table">
              <table>
                <thead><tr><th>Permission</th><th>Admin</th><th>Editor</th><th>Writer</th><th>Viewer</th></tr></thead>
                <tbody>
                  {MATRIX.map(([label, p]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      {p.split("").map((v, i) => (
                        <td key={i}>{v === "Y" ? <span role="img" aria-label="Allowed" className="st-yes"><Svg d={D.check} size={12} sw={3} /></span> : <span role="img" aria-label="Not allowed" className="st-no" />}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </>
  );
}

// ---------------------------------------------------------------- Business
const str = (v: unknown) => (v == null ? "" : typeof v === "string" ? v : String(v));
const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(str).filter(Boolean) : typeof v === "string" && v.trim() ? v.split(/[,\n]/).map((x) => x.trim()).filter(Boolean) : []);
const hexes = (v: unknown): string[] => Array.from(new Set((JSON.stringify(v ?? "").match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) ?? []).map((h) => h.toUpperCase())));

function BusinessSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading company" style={{ display: "contents" }}>
      <section className="st-company" aria-hidden="true">
        <div className="st-company__who">
          <span className="sk sk--logo" style={{ width: 64, height: 64, borderRadius: 16 }} />
          <div className="st-col" style={{ gap: 8, flex: 1 }}>
            <span className="sk sk--title" style={{ width: 200 }} />
            <span className="sk sk--sub" style={{ marginTop: 0, width: 150 }} />
            <span className="sk sk--sub" style={{ marginTop: 0, width: 260 }} />
          </div>
        </div>
        <span className="sk sk--btn" style={{ width: 150, height: 40 }} />
      </section>
      <div className="ph-tabs" aria-hidden="true">
        {[96, 74, 108, 70, 74].map((w, i) => <span key={i} className="sk" style={{ width: w, height: 32, borderRadius: 10 }} />)}
      </div>
      <div className="st-bk" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <section key={i} className="seo-card" style={{ gap: 14 }}>
            <span className="sk sk--title" style={{ width: "40%" }} />
            <div className="pf-sk__lines">
              <span className="sk sk--line" />
              <span className="sk sk--line" />
              <span className="sk sk--line sk--short" />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

// One reference image; falls back to a neutral tile if the URL can't be loaded.
function RefImage({ url, n }: { url: string; n: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span role="img" aria-label={`Reference image ${n} (unavailable)`} className="st-refs__img st-refs__img--off"><Svg d={D.img} size={22} /></span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={`Reference image ${n}`} loading="lazy" referrerPolicy="no-referrer" className="st-refs__img" onError={() => setFailed(true)} />;
}

const X = "M6 6l12 12M18 6L6 18";
const IconBtn = ({ label, d, onClick }: { label: string; d: string; onClick?: () => void }) => (
  <button type="button" className="st-ibtn" aria-label={label} onClick={onClick}><Svg d={d} size={13} sw={2.2} /></button>
);

// Products: example data from the design (not loaded from the API).
function ProductsTab() {
  const [cat, setCat] = useState("all");
  const [sel, setSel] = useState("phone");
  const [q, setQ] = useState("");
  const cats: [string, string][] = [["all", `All (${PRODUCTS.length})`], ...Object.keys(CAT_NAMES).map((k): [string, string] => [k, `${CAT_NAMES[k]} (${PRODUCTS.filter((p) => p.cat === k).length})`])];
  const needle = q.trim().toLowerCase();
  const shown = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && (!needle || `${p.name} ${p.desc}`.toLowerCase().includes(needle)));
  const cur = PRODUCTS.find((p) => p.id === sel) ?? PRODUCTS[0];
  const postsText = (n: number) => (n ? `Featured in ${n} ${n === 1 ? "post" : "posts"}` : "Not in any post yet");
  return (
    <>
      <div className="st-pg">
        <div className="st-pg__main">
          <div className="st-pg__bar">
            <label className="st-pg__search">
              <Svg d={D.search} size={18} />
              <span className="sr-only">Search products</span>
              <input type="search" placeholder="Search products and services" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <button type="button" className="seo-btn seo-btn--dark"><Svg d={D.plus} size={16} sw={2} />Add product</button>
            <button type="button" className="seo-btn seo-btn--brand"><Svg d={D.sparkle} size={16} sw={2} />Import from website</button>
          </div>
          <div role="group" aria-label="Category" className="st-pg__cats">
            {cats.map(([id, label]) => <button key={id} type="button" aria-pressed={cat === id} onClick={() => setCat(id)}>{label}</button>)}
            <button type="button" className="st-pg__new">+ New category</button>
          </div>
          <div className="st-prods">
            {shown.map((p) => (
              <button key={p.id} type="button" className="st-prod st-prod--card" aria-pressed={sel === p.id} onClick={() => setSel(p.id)}>
                <span className="st-prod__img"><Svg d={p.icon} size={34} sw={1.6} /></span>
                <span className="st-prod__row">
                  <span className="st-prod__cat">{CAT_NAMES[p.cat]}</span>
                  <span className="st-prod__st" data-on={p.status === "Active"}>{p.status}</span>
                </span>
                <span className="st-prod__name">{p.name}</span>
                <span className="st-prod__desc">{p.desc}</span>
                <span className="st-prod__foot"><b>{p.price}</b><small>{postsText(p.posts)}</small></span>
              </button>
            ))}
            {shown.length === 0 && <p className="st-p">No products match your search.</p>}
          </div>
        </div>
        <aside aria-label="Product details" className="seo-card st-pg__side">
          <div className="st-row__l">
            <span className="st-prod__img st-prod__img--sm"><Svg d={cur.icon} size={24} sw={1.7} /></span>
            <span className="st-col"><b className="st-h2">{cur.name}</b><small>{CAT_NAMES[cur.cat]} · {cur.status}</small></span>
          </div>
          <p className="st-p">{cur.desc}</p>
          <dl className="st-dl">
            <div><dt>Price</dt><dd>{cur.price}</dd></div>
            <div><dt>Target audience</dt><dd>{cur.audience}</dd></div>
            <div><dt>Product page</dt><dd>{cur.url}</dd></div>
          </dl>
          <div className="st-col" style={{ gap: 8 }}>
            <span className="st-eyebrow">KEY BENEFITS</span>
            <div className="ad-chips">{cur.benefits.map((b) => <span key={b} className="st-tag">{b}</span>)}</div>
          </div>
          <div className="st-use">
            <span className="st-eyebrow st-eyebrow--ok">THE AI USES THIS PRODUCT IN</span>
            <span>Planner posts · Chat AI answers · Phone AI answers</span>
            <small>{postsText(cur.posts)}</small>
          </div>
          <div className="st-pg__acts">
            <button type="button" className="seo-btn seo-btn--line">Edit product</button>
            <Link href="/planner" className="seo-btn seo-btn--brand">Create post about this</Link>
          </div>
        </aside>
      </div>
      <p className="st-p" style={{ fontSize: 12, color: "var(--muted)" }}>Example products for the prototype.</p>
    </>
  );
}

// Documents, FAQs and links: local demo state from the design (nothing is uploaded or saved yet).
const FAQS: [string, string][] = [
  ["Vad kostar Phone AI?", "Phone AI kostar från 1 995 kr/mån. Priset beror på antal samtal och vilka integrationer ni behöver."],
  ["Kan AI-agenten prata svenska?", "Ja. Agenterna pratar och skriver svenska och engelska, och känner automatiskt av vilket språk kunden använder."],
  ["Hur lång tid tar det att komma igång?", "De flesta kunder är igång inom en vecka. Vi hjälper till med uppsättning och test."],
];
function KnowledgeExtras() {
  const companyId = useActiveCompanyId();
  const [docs, setDocs] = useState<DocumentItem[]>([]);
  const [docsLoading, setDocsLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [docErr, setDocErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const loadDocs = useCallback(async () => {
    if (!companyId) return;
    try {
      const res = await documentsService.getCompanyDocuments(companyId, { page: 1, page_size: 100 });
      setDocs(res?.data?.documents ?? []);
      setDocErr("");
    } catch (err) {
      console.error("Failed to load documents:", err);
      setDocErr("We couldn’t load your documents. Please try again.");
    } finally {
      setDocsLoading(false);
    }
  }, [companyId]);
  useEffect(() => { setDocs([]); setDocsLoading(true); loadDocs(); }, [loadDocs]);
  async function onFiles(files: FileList | null) {
    const picked = files ? Array.from(files) : [];
    if (fileRef.current) fileRef.current.value = "";
    if (!picked.length || !companyId || uploading) return;
    const fd = new FormData();
    picked.forEach((f) => fd.append("files", f));
    fd.append("company_id", companyId);
    setUploading(true); setDocErr("");
    try {
      const res = await documentsService.uploadFiles(fd);
      if (res && res.success === false) throw new Error(res.error || res.message || "upload failed");
      await loadDocs();
    } catch (err) {
      console.error("Document upload failed:", err);
      setDocErr("We couldn’t upload your document. Please try again.");
    } finally {
      setUploading(false);
    }
  }
  async function removeDoc(d: DocumentItem) {
    const label = d.filename || "this document";
    if (!window.confirm(`Remove ${label} from the knowledge base?`)) return;
    try {
      await documentsService.deleteDocument(d.uuid);
      setDocs((list) => list.filter((x) => x.uuid !== d.uuid));
      setDocErr("");
    } catch (err) {
      console.error("Failed to delete document:", err);
      setDocErr("We couldn’t remove the document. Please try again.");
    }
  }
  const [faqs, setFaqs] = useState<number[]>([]);
  const [links, setLinks] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const addDoc = () => fileRef.current?.click();
  const addFaq = () => { const n = [0, 1, 2].find((i) => !faqs.includes(i)); if (n !== undefined) setFaqs([...faqs, n]); };
  const addLink = () => { const u = draft.trim(); if (u && !links.includes(u)) { setLinks([...links, u]); setDraft(""); } };
  return (
    <>
      <section className="seo-card">
        <div className="seo-card__head">
          <div className="st-hd"><Tile size={38} bg="#FDE7E5" fg="#B42318"><Svg d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" /></Tile><span className="st-col"><h2 className="st-ttl">Company documents</h2><span>Upload PDFs, Word documents, manuals or price lists. The content is added to your AI agents’ knowledge base.</span></span></div>
          {docs.length > 0 && <button type="button" className="seo-btn seo-btn--line" disabled={uploading} onClick={addDoc}>{uploading ? "Uploading…" : "+ Upload document"}</button>}
          <input ref={fileRef} type="file" multiple hidden accept=".pdf,.doc,.docx,.txt,.md,.csv" onChange={(e) => onFiles(e.target.files)} />
        </div>
        {docErr && <div role="alert" className="st-p" style={{ color: "#b42318" }}>{docErr}</div>}
        {docsLoading ? (
          <div role="status" aria-busy="true" aria-label="Loading documents" style={{ display: "contents" }}>
            {[0, 1].map((i) => <div key={i} className="st-item" aria-hidden="true"><span className="sk" style={{ width: 40, height: 40, borderRadius: 10 }} /><span className="st-col st-item__t" style={{ gap: 8 }}><span className="sk" style={{ width: "40%", height: 12 }} /><span className="sk" style={{ width: "25%", height: 10 }} /></span></div>)}
          </div>
        ) : docs.length === 0 && !uploading ? (
          <div className="st-empty"><Tile size={44}><Svg d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" size={22} /></Tile><span>No documents uploaded yet</span><button type="button" className="seo-btn seo-btn--dark" onClick={addDoc}>Upload document</button></div>
        ) : null}
        {uploading && (
          <div className="st-item" role="status" aria-label="Uploading"><span className="sk" style={{ width: 40, height: 40, borderRadius: 10 }} /><span className="st-col st-item__t" style={{ gap: 8 }}><span className="sk" style={{ width: "40%", height: 12 }} /><small>Uploading…</small></span></div>
        )}
        {docs.map((d) => {
          const name = d.filename || d.file_path.split("/").pop() || "Document";
          const ext = (name.includes(".") ? name.split(".").pop()! : "FILE").slice(0, 4).toUpperCase();
          const when = d.uploaded_at ? new Date(d.uploaded_at) : null;
          return (
            <div key={d.uuid} className="st-item">
              <span className="st-ext">{ext}</span>
              <span className="st-col st-item__t"><b>{name}</b><small>{when && !isNaN(+when) ? `Uploaded ${when.toLocaleDateString("sv-SE")}` : "Uploaded"}</small></span>
              <span className="st-pill st-pill--soft">In knowledge base</span>
              <IconBtn label={`Remove ${name}`} d={X} onClick={() => removeDoc(d)} />
            </div>
          );
        })}
      </section>

      <section className="seo-card">
        <div className="seo-card__head">
          <div className="st-hd"><Tile size={38} bg="#DDFBE5" fg="#0F6B32"><Svg d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" /></Tile><span className="st-col"><h2 className="st-ttl">Frequently asked questions</h2><span>Common customer questions and your preferred answers. Helps the agents answer consistently.</span></span></div>
        </div>
        <div className="st-bar">
          <b>{faqs.length} FAQs</b>
          <div className="st-bar__r">
            <button type="button" className="seo-btn seo-btn--line">↻ Refresh</button>
            <button type="button" className="seo-btn seo-btn--dark" onClick={addFaq}>+ Add FAQ</button>
          </div>
        </div>
        {faqs.length === 0 && <div className="st-empty"><b>No FAQs yet</b><span>Add your own, or let AI suggest questions in the Surveys tab.</span></div>}
        {faqs.map((i) => (
          <div key={i} className="st-item st-item--top">
            <span className="st-col st-item__t"><b>{FAQS[i][0]}</b><small>{FAQS[i][1]}</small></span>
            <IconBtn label={`Remove question: ${FAQS[i][0]}`} d={X} onClick={() => setFaqs(faqs.filter((x) => x !== i))} />
          </div>
        ))}
      </section>

      <section className="seo-card">
        <div className="seo-card__head">
          <div className="st-hd"><Tile size={38} bg="#FFF4DB" fg="#8A4B00"><Svg d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></Tile><span className="st-col"><h2 className="st-ttl">Important links</h2><span>Help center, product pages or other resources. We import them and keep them up to date in the knowledge base.</span></span></div>
        </div>
        <form className="st-addlink" onSubmit={(e) => { e.preventDefault(); addLink(); }}>
          <label><span>Link to add</span><input type="url" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="https://example.com/article-or-doc" /></label>
          <button type="submit" className="seo-btn seo-btn--dark">+ Add</button>
        </form>
        {links.length === 0 && <span className="st-p">No links added yet.</span>}
        {links.map((u) => (
          <div key={u} className="st-item">
            <a className="st-item__t" href={u} target="_blank" rel="noreferrer">{u}</a>
            <span className="st-pill st-pill--soft">Imported</span>
            <IconBtn label={`Remove ${u}`} d={X} onClick={() => setLinks(links.filter((x) => x !== u))} />
          </div>
        ))}
      </section>
    </>
  );
}

// Surveys: demo data from the design.
const SURV: [string, string[]][] = [
  ["Pricing & packages", ["Do you offer a free trial?", "Are prices per month or per year?", "Is there a setup fee?", "Do you offer discounts for several agents?", "What happens if we exceed the call limit?"]],
  ["Customer service", ["What are your support hours?", "How do customers reach a person?", "Which CRM systems do you integrate with?", "How long do you keep call recordings?"]],
];
function SurveysTab() {
  const [sv, setSv] = useState<number[] | null>(null);
  const totalQ = sv ? SURV.reduce((a, x) => a + x[1].length, 0) : 0;
  const answered = sv ? sv.reduce((a, n, i) => a + Math.min(n, SURV[i][1].length), 0) : 0;
  const stats: [string, string][] = [["Surveys", String(sv ? SURV.length : 0)], ["Total questions", String(totalQ)], ["Completed", `${answered} / ${totalQ}`]];
  const generate = () => setSv((v) => v ?? [0, 0]);
  return (
    <section className="seo-card">
      <div className="seo-card__head">
        <div className="st-hd"><Tile size={38} bg="#E3EEFF" fg="#1E4E9C"><Svg d="M8 4h8v3H8zM6 6H4v15h16V6h-2M8 12h8M8 16h5" /></Tile><span className="st-col"><h2 className="st-ttl">Surveys</h2><span>Answer short surveys to fill gaps in the knowledge base. FAQ answers update your company data; other answers make the agents more accurate.</span></span></div>
        <button type="button" className="seo-btn seo-btn--brand" onClick={generate}><Svg d={D.sparkle} size={14} sw={2} />Generate surveys</button>
      </div>
      <div className="st-stats">{stats.map(([k, v]) => <span key={k}><small>{k}</small><b>{v}</b></span>)}</div>
      {!sv && (
        <div className="st-empty"><b>No surveys yet</b><span>AI reads your website, documents and knowledge base and asks you about what’s missing.</span><button type="button" className="seo-btn seo-btn--dark" onClick={generate}>Generate surveys</button></div>
      )}
      {sv && SURV.map(([title, qs], i) => {
        const n = sv[i], done = n >= qs.length;
        return (
          <div key={title} className="st-sv">
            <div className="st-sv__top">
              <span className="st-col"><b>{title}</b><small>{qs.length} questions · {n} answered</small></span>
              {done ? <span className="st-pill st-pill--ok">✓ Completed</span> : <button type="button" className="seo-btn seo-btn--dark" onClick={() => setSv(sv.map((x, j) => (j === i ? x + 1 : x)))}>{n ? "Answer next" : "Start survey"}</button>}
            </div>
            {!done && <span className="st-p"><strong>Next question:</strong> {qs[n]}</span>}
            <span className="st-bar-track"><span style={{ width: `${Math.round((n / qs.length) * 100)}%` }} /></span>
          </div>
        );
      })}
    </section>
  );
}

function Business() {
  const { company, loading, error } = useActiveCompany();
  const [tab, setTab] = useState("brand");
  const [logoFailed, setLogoFailed] = useState(false);
  const logo = str(company?.logo_url);
  useEffect(() => setLogoFailed(false), [logo]);

  if (error) return <section className="seo-card seo-center"><b>We couldn’t load this company.</b><span>Switch company from the sidebar or try again.</span></section>;
  if (loading || !company) return <BusinessSkeleton />;

  const name = str(company.company_name);
  const address = str(company.address);
  const keywords = list(company.keywords);
  const colors = hexes(company.theme_colors);
  const fonts = list(company.fonts_typography);
  const tone = str(company.tone_analysis);
  // Image analysis comes with the company record.
  const ia = company as unknown as Record<string, unknown>;
  const refImages = list(ia.image_urls);
  const aiKeywords = list(ia.keywords_for_ai_image_generation);
  const analysisKeys = ["composition_and_style", "environment_settings", "image_types_and_animation", "lighting_and_color_tone", "subjects_and_people", "technology_elements", "theme_and_atmosphere"];
  const analysis = BK_ANALYSIS.map(([title, icon], i) => ({ title, icon, text: str(ia[analysisKeys[i]]).trim() }));
  const info: [string, string][] = [["About", str(company.company_info)], ["Industry", str(company.industry)], ["Website", str(company.url)], ["Target group", str(company.target_group)], ["Address", address]];
  return (
    <>
      <section className="st-company">
        <div className="st-company__who">
          {logo && !logoFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <span className="st-company__logo"><img src={logo} alt={`${name} logo`} referrerPolicy="no-referrer" onError={() => setLogoFailed(true)} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 6 }} /></span>
          ) : (
            <span className="st-company__logo">{name.slice(0, 2).toUpperCase()}</span>
          )}
          <div className="st-col">
            <h2>{name}</h2>
            <span>{str(company.industry)}</span>
            <div className="st-company__meta">
              {address ? (
                <span className="st-pill"><Svg d={D.pin} size={13} />{address}</span>
              ) : str(company.url) ? (
                <a className="st-pill" href={str(company.url)} target="_blank" rel="noreferrer"><Svg d={D.globe} size={13} />{str(company.url).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
              ) : null}
              <span className="st-pill st-pill--ok"><Svg d={D.check} size={13} sw={2.4} />Verified profile</span>
            </div>

          </div>
        </div>
        <button type="button" className="seo-btn seo-btn--brand"><Svg d={D.refresh} size={16} />Update profile</button>
      </section>

      <div role="tablist" aria-label="Business knowledge sections" className="ph-tabs">
        {BK_TABS.map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>)}
      </div>

      {tab === "brand" && (
        <div className="st-bk">
          <section className="seo-card">
            <div className="seo-card__head"><div><h2>Brand colors</h2><span>Used in every generated visual</span></div></div>
            {colors.length ? (
              <div className="st-colors">{colors.map((hex) => <div key={hex}><span style={{ background: hex }} /><b>{hex}</b></div>)}</div>
            ) : <p className="st-p">No brand colors yet.</p>}
          </section>
          <section className="seo-card">
            <div className="seo-card__head"><div><h2>Typography</h2><span>Typefaces</span></div></div>
            {fonts.length ? fonts.map((f) => (
              <div key={f} className="st-row__l"><span className="st-aa" style={{ fontFamily: f }}>Aa</span><div className="st-col"><b>{f}</b><small>Aa Bb Cc Dd Ee Ff Gg 0123456789</small></div></div>
            )) : <p className="st-p">No typography yet.</p>}
          </section>
          <section className="seo-card">
            <div className="seo-card__head"><h2>Keywords</h2><button type="button" className="seo-btn seo-btn--line">+ Add</button></div>
            {keywords.length ? <div className="ad-chips">{keywords.map((k) => <span key={k} className="st-tag">{k}</span>)}</div> : <p className="st-p">No keywords yet.</p>}
          </section>
          <section className="seo-card">
            <div className="seo-card__head"><h2>Tone of voice</h2></div>
            <p className="st-p">{tone || "No tone analysis yet."}</p>
          </section>
        </div>
      )}

      {tab === "images" && (
        <>
          <section className="seo-card">
            <div className="seo-card__head">
              <div><h2>Analyzed images</h2><span>The AI studies these to learn your visual style</span></div>
              <button type="button" className="seo-btn seo-btn--brand"><Svg d={D.sparkle} size={16} sw={2} />Analyze images</button>
            </div>
            <div className="st-refs-wrap"><div className="st-refs" tabIndex={0} role="region" aria-label="Reference images, scrollable">
              {refImages.map((url, i) => <RefImage key={url} url={url} n={i + 1} />)}
              <button type="button" className="st-refs__add"><Svg d={D.plus} size={22} />Add image</button>
            </div>
            </div>
          </section>

          <div className="st-ia__head"><h2>Image analysis</h2><span>What the AI learned from your reference images. Edit anything that’s off.</span></div>

          <section className="seo-card">
            <div className="st-row__l"><Tile><Svg d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16" /></Tile><h3 className="st-ia__t">Keywords for AI generation</h3></div>
            {aiKeywords.length ? <div className="ad-chips">{aiKeywords.map((k) => <span key={k} className="st-tag st-tag--line">{k}</span>)}</div> : <p className="st-p">No keywords yet.</p>}
          </section>

          <div className="st-ia">
            {analysis.map((a) => (
              <section key={a.title} className="seo-card">
                <div className="st-row__l"><Tile><Svg d={a.icon} /></Tile><h3 className="st-ia__t">{a.title}</h3></div>
                <p className="st-p">{a.text || "No analysis yet."}</p>
              </section>
            ))}
          </div>
        </>
      )}

      {tab === "products" && <ProductsTab />}

      {tab === "info" && (
        <>
          <section className="seo-card">
            <div className="seo-card__head">
              <div className="st-hd" style={{ alignItems: "center" }}><Tile size={38} bg="#EAF1F0" fg="#223439"><Svg d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4" /></Tile><h2 className="st-ttl">Company information</h2></div>
              <IconBtn label="Edit company information" d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" />
            </div>
            <p className="st-p">{str(company.company_info) || "No company information yet."}</p>
          </section>

          <div className="st-facts">
            {([
              ["Location", address, "M12 21s-7-6.3-7-11.5a7 7 0 0 1 14 0C19 14.7 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "#DDFBE5", "#0F6B32", false],
              ["Industry", str(company.industry), "M4 21V9l6 3V9l6 3V5l4 2v14z", "#FFF4DB", "#8A4B00", false],
              ["Website", str(company.url), D.globe, "#E3EEFF", "#1E4E9C", true],
            ] as [string, string, string, string, string, boolean][]).map(([label, value, icon, bg, fg, link]) => (
              <section key={label} className="seo-card">
                <span className="st-row__l"><span className="st-fact__i" style={{ background: bg, color: fg }}><Svg d={icon} size={16} sw={1.9} /></span><b>{label}</b></span>
                {!value ? <span className="st-p">—</span> : link ? <a href={value} target="_blank" rel="noreferrer" className="st-fact__a">{value}</a> : <span className="st-p">{value}</span>}
              </section>
            ))}
          </div>

          <section className="seo-card">
            <div className="st-row__l"><Tile size={38} bg="#E3EEFF" fg="#1E4E9C"><Svg d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 6.5M19 14a7 7 0 0 1 3 6" /></Tile><h2 className="st-ttl">Target audience</h2></div>
            <p className="st-p">{str(company.target_group) || "No target audience yet."}</p>
          </section>

          <KnowledgeExtras />
        </>
      )}

      {tab === "surveys" && <SurveysTab />}
    </>
  );
}

// ---------------------------------------------------------------- Main
const kr = (n: number) => n.toLocaleString("sv-SE").replace(/ /g, " ") + " kr";

export function Settings() {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutErr, setSignOutErr] = useState("");
  const [email, setEmail] = useState("");
  useEffect(() => authObserver((u) => setEmail(u?.email ?? "")), []);

  async function handleLogout() {
    if (signingOut) return;
    setSignOutErr("");
    setSigningOut(true);
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.error(error);
      setSignOutErr("We couldn’t sign you out. Please try again.");
      setSigningOut(false);
    }
  }
  
  const [sub, setSub] = useState<SubId>("channels");
  const [agents, setAgentsState] = useState<Agents>({ phone: true, chat: true, seo: true, ads: true });
  const theme = useTheme();
  const [level, setLevel] = useState(5);
  const activeCompanyId = useActiveCompanyId();
  const [imgState, setImgState] = useState<"idle" | "loading" | "saving">("idle");
  const [imgExists, setImgExists] = useState(true); // false when the company has no image setting yet
  const [imgErr, setImgErr] = useState("");
  const [refresh, setRefresh] = useState("6");
  const [updated, setUpdated] = useState(false);
  const [saved, setSaved] = useState(false);
  const [wa, setWa] = useState({ number: "", on: false });
  const [tgOn, setTgOn] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setAgentsState(readAgents());
    if (window.location.hash === "#business") setSub("business");
  }, []);
  // Image realism level for the active company: loaded when the Account section is opened.
  useEffect(() => {
    if (sub !== "account" || !activeCompanyId) return;
    let cancelled = false;
    setImgState("loading"); setImgErr(""); setSaved(false);
    getImageSettingCached(activeCompanyId)
      .then((e) => {
        if (cancelled) return;
        if (e.level != null && e.level >= 1 && e.level <= LEVEL_NAMES.length) setLevel(e.level);
        setImgExists(e.exists);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load image setting:", err);
        setImgErr("We couldn’t load your image setting. Please try again.");
      })
      .finally(() => { if (!cancelled) setImgState("idle"); });
    return () => { cancelled = true; };
  }, [sub, activeCompanyId]);

  async function saveAccount() {
    if (!activeCompanyId || imgState !== "idle") return;
    setImgState("saving"); setImgErr(""); setSaved(false);
    try {
      const body = { company_id: activeCompanyId, image_type: level };
      if (imgExists) await imageConfigService.updateImageSetting(body);
      else { await imageConfigService.createImageSetting(body); setImgExists(true); }
      writeImageSetting(activeCompanyId, { exists: true, level }); // keep the cached copy in step; the 30 minutes restart
      setSaved(true);
    } catch (err) {
      console.error("Failed to save image setting:", err);
      setImgErr("We couldn’t save your changes. Please try again.");
    } finally {
      setImgState("idle");
    }
  }
  const setAgents = (next: Agents) => { setAgentsState(next); saveAgents(next); };

  const qr = useMemo(() => {
    const cells: { x: number; y: number }[] = [];
    const finder = (ox: number, oy: number) => { for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) { const edge = x === 0 || y === 0 || x === 6 || y === 6; const core = x >= 2 && x <= 4 && y >= 2 && y <= 4; if (edge || core) cells.push({ x: ox + x, y: oy + y }); } };
    finder(0, 0); finder(14, 0); finder(0, 14);
    let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
      const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (!inF && rnd() > 0.52) cells.push({ x, y });
    }
    return cells;
  }, []);

  const cur = SUBS.find((d) => d && d[0] === sub)!;
  const total = 3490 + AGENT_DEFS.reduce((a, g) => a + (agents[g[0] as keyof Agents] ? g[3] : 0), 0);
  const go = (id: SubId) => { setSub(id); setSaved(false); };

  return (
    <div className="st">
      <header className="st-head">
        <span className="eyebrow">Settings</span>
        <h1 className="page__title">{cur[1]}</h1>
        <p className="page__sub">{cur[3]}</p>
      </header>
      <div className="st-layout">
        <nav aria-label="Settings" className="st-nav">
          {SUBS.map((d, i) => {
            if (!d) return <span key={i} className="st-nav__div" />;
            const [id, label, icon, desc] = d;
            const active = id === sub;
            return (
              <button key={id} type="button" aria-current={active ? "page" : undefined} data-danger={id === "signout" && !active} onClick={() => go(id)}>
                <Svg d={icon} />
                {active ? <span className="st-col" style={{ flex: 1, textAlign: "left" }}><b>{label}</b><small>{desc}</small></span> : label}
                {active && <Svg d={D.chev} size={16} />}
              </button>
            );
          })}
        </nav>

        <div className="st-content">
          {sub === "channels" && <Channels />}
          {sub === "users" && <Users />}
          {sub === "business" && <Business />}

          {sub === "app" && (
            <>
              <section className="seo-card">
                <div className="st-row__l"><Tile size={40}><Svg d={D.sun} /></Tile><span className="st-col"><b>Theme</b><small>{theme === "light" ? "Light theme is on" : "Dark theme is on"}</small></span></div>
                <div role="radiogroup" aria-label="Theme" className="ad-opts ad-opts--2">
                  {([["light", "Light theme", "Bright background with dark text for maximum readability in well-lit places.", D.sun], ["dark", "Dark theme", "Dimmed interface that reduces eye strain and saves battery on OLED screens.", D.moon]] as const).map(([id, name, desc, icon]) => (
                    <button key={id} type="button" role="radio" aria-checked={theme === id} className="ad-opt" aria-pressed={theme === id} onClick={() => setTheme(id)}>
                      <Svg d={icon} /><b>{name}</b><span>{desc}</span>
                    </button>
                  ))}
                </div>
              </section>
              <section className="seo-card">
                <div className="st-row__l"><Tile size={40}><Svg d={D.globe} /></Tile><span className="st-col"><b>App language</b><small>Choose the language for the app interface.</small></span></div>
                <label className="ad-field"><span className="sr-only">App language</span>
                  <select className="ad-input" style={{ maxWidth: 280 }}>{["English", "Svenska", "Norsk", "Dansk", "Suomi", "Deutsch"].map((l) => <option key={l}>{l}</option>)}</select>
                </label>
              </section>
            </>
          )}

          {(sub === "notifications" || sub === "billing") && (
            <section className="seo-card seo-center">
              <Tile size={48}><Svg d={cur[2]} /></Tile>
              <b>{cur[1]}</b>
              <span>{cur[3]}</span>
              <span className="seo-note-pill"><Svg d={D.clock} size={14} /> Coming soon</span>
            </section>
          )}

          {sub === "account" && (
            <>
              <section className="seo-card">
                <div className="st-row">
                  <div className="st-row__l"><Tile size={40}><Svg d={D.img} /></Tile><span className="st-col"><b>Image generation</b><small>Choose how realistic AI images should be.</small></span></div>
                  <span className="seo-note-pill">L{level}</span>
                </div>
                <span className="st-p">Level {level}: {LEVEL_NAMES[level - 1]}</span>
                <div role="radiogroup" aria-label="Image realism" className="st-levels">
                  {LEVEL_NAMES.map((name, i) => (
                    <button key={name} type="button" role="radio" aria-checked={level === i + 1} aria-label={`Level ${i + 1}: ${name}`} disabled={imgState === "loading"} onClick={() => { setSaved(false); setLevel(i + 1); }}>
                      <span data-on={level >= i + 1} data-cur={level === i + 1} />
                      <b>L{i + 1}</b>
                      <small>{name}</small>
                    </button>
                  ))}
                </div>
              </section>
              <section className="seo-card">
                <div className="st-row">
                  <div className="st-row__l"><Tile size={40}><Svg d={D.refresh} /></Tile><span className="st-col"><b>Knowledge base refresh</b><small>How often we re-read your website and documents.</small></span></div>
                  <button type="button" className="seo-btn seo-btn--line" onClick={() => setUpdated(true)}><Svg d={D.refresh} size={14} />{updated ? "Updating…" : "Update now"}</button>
                </div>
                <div role="radiogroup" aria-label="Refresh schedule" className="ad-opts ad-opts--2">
                  {[["6", "Every 6 months"], ["12", "Every 12 months"]].map(([id, name]) => (
                    <button key={id} type="button" role="radio" aria-checked={refresh === id} className="ad-opt ad-opt--row" aria-pressed={refresh === id} onClick={() => setRefresh(id)}>
                      <span className="ad-box" data-on={refresh === id} style={{ borderRadius: 99 }}>{refresh === id && <Svg d={D.check} size={12} sw={3} />}</span>{name}
                    </button>
                  ))}
                </div>
                <div className="st-save">{imgErr && <span role="alert" className="st-saved" style={{ color: "#B42318" }}>{imgErr}</span>}{saved && <span role="status" className="st-saved">✓ Saved</span>}<button type="button" className="seo-btn seo-btn--dark" onClick={saveAccount} disabled={imgState !== "idle" || !activeCompanyId}>{imgState === "saving" ? "Saving…" : "Save"}</button></div>
              </section>
            </>
          )}

          {sub === "agents" && (
            <>
              <section className="seo-card">
                <div className="st-row">
                  <span className="st-col"><b>Your agents</b><small>Turn on the AI agents your business needs. Only the agents you have are shown in the menu and on Overview.</small></span>
                  <span className="st-col" style={{ alignItems: "flex-end" }}><small>Monthly total</small><b className="st-total">{kr(total)}/mo</b></span>
                </div>
                <div className="st-incl"><span>Pro plan · 3 490 kr/mo includes</span><span className="st-tag">Overview</span><span className="st-tag">Planner</span><span className="st-tag">Company &amp; products</span></div>
                <div className="ad-opts ad-opts--2">
                  {AGENT_DEFS.map(([id, name, desc, price, icon]) => {
                    const on = agents[id as keyof Agents];
                    return (
                      <div key={id} className="ad-opt" style={{ cursor: "default", border: on ? "2px solid #223439" : undefined, background: on ? "#F4FFF7" : undefined }}>
                        <span className="st-row" style={{ width: "100%" }}>
                          <span className="st-row__l"><Tile><Svg d={icon} /></Tile><span className="st-col"><b>{name}</b><small style={{ color: "#5A6B69" }}>+{kr(price)}/mo</small></span></span>
                          {on && <span className="seo-pill" style={{ background: "#223439", color: "#6DFF8E" }}>Active</span>}
                        </span>
                        <span>{desc}</span>
                        <button type="button" className={on ? "seo-btn seo-btn--line" : "seo-btn seo-btn--dark"} aria-label={(on ? "Remove " : "Add ") + name} onClick={() => setAgents({ ...agents, [id]: !on })}>
                          {on ? "Remove from plan" : <><Svg d={D.plus} size={14} sw={2.2} />Add · +{kr(price)}/mo</>}
                        </button>
                      </div>
                    );
                  })}
                </div>
                <span className="seo-fine">Only admins can add or remove agents. Changes apply to everyone in the workspace and are billed from the next invoice.</span>
              </section>
              <section className="seo-card">
                <span className="st-col"><b>Your menu</b><small>This is what everyone in the workspace sees in the left menu. Overview only shows results from active agents.</small></span>
                <div className="st-menu">
                  {MENU_PREVIEW.map(([label, icon, id]) => {
                    const on = !id || agents[id as keyof Agents];
                    return <span key={label} data-off={!on}><Svg d={icon} /><span>{label}</span>{!on && <em>HIDDEN</em>}</span>;
                  })}
                </div>
              </section>
            </>
          )}

          {(sub === "terms" || sub === "privacy") && (
            <section className="seo-card">
              <span className="seo-fine">Last updated [DATE]</span>
              <h2 className="st-h2">{cur[1]}</h2>
              <p className="st-p">[{cur[1]} text] — the current document is shown here in full, with headings and a table of contents for longer texts.</p>
              <div><button type="button" className="seo-btn seo-btn--line">Download PDF</button></div>
            </section>
          )}

          {sub === "whatsapp" && (
            <section className="seo-card">
              <div className="st-row__l"><Tile size={40}><Svg d={cur[2]} /></Tile><span className="st-col"><b>Connect WhatsApp</b><small>Configure your WhatsApp Business number for customer communication.</small></span></div>
              <div className="st-note"><Svg d={D.info} />Connect your WhatsApp Business number to talk with customers directly through the platform.</div>
              <div className="st-col">
                <span id="wa-label" className="ad-label">WhatsApp number</span>
                <div className="ad-loc">
                  <label className="ad-field"><span className="sr-only">Country code</span><select className="ad-input">{["+46", "+47", "+45", "+358"].map((c) => <option key={c}>{c}</option>)}</select></label>
                  <input type="tel" aria-labelledby="wa-label" className="ad-input" value={wa.number} onChange={(e) => setWa({ ...wa, number: e.target.value })} placeholder="70 123 45 67" />
                </div>
              </div>
              <div><button type="button" className="seo-btn seo-btn--dark" onClick={() => setWa({ ...wa, on: !wa.on })}>{wa.on ? "Disconnect WhatsApp" : "Connect WhatsApp"}</button></div>
              <span role="status" className="seo-pill" style={{ alignSelf: "flex-start", background: wa.on ? "#DDFBE5" : "#F3F6F5", color: wa.on ? "#0F6B32" : "#3F4F4D", padding: "5px 12px", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: 99, background: wa.on ? "#16A34A" : "#8A9A98" }} />
                {wa.on ? `Connected${wa.number ? " · +46 " + wa.number : ""}` : "Not connected"}
              </span>
            </section>
          )}

          {sub === "telegram" && (
            <section className="seo-card seo-center">
              <Tile size={48}><Svg d={cur[2]} /></Tile>
              <b>Connect Telegram</b>
              <span className="st-qr">
                <svg width="168" height="168" viewBox="-1 -1 23 23" role="img" aria-label="QR code that opens the Telegram bot" shapeRendering="crispEdges">
                  {qr.map((q, i) => <rect key={i} x={q.x} y={q.y} width="1" height="1" fill="#0E1A1A" />)}
                </svg>
              </span>
              <span>Scan the QR code with your phone camera or the Telegram app.</span>
              <div className="st-link">
                <span>https://t.me/marketing_planner_bot?start=holdflight</span>
                <button type="button" aria-label="Copy link" className="seo-btn seo-btn--line" onClick={() => { navigator.clipboard?.writeText("https://t.me/marketing_planner_bot?start=holdflight").catch(() => {}); setCopied(true); }}>{copied ? "Copied" : "Copy"}</button>
              </div>
              <a href="https://t.me/" target="_blank" rel="noreferrer" className="seo-btn seo-btn--line">Open Telegram</a>
              <button type="button" className="seo-btn seo-btn--dark" onClick={() => setTgOn((v) => !v)}>{tgOn ? "✓ Connected · Disconnect" : "Connect Telegram"}</button>
            </section>
          )}

          {sub === "signout" && (
            <section className="seo-card seo-center">
              <b>Sign out of Holdflight AI Agents?</b>
              <span>{email ? `You’re signed in as ${email}.` : "You’re signed in."}</span>
              {signOutErr && <span role="alert" style={{ color: "#B42318" }}>{signOutErr}</span>}
              <div className="seo-row">
                <button type="button" className="seo-btn seo-btn--line" onClick={() => go("channels")}>Cancel</button>
                <button type="button" className="seo-btn seo-btn--dark" onClick={handleLogout} disabled={signingOut}>{signingOut ? "Signing out…" : "Sign out"}</button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
