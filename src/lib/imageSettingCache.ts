import { imageConfigService } from "@/lib/api/services/image-config.service";

// Per-company cache of the image realism setting: memory + localStorage, valid for 30 minutes
// (NEXT_PUBLIC_IMAGE_SETTING_TTL_MS overrides). Saving refreshes the cached copy.
const TTL_MS = (() => {
  const n = Number(process.env.NEXT_PUBLIC_IMAGE_SETTING_TTL_MS);
  return Number.isFinite(n) && n > 0 ? n : 30 * 60_000;
})();
const PREFIX = "hf-image-setting:";

export type ImageSettingEntry = { level: number | null; exists: boolean }; // exists=false: no setting saved yet
type Stored = ImageSettingEntry & { at: number };

const mem = new Map<string, Stored>();
const inflight = new Map<string, Promise<ImageSettingEntry>>();

function read(companyId: string): ImageSettingEntry | null {
  const m = mem.get(companyId);
  if (m && Date.now() - m.at < TTL_MS) return m;
  try {
    const raw = window.localStorage.getItem(PREFIX + companyId);
    if (!raw) return null;
    const s = JSON.parse(raw) as Stored;
    if (!s || Date.now() - s.at >= TTL_MS) { window.localStorage.removeItem(PREFIX + companyId); return null; }
    mem.set(companyId, s);
    return s;
  } catch { return null; }
}

export function writeImageSetting(companyId: string, entry: ImageSettingEntry) {
  const s: Stored = { ...entry, at: Date.now() };
  mem.set(companyId, s);
  try { window.localStorage.setItem(PREFIX + companyId, JSON.stringify(s)); } catch {}
}

/** Cached setting if still valid, otherwise one (deduplicated) API call. */
export function getImageSettingCached(companyId: string): Promise<ImageSettingEntry> {
  const hit = read(companyId);
  if (hit) return Promise.resolve(hit);
  const pending = inflight.get(companyId);
  if (pending) return pending;
  const p = imageConfigService.getImageSetting(companyId)
    .then((res): ImageSettingEntry => {
      const r = res as { data?: { image_type?: unknown }; image_type?: unknown };
      const n = Number((r?.data && typeof r.data === "object" ? r.data.image_type : undefined) ?? r?.image_type);
      const e = { level: Number.isFinite(n) ? n : null, exists: true };
      writeImageSetting(companyId, e);
      return e;
    })
    .catch((err): ImageSettingEntry => {
      if (err?.response?.status === 404) { const e = { level: null, exists: false }; writeImageSetting(companyId, e); return e; }
      throw err;
    })
    .finally(() => inflight.delete(companyId));
  inflight.set(companyId, p);
  return p;
}
