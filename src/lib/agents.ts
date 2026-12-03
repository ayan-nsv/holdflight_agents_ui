"use client";

import { useEffect, useState } from "react";

export type Agents = { phone: boolean; chat: boolean; seo: boolean; ads: boolean };

const KEY = "hf-agents";
const ALL_ON: Agents = { phone: true, chat: true, seo: true, ads: true };

// Which AI agents are enabled (set in Settings). Defaults to all on; read after mount
// so server and first client render match.
const EVENT = "hf-agents-change";

export function readAgents(): Agents {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return { ...ALL_ON, ...JSON.parse(raw) };
  } catch {}
  return ALL_ON;
}

// Persists the choice and tells every mounted useAgents() (e.g. the sidebar) to update.
export function saveAgents(next: Agents) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function useAgents(): Agents {
  const [agents, setAgents] = useState<Agents>(ALL_ON);
  useEffect(() => {
    const sync = () => setAgents(readAgents());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return agents;
}
