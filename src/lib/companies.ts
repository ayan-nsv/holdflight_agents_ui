"use client";

import { useEffect, useState } from "react";
import { usersService } from "@/lib/api/services/users.service";
import { companyService, type CompaniesInBatch } from "@/lib/api/services/company.service";

export type UserCompany = CompaniesInBatch & { uuid: string };

const ACTIVE_KEY = "hf-active-company";
const ACTIVE_EVENT = "hf-active-company-change";

// getUserCompanies returns a list of uuids (or objects carrying one), possibly wrapped in { data }.
function toUuids(res: unknown): string[] {
  const list = Array.isArray(res) ? res : (res as { data?: unknown } | null)?.data;
  if (!Array.isArray(list)) return [];
  const ids = list.map((x) => {
    if (typeof x === "string") return x;
    const o = x as Record<string, unknown> | null;
    const v = o?.uuid ?? o?.company_uuid ?? o?.company_id;
    return typeof v === "string" ? v : "";
  });
  return Array.from(new Set(ids.filter(Boolean)));
}

/** The user's companies (summary data only), looked up by Firebase uid. */
export async function fetchUserCompanies(firebaseUid: string): Promise<UserCompany[]> {
  const uuids = toUuids(await usersService.getUserCompanies({ firebase_uid: firebaseUid }));
  if (!uuids.length) return [];
  const data = await companyService.getCompaniesInBatch(uuids);
  return (Array.isArray(data) ? data : []).map((c, i) => ({
    ...c,
    uuid: (c as Partial<UserCompany>).uuid ?? uuids[i],
  }));
}

export function readActiveCompanyId(): string | null {
  try { return window.localStorage.getItem(ACTIVE_KEY); } catch { return null; }
}

export function setActiveCompanyId(id: string) {
  try { window.localStorage.setItem(ACTIVE_KEY, id); } catch {}
  window.dispatchEvent(new Event(ACTIVE_EVENT));
}

/** The active company's uuid; follows changes made in the sidebar. `null` until one is chosen. */
export function useActiveCompanyId(): string | null {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setId(readActiveCompanyId());
    sync();
    window.addEventListener(ACTIVE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ACTIVE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return id;
}

export type CompanyDetails = Awaited<ReturnType<typeof companyService.getById>>;

// ---- Per-company cache -----------------------------------------------------
// Each company's details are cached with their own expiry timer. Cached data is
// reused while valid, and refetched when the timer runs out or the company is updated.
//   ttlMs      – how long one company's data stays valid (0 turns caching off)
//   maxEntries – threshold: most companies kept at once; the least recently used is dropped first
const num = (v: string | undefined, d: number) => (v !== undefined && v !== "" && Number.isFinite(Number(v)) ? Number(v) : d);

export const companyCacheConfig = {
  ttlMs: num(process.env.NEXT_PUBLIC_COMPANY_CACHE_TTL_MS, 5 * 60_000),
  maxEntries: num(process.env.NEXT_PUBLIC_COMPANY_CACHE_MAX, 20),
};

export function configureCompanyCache(patch: Partial<typeof companyCacheConfig>) {
  Object.assign(companyCacheConfig, patch);
  trimCache();
}

type Entry = { data: CompanyDetails; expiresAt: number };
const detailCache = new Map<string, Entry>(); // insertion order = least → most recently used
const inflight = new Map<string, Promise<CompanyDetails>>();
const DETAILS_EVENT = "hf-company-details-change";
const notify = () => { if (typeof window !== "undefined") window.dispatchEvent(new Event(DETAILS_EVENT)); };

function trimCache() {
  while (detailCache.size > Math.max(0, companyCacheConfig.maxEntries)) {
    const oldest = detailCache.keys().next().value;
    if (oldest === undefined) break;
    detailCache.delete(oldest);
  }
}

function store(id: string, data: CompanyDetails) {
  detailCache.delete(id);
  if (companyCacheConfig.ttlMs > 0 && companyCacheConfig.maxEntries > 0) {
    detailCache.set(id, { data, expiresAt: Date.now() + companyCacheConfig.ttlMs });
    trimCache();
  }
}

/** Cached data for a company, or undefined if there is none or its timer has expired. */
function readFresh(id: string): CompanyDetails | undefined {
  const e = detailCache.get(id);
  if (!e) return undefined;
  if (e.expiresAt <= Date.now()) { detailCache.delete(id); return undefined; }
  detailCache.delete(id); // mark as recently used
  detailCache.set(id, e);
  return e.data;
}

export function getCompanyCached(id: string): Promise<CompanyDetails> {
  const hit = readFresh(id);
  if (hit) return Promise.resolve(hit);
  const pending = inflight.get(id);
  if (pending) return pending;
  const req = companyService
    .getById(id)
    .then((data) => {
      store(id, data);
      return data;
    })
    .finally(() => inflight.delete(id));
  inflight.set(id, req);
  return req;
}

/** Call after saving a company: stores the new data (with a fresh timer) so no refetch is needed. */
export function updateCachedCompany(id: string, data: CompanyDetails) {
  store(id, data);
  notify();
}

/** Call after a change you don't have the result of: the next view of this company is refetched. */
export function invalidateCompany(id: string) {
  detailCache.delete(id);
  inflight.delete(id);
  notify();
}

/** Full data for the active company only. Fetched once per company while its cache is valid. */
export function useActiveCompany() {
  const id = useActiveCompanyId();
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<{ id: string | null; data: CompanyDetails | null; error: boolean }>({ id: null, data: null, error: false });

  useEffect(() => {
    const bump = () => setVersion((v) => v + 1);
    window.addEventListener(DETAILS_EVENT, bump);
    return () => window.removeEventListener(DETAILS_EVENT, bump);
  }, []);

  // Serve from cache while valid; otherwise refetch (the old data stays on screen meanwhile).
  useEffect(() => {
    if (!id) return;
    const fresh = readFresh(id);
    if (fresh) {
      setState((s) => (s.id === id && s.data === fresh && !s.error ? s : { id, data: fresh, error: false }));
      return;
    }
    let cancelled = false;
    setState((s) => (s.id === id && s.data ? s : { id, data: null, error: false }));
    getCompanyCached(id)
      .then((data) => { if (!cancelled) setState({ id, data, error: false }); })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load company:", err);
        setState((s) => (s.id === id && s.data ? s : { id, data: null, error: true }));
      });
    return () => { cancelled = true; };
  }, [id, version]);

  // When this company's timer runs out, re-run the effect above to refetch.
  useEffect(() => {
    if (!id) return;
    const e = detailCache.get(id);
    if (!e) return;
    const t = setTimeout(() => setVersion((v) => v + 1), Math.max(0, e.expiresAt - Date.now()) + 5);
    return () => clearTimeout(t);
  }, [id, state.data]);

  const ready = !!id && state.id === id;
  return {
    id,
    company: ready ? state.data : null,
    loading: !id || (ready ? !state.data && !state.error : true),
    error: ready && state.error,
  };
}
