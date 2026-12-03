"use client";

import { contentService } from "@/lib/api/services/content.service";
import { sortPosts, type ChannelId, type Post, type Status } from "./data";

type ApiPost = {
  uuid: string;
  caption?: string | null;
  overlay_text?: string | null;
  image_url?: string | null;
  scheduled_datetime?: string | number | null;
  status?: string | null;
};

const toStatus = (s?: string | null): Status => {
  const v = (s ?? "").toLowerCase();
  if (/publish|posted|live/.test(v)) return "pub";
  if (/schedul|queue|pending|approved/.test(v)) return "sched";
  return "draft";
};

const two = (n: number) => String(n).padStart(2, "0");

/** Parse scheduled_datetime: ISO strings (with or without a timezone), "YYYY-MM-DD HH:MM:SS", or epoch seconds/ms. */
function parseScheduled(v: ApiPost["scheduled_datetime"]): Date | null {
  if (v == null || v === "") return null;
  let d: Date;
  if (typeof v === "number") d = new Date(v < 1e12 ? v * 1000 : v);
  else {
    const t = v.trim();
    d = /^\d{9,13}$/.test(t) ? new Date(Number(t) < 1e12 ? Number(t) * 1000 : Number(t)) : new Date(t.replace(" ", "T"));
  }
  return Number.isNaN(d.getTime()) ? null : d;
}

/** The response may be a bare list or wrapped, e.g. { data: [...] } / { posts: [...] }. */
function unwrap(res: unknown): ApiPost[] {
  if (Array.isArray(res)) return res as ApiPost[];
  const o = res as Record<string, unknown> | null;
  for (const k of ["data", "posts", "items", "results"]) if (Array.isArray(o?.[k])) return o![k] as ApiPost[];
  return [];
}

function toPost(raw: ApiPost, ch: ChannelId, i: number): Post | null {
  const date = parseScheduled(raw.scheduled_datetime);
  if (!date) return null;
  const firstLine = (raw.caption ?? "").trim().split("\n")[0];
  const title = raw.overlay_text?.trim() || (firstLine.length > 70 ? firstLine.slice(0, 67) + "…" : firstLine) || "Untitled post";
  return {
    id: `${ch}-${raw.uuid}`,
    date,
    ch,
    title,
    time: `${two(date.getHours())}:${two(date.getMinutes())}`,
    st: toStatus(raw.status),
    isNew: false,
    img: i % 3,
    imageUrl: raw.image_url || undefined,
  };
}

// ---- Cache: kept in memory and in localStorage, so it survives reloads and is shared by every tab/window. ----
const TTL_MS = (() => {
  const n = Number(process.env.NEXT_PUBLIC_PLANNER_POSTS_TTL_MS);
  return Number.isFinite(n) && n > 0 ? n : 30 * 60_000; // 30 minutes
})();
const STORE_PREFIX = "hf-planner-posts:";
type Stored = { at: number; posts: (Omit<Post, "date"> & { date: string })[] };
const cache = new Map<string, { at: number; posts: Post[] }>();

function readCache(companyId: string): Post[] | null {
  const mem = cache.get(companyId);
  if (mem && Date.now() - mem.at < TTL_MS) return mem.posts;
  try {
    const raw = window.localStorage.getItem(STORE_PREFIX + companyId);
    if (!raw) return null;
    const stored = JSON.parse(raw) as Stored;
    if (!stored || Date.now() - stored.at >= TTL_MS) {
      window.localStorage.removeItem(STORE_PREFIX + companyId);
      return null;
    }
    const posts = stored.posts.map((p) => ({ ...p, date: new Date(p.date) })).filter((p) => !Number.isNaN(p.date.getTime()));
    cache.set(companyId, { at: stored.at, posts });
    return posts;
  } catch {
    return null;
  }
}

function writeCache(companyId: string, posts: Post[]) {
  const at = Date.now();
  cache.set(companyId, { at, posts });
  try {
    const stored: Stored = { at, posts: posts.map((p) => ({ ...p, date: p.date.toISOString() })) };
    window.localStorage.setItem(STORE_PREFIX + companyId, JSON.stringify(stored));
  } catch {
    // storage full or unavailable: the in-memory copy still works for this tab
  }
}

