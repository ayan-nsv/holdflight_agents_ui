"use client";

import { useEffect, useRef } from "react";
import { Icon, Logo } from "@/components/Icon";

const PHRASES = [
  "Start running your marketing with AI.",
  "Grow your brand faster with AI.",
  "Automate your marketing workflow.",
  "Your marketing, run by AI agents.",
];

const POINTS = [
  "Plan and publish a whole month of content in one go",
  "Phone AI and Chat AI answer customers around the clock",
  "Track SEO, AI visibility and ad results in one place",
];

// Typewriter writes straight into the DOM so typing in the form never re-renders.
function Typewriter() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pi = 0;
    let ci = 0;
    let erasing = false;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const set = (t: string) => {
      if (ref.current) ref.current.textContent = t;
    };
    const tick = () => {
      if (!alive) return;
      const phrase = PHRASES[pi];
      let delay: number;
      if (reduce) {
        set(phrase);
        pi = (pi + 1) % PHRASES.length;
        delay = 2800;
      } else if (!erasing) {
        ci++;
        set(phrase.slice(0, ci));
        if (ci >= phrase.length) {
          erasing = true;
          delay = 1900;
        } else delay = 55 + Math.random() * 45;
      } else {
        ci--;
        set(phrase.slice(0, Math.max(ci, 0)));
        if (ci <= 0) {
          erasing = false;
          pi = (pi + 1) % PHRASES.length;
          delay = 400;
        } else delay = 26;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 500);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  return (
    <h2 className="auth__headline" aria-label="Your marketing, run by AI agents.">
      <span aria-hidden="true">
        <span ref={ref} />
        <span className="caret" />
      </span>
    </h2>
  );
}

export function AuthShell({ lead, children }: { lead: string; children: React.ReactNode }) {
  return (
    <div className="auth">
      <section className="auth__hero" aria-label="Holdflight AI Agents">
        <span className="auth__glow auth__glow--a" aria-hidden="true" />
        <span className="auth__glow auth__glow--b" aria-hidden="true" />
        <Logo />
        <div className="auth__pitch">
          <Typewriter />
          <p className="auth__lead">{lead}</p>
          <ul className="auth__points">
            {POINTS.map((p) => (
              <li key={p}>
                <span className="auth__tick">
                  <Icon name="check" size={14} strokeWidth={2.6} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass">
          <span className="glass__thumb" aria-hidden="true" />
          <span className="glass__body">
            <span className="glass__eyebrow">ONE WORKSPACE</span>
            <span>
              Your brand, your tone of voice and your products — every agent works from the same
              knowledge.
            </span>
          </span>
        </div>
      </section>
      <main className="auth__main">{children}</main>
    </div>
  );
}
