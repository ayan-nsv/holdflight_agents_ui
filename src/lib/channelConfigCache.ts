import { channelService } from "@/lib/api/services/channel.service";

// Per-company cache of the channel settings: memory + localStorage, valid for 30 minutes
// (NEXT_PUBLIC_CHANNEL_CONFIG_TTL_MS overrides). Re-opening the section, switching tabs or reloading
// within that time makes no API call. Saving refreshes the cached copy.
const TTL_MS = (() => {
  const n = Number(process.env.NEXT_PUBLIC_CHANNEL_CONFIG_TTL_MS);
  return Number.isFinite(n) && n > 0 ? n : 30 * 60_000;
})();
const PREFIX = "hf-channel-config:";

export type ChannelEntry = { config: unknown | null; exists: boolean }; // exists=false: company has no config yet
type Stored = ChannelEntry & { at: number };

const mem = new Map<string, Stored>();
const inflight = new Map<string, Promise<ChannelEntry>>();

function read(companyId: string): ChannelEntry | null {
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

export function writeChannelConfig(companyId: string, entry: ChannelEntry) {
  const s: Stored = { ...entry, at: Date.now() };
  mem.set(companyId, s);
  try { window.localStorage.setItem(PREFIX + companyId, JSON.stringify(s)); } catch {}
}

export function invalidateChannelConfig(companyId: string) {
  mem.delete(companyId);
  try { window.localStorage.removeItem(PREFIX + companyId); } catch {}
}

/** Cached channel settings if still valid, otherwise one (deduplicated) API call. */
export function getChannelConfigCached(companyId: string): Promise<ChannelEntry> {
  const hit = read(companyId);
  if (hit) return Promise.resolve(hit);
  const pending = inflight.get(companyId);
  if (pending) return pending;
  const p = channelService.getChannelConfig(companyId)
    .then((config): ChannelEntry => { const e = { config, exists: true }; writeChannelConfig(companyId, e); return e; })
    .catch((err): ChannelEntry => {
      if (err?.response?.status === 404) { const e = { config: null, exists: false }; writeChannelConfig(companyId, e); return e; }
      throw err;
    })
    .finally(() => inflight.delete(companyId));
  inflight.set(companyId, p);
  return p;
}