const inflight = new Map<string, Promise<Post[]>>();
const NAMES: Record<ChannelId, string> = { ig: "Instagram", fb: "Facebook", li: "LinkedIn", tt: "TikTok", blog: "Blog", nl: "Newsletter" };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Retry only when there was no HTTP response (ERR_CONNECTION_RESET, timeouts, dropped connections) or a 502/503/504. */
async function withRetry<T>(fn: () => Promise<T>, label: string, tries = 3): Promise<T> {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (err) {
      const e = err as { response?: { status?: number } };
      const status = e.response?.status;
      const transient = !e.response || status === 502 || status === 503 || status === 504;
      if (!transient || i >= tries) throw err;
      console.warn(`[planner] ${label} failed (${status ?? "no response"}), retry ${i}/${tries - 1}`);
      await sleep(600 * 2 ** (i - 1));
    }
  }
}

export type PlannerProgress = (posts: Post[], pending: ChannelId[]) => void;

/**
 * All of a company's Instagram, Facebook and LinkedIn posts.
 * - Channels load in parallel and `onProgress` fires as each one arrives, so a slow channel never holds back the others.
 * - A channel that fails (not connected, network) is skipped; it only throws if all three fail.
 * - Identical in-flight requests are shared (React StrictMode runs effects twice in dev).
 * - A full result is cached for 30 minutes (memory + localStorage); until then switching tabs, windows, pages or reloading makes no API call.
 */
export function fetchPlannerPosts(companyId: string, onProgress?: PlannerProgress): Promise<Post[]> {
  const hit = readCache(companyId);
  if (hit) {
    onProgress?.(hit, []);
    return Promise.resolve(hit);
  }
  const running = inflight.get(companyId);
  if (running) return running;

  const jobs: [ChannelId, () => Promise<unknown>][] = [
    ["ig", () => contentService.getAllInstagramPosts(companyId)],
    ["fb", () => contentService.getAllFacebookPosts(companyId)],
    ["li", () => contentService.getAllLinkedinPosts(companyId)],
  ];
  const collected: Post[] = [];
  const pending = new Set<ChannelId>(jobs.map(([ch]) => ch));
  let failed = 0;

  const run = Promise.all(
    jobs.map(async ([ch, load]) => {
      const t0 = performance.now();
      try {
        const list = unwrap(await withRetry(load, NAMES[ch]));
        const before = collected.length;
        list.forEach((raw, i) => { const p = toPost(raw, ch, i); if (p) collected.push(p); });
        console.debug(`[planner] ${NAMES[ch]}: ${list.length} received, ${collected.length - before} usable, ${Math.round(performance.now() - t0)}ms`);
      } catch (err) {
        failed++;
        const e = err as { code?: string; message?: string; response?: { status?: number; data?: unknown } };
        console.error(`[planner] ${NAMES[ch]} posts failed after ${Math.round(performance.now() - t0)}ms:`, e.response ? `HTTP ${e.response.status}` : `${e.code ?? "no response"} – ${e.message}`, e.response?.data ?? "");
      } finally {
        pending.delete(ch);
        onProgress?.(sortPosts(collected), [...pending]);
      }
    }),
  ).then(() => {
    if (failed === jobs.length) throw new Error("Could not load posts");
    const sorted = sortPosts(collected);
    if (failed === 0) writeCache(companyId, sorted); // don't cache partial results
    return sorted;
  }).finally(() => inflight.delete(companyId));

  inflight.set(companyId, run);
  return run;
}

/** Forget a company's loaded posts so the next visit fetches them again. */
export function invalidatePlannerPosts(companyId: string) {
  cache.delete(companyId);
  try { window.localStorage.removeItem(STORE_PREFIX + companyId); } catch {}
}

// I’ve been building products with AI agents for a long time, managing multiple projects in parallel with AI-driven workflows and automation. I’m highly experienced with Claude Code, Orca, Codex, voice agents like Vapi and ElevenLabs, RAG pipelines, and major LLM technologies. I bring the hands-on AI engineering skills you’re looking for and would love to connect.
