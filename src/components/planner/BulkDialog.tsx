"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icon";
import { CHANNELS, type ChannelId } from "./data";

export type Plan = Record<ChannelId, number>;
export type StartAs = "draft" | "sched";

const START_OPTS: [StartAs, string, string][] = [
  ["draft", "Drafts for review", "Nothing goes out until you approve it"],
  ["sched", "Scheduled directly", "Published automatically on their dates"],
];

export function BulkDialog({
  plan,
  setPlan,
  startAs,
  setStartAs,
  onClose,
  onRun,
  monthName,
  range,
}: {
  plan: Plan;
  setPlan: (id: ChannelId, v: number) => void;
  startAs: StartAs;
  setStartAs: (s: StartAs) => void;
  onClose: () => void;
  onRun: () => void;
  monthName: string; // e.g. "December 2026"
  range: string; // e.g. "Dec 2 and Dec 31"
}) {
  const total = CHANNELS.reduce((a, c) => a + plan[c.id], 0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    return () => prev?.focus();
  }, []);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab" || !ref.current) return;
    const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button:not([disabled])"));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  return (
    <div className="pl-modal" onClick={onClose} onKeyDown={onKey}>
      <section ref={ref} role="dialog" aria-modal="true" aria-label="Generate the whole month" className="pl-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="pl-dialog__head">
          <span className="pl-theme__eyebrow">GENERATE WHOLE MONTH · {monthName.toUpperCase()}</span>
          <h2>Create every post for the month at once</h2>
          <span>Built on the theme “The possibilities of AI”, your brand profile and tone of voice.</span>
        </div>
        <div className="pl-dialog__body">
          <div>
            <span className="pl-dialog__label">New posts per channel</span>
            {CHANNELS.map((c) => (
              <div key={c.id} className="pl-plan">
                <span className="pl-glyph" style={{ width: 28, height: 28, fontSize: 11, borderRadius: 8 }}>{c.g}</span>
                <span className="pl-plan__name">{c.name}</span>
                <button type="button" className="pl-step" aria-label={`Fewer ${c.name} posts`} onClick={() => setPlan(c.id, plan[c.id] - 1)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
                </button>
                <span className="pl-plan__n">{plan[c.id]}</span>
                <button type="button" className="pl-step pl-step--dark" aria-label={`More ${c.name} posts`} onClick={() => setPlan(c.id, plan[c.id] + 1)}>
                  <Icon name="plus" size={14} strokeWidth={2.2} />
                </button>
              </div>
            ))}
          </div>

          <div>
            <span className="pl-dialog__label">Add them as</span>
            <div role="group" aria-label="Add them as" className="pl-opts">
              {START_OPTS.map(([id, label, sub]) => (
                <button key={id} type="button" aria-pressed={startAs === id} className="pl-opt" onClick={() => setStartAs(id)}>
                  <b>{label}</b>
                  <span>{sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pl-dialog__summary">
            {total === 0
              ? "Add at least one post to generate."
              : `Creates ${total} new ${total === 1 ? "post" : "posts"}, spread over the free days between ${range} at each channel’s usual time. Existing posts stay as they are.`}
          </div>
        </div>
        <div className="pl-dialog__foot">
          <button type="button" className="pl-btn pl-btn--ghost" onClick={onClose}>Cancel</button>
          <button type="button" className="pl-btn pl-btn--brand" onClick={onRun} disabled={total === 0}>
            <Icon name="sparkle" size={16} strokeWidth={2} />
            {total ? `Generate ${total} ${total === 1 ? "post" : "posts"}` : "Generate"}
          </button>
        </div>
      </section>
    </div>
  );
}
