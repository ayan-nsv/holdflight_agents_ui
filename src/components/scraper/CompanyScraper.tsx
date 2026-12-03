"use client";

import { useEffect, useRef, useState } from "react";

type Notice = { text: string; kind: "ok" | "error" } | null;

export function CompanyScraper() {
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState(false);
  const [busy, setBusy] = useState(false);
  const [running, setRunning] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const err = notice?.kind === "error";

  function extract() {
    const q = query.trim();
    if (busy) return;
    if (!q) {
      setNotice({ text: "Enter a company name or website to search.", kind: "error" });
      return;
    }
    setBusy(true);
    setRunning(q);
    setNotice(null);
    // Prototype: stands in for the scraping job. Replace with the real extraction request.
    timer.current = setTimeout(() => {
      setBusy(false);
      setNotice({ text: `Finished extracting data for “${q}”.`, kind: "ok" });
    }, 3200);
  }

  return (
    <div className="cx">
      <header className="cx__head">
        <span className="eyebrow">Companies · Tools</span>
        <h1 className="page__title">Company Scraper</h1>
        <p className="page__sub">Search for a company by name or website, then extract its public details into your workspace.</p>
      </header>

      <section aria-label="Search and extract" className="cx-hero">
        <div className="cx-glass">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              extract();
            }}
          >
            <label htmlFor="scraper-query" className="sr-only">Company name or website</label>
            <div className="cx-search" data-focus={focus} data-invalid={err}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" /></svg>
              <input
                id="scraper-query"
                type="search"
                autoComplete="off"
                placeholder="Company name or website, e.g. holdflight.se"
                value={query}
                aria-describedby="scraper-msg"
                aria-invalid={err}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (err) setNotice(null);
                }}
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
              />
              {query.length > 0 && (
                <button type="button" className="cx-clear" aria-label="Clear search" onClick={() => { setQuery(""); setNotice(null); }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              )}
            </div>
          </form>
        </div>

        <button type="button" className="cx-go" aria-disabled={busy} data-busy={busy} onClick={extract}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 19h16" /></svg>
          {busy ? "Extracting…" : "Extract data"}
        </button>

        <div id="scraper-msg" role="status" aria-live="polite" className="cx-msg">
          {busy && (
            <div className="cx-pill cx-busy">
              <svg className="cx-spin" width="40" height="40" viewBox="0 0 44 44" aria-hidden="true">
                <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="4" />
                <circle cx="22" cy="22" r="18" fill="none" stroke="#6DFF8E" strokeWidth="4" strokeLinecap="round" strokeDasharray="34 80" />
              </svg>
              <span className="cx-busy__t"><b>Extracting data…</b><small>Searching public sources for “{running}”</small></span>
            </div>
          )}
          {!busy && notice && (
            <span className="cx-pill cx-note" data-kind={notice.kind}>{notice.text}</span>
          )}
        </div>
      </section>

      <p className="cx-tip">Tip: a website address (like holdflight.se) gives the most accurate results.</p>
    </div>
  );
}
