"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { fetchUserCompanies, setActiveCompanyId, useActiveCompanyId, type UserCompany } from "@/lib/companies";
import { useAuthUser } from "@/lib/user";

type Company = { id: string; name: string; initials?: string };
type Group = { id: string; name: string; parentId: string | null; memberIds: string[] };
type GroupUi = { expanded: boolean; managing: boolean; picker: boolean };
type Toast = { text: string; undo: (() => void) | null };

// Groups are UI-only for now (local to this browser, not synced with the backend).
const SHOW_GROUPS = true;
const DEFAULT_GROUPS: Group[] = [];
const GROUPS_KEY = "hf-company-groups";

const initials = (c: Company) => c.initials ?? c.name.slice(0, 2).toUpperCase();
const groupInitials = (name: string) => {
  const w = name.trim().split(/\s+/);
  return ((w[0]?.[0] ?? "") + (w[1]?.[0] ?? w[0]?.[1] ?? "")).toUpperCase();
};

function sanitize(raw: unknown, COMPANIES: Company[]): Group[] {
  if (!Array.isArray(raw)) return DEFAULT_GROUPS;
  const seen = new Set<string>();
  return raw
    .filter((g) => g && g.id && g.name)
    .map((g) => {
      const parentId = g.parentId && COMPANIES.some((c) => c.id === g.parentId) ? (g.parentId as string) : null;
      const ids = [parentId, ...(g.memberIds ?? [])].filter((id): id is string => {
        if (!id || !COMPANIES.some((c) => c.id === id) || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
      return { id: g.id, name: g.name, parentId, memberIds: ids };
    });
}

// Case- and whitespace-insensitive matching, best match first:
// exact → starts with → contains (earlier is better) → letters in order (typo-tolerant).
const squash = (v: string) => v.toLowerCase().replace(/\s+/g, "");
function matchScore(name: string, q: string): number {
  const n = squash(name);
  if (n === q) return 0;
  if (n.startsWith(q)) return 1;
  const i = n.indexOf(q);
  if (i >= 0) return 2 + i / 1000;
  if (q.length >= 2) {
    let j = 0;
    for (const ch of n) if (ch === q[j] && ++j === q.length) return 3;
  }
  return -1;
}

type Draft = { name: string; parent: string; members: Record<string, boolean>; tried: boolean; focus: boolean };
const emptyDraft = (): Draft => ({ name: "", parent: "", members: {}, tried: false, focus: false });

export function CompanySwitcher() {
  const authUser = useAuthUser();
  const selected = useActiveCompanyId() ?? "";
  const [COMPANIES, setCompanies] = useState<Company[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const byId = (id: string): Company => COMPANIES.find((c) => c.id === id) ?? { id, name: id };
  const [groups, setGroups] = useState<Group[]>(DEFAULT_GROUPS);
  const [ui, setUi] = useState<Record<string, GroupUi>>({});
  const [compOpen, setCompOpen] = useState(true);
  const [toast, setToast] = useState<Toast | null>(null);
  const [dlg, setDlg] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [query, setQuery] = useState("");
  const [revealed, setRevealed] = useState(false);
  const touchY = useRef<number | null>(null);
  const [searchFocus, setSearchFocus] = useState(false);
  const listEl = useRef<HTMLDivElement>(null);
  const newBtn = useRef<HTMLButtonElement>(null);
  const dialogEl = useRef<HTMLDivElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Load only the signed-in user's companies; the first one becomes active by default.
  useEffect(() => {
    if (authUser === undefined) return;
    if (authUser === null) { setCompanies([]); setStatus("ready"); return; }
    let cancelled = false;
    setStatus("loading");
    fetchUserCompanies(authUser.uid)
      .then((list: UserCompany[]) => {
        if (cancelled) return;
        const sorted = list
          .map((c) => ({ id: c.uuid, name: c.company_name || "Untitled company" }))
          .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base", numeric: true }));
        setCompanies(sorted);
        const cur = window.localStorage.getItem("hf-active-company");
        if (sorted.length && !(cur && sorted.some((c) => c.id === cur))) setActiveCompanyId(sorted[0].id);
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load companies:", err);
        setStatus("error");
      });
    return () => { cancelled = true; };
  }, [authUser]);

  useEffect(() => {
    if (!SHOW_GROUPS) return;
    try {
      const raw = window.localStorage.getItem(GROUPS_KEY);
      if (raw) setGroups(sanitize(JSON.parse(raw), COMPANIES));
    } catch {}
  }, [COMPANIES]);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function saveGroups(next: Group[]) {
    setGroups(next);
    try {
      window.localStorage.setItem(GROUPS_KEY, JSON.stringify(next));
    } catch {}
  }
  const pick = (id: string) => setActiveCompanyId(id);
  function showToast(text: string, undo: (() => void) | null) {
    clearTimeout(toastTimer.current);
    setToast({ text, undo });
    toastTimer.current = setTimeout(() => setToast(null), 5000);
  }
  function hideToast() {
    clearTimeout(toastTimer.current);
    setToast(null);
  }

  const uiOf = (id: string): GroupUi => ({ ...{ expanded: true, managing: false, picker: false }, ...ui[id] });
  const patchUi = (id: string, patch: Partial<GroupUi>) => setUi((u) => ({ ...u, [id]: { ...uiOf(id), ...patch } }));

  const grouped = new Set(groups.flatMap((g) => g.memberIds));
  const free = COMPANIES.filter((c) => !grouped.has(c.id));

  // Live filter for the COMPANIES list. The search box shows once the list has been scrolled.
  const q = squash(query);
  const shown = q
    ? free
        .map((c) => ({ c, score: matchScore(c.name, q) }))
        .filter((x) => x.score >= 0)
        .sort((a, b) => a.score - b.score || a.c.name.localeCompare(b.c.name, undefined, { sensitivity: "base", numeric: true }))
        .map((x) => x.c)
    : free;
  const showSearch = revealed || searchFocus || q !== "";
  const atTop = () => (listEl.current?.scrollTop ?? 0) <= 0;
  // Scrolling up while the list is at its initial position reveals the search bar;
  // scrolling down into the list hides it again (unless it's in use).
  const reveal = () => setRevealed(true);
  const tuck = () => { if (!searchFocus && q === "") setRevealed(false); };

  // Keep the active company in the middle of the list: jump there on load / when it changes,
  // and glide back to it (smooth scroll) whenever the pointer leaves the companies list.
  useEffect(() => {
    if (status !== "ready" || !selected || !compOpen) return;
    const list = listEl.current;
    if (!list) return;
    const center = (smooth: boolean) => {
      if (showSearch) return; // don't fight the search bar while it is in use
      const row = list.querySelector<HTMLElement>('.cs__row[aria-current="true"]');
      if (!row) return;
      const lr = list.getBoundingClientRect(), rr = row.getBoundingClientRect();
      const delta = rr.top - lr.top - (list.clientHeight - rr.height) / 2;
      if (Math.abs(delta) < 2) return;
      list.scrollTo({ top: Math.max(0, list.scrollTop + delta), behavior: smooth ? "smooth" : "auto" });
    };
    center(false);
    const onLeave = () => center(true);
    list.addEventListener("mouseleave", onLeave);
    return () => list.removeEventListener("mouseleave", onLeave);
  }, [status, selected, compOpen, showSearch, COMPANIES.length]);

  function change(kind: "add" | "remove", groupId: string, companyId: string, isUndo = false) {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const name = byId(companyId).name;
    const next = groups.map((g) => {
      if (g.id !== groupId) return g;
      const ids = g.memberIds.filter((x) => x !== companyId);
      return { ...g, memberIds: kind === "add" ? [...ids, companyId] : ids };
    });
    saveGroups(next);
    if (kind === "add") patchUi(groupId, { picker: false });
    if (isUndo) return hideToast();
    showToast(
      kind === "add" ? `${name} added to ${group.name}` : `${name} removed from ${group.name}`,
      () => {
        // Undo against the latest saved state, not the closure's stale copy.
        const latest = sanitize(JSON.parse(window.localStorage.getItem(GROUPS_KEY) ?? "null") ?? DEFAULT_GROUPS, COMPANIES);
        const g = latest.find((x) => x.id === groupId);
        if (!g) return;
        const ids = g.memberIds.filter((x) => x !== companyId);
        saveGroups(latest.map((x) => (x.id === groupId ? { ...x, memberIds: kind === "add" ? ids : [...ids, companyId] } : x)));
        hideToast();
      },
    );
  }

  function deleteGroup(id: string) {
    let latest = groups;
    try {
      latest = sanitize(JSON.parse(window.localStorage.getItem(GROUPS_KEY) ?? "null") ?? groups, COMPANIES);
    } catch {}
    saveGroups(latest.filter((g) => g.id !== id));
    hideToast();
  }

  // ---- New group dialog ----
  function openDialog() {
    setDraft(emptyDraft());
    setDlg(true);
  }
  function closeDialog() {
    setDlg(false);
    setTimeout(() => newBtn.current?.focus(), 0);
  }
  useEffect(() => {
    if (dlg) setTimeout(() => nameInput.current?.focus(), 40);
  }, [dlg]);

  const trimmed = draft.name.trim();
  const nameError = !trimmed
    ? "Give the group a name."
    : groups.some((g) => g.name.toLowerCase() === trimmed.toLowerCase())
      ? "A group with this name already exists."
      : "";
  const showError = !!nameError && (draft.tried || (!!trimmed && !draft.focus));

  function submitDialog() {
    if (nameError) {
      setDraft((d) => ({ ...d, tried: true }));
      nameInput.current?.focus();
      return;
    }
    const parentId = draft.parent && !grouped.has(draft.parent) ? draft.parent : null;
    const memberIds = [
      ...(parentId ? [parentId] : []),
      ...COMPANIES.map((c) => c.id).filter((id) => draft.members[id] && id !== parentId && !grouped.has(id)),
    ];
    const group: Group = { id: "g" + Date.now().toString(36), name: trimmed, parentId, memberIds };
    saveGroups([...groups, group]);
    setUi((u) => ({ ...u, [group.id]: { expanded: true, managing: false, picker: false } }));
    setDlg(false);
    setTimeout(() => newBtn.current?.focus(), 0);
    const n = memberIds.length;
    showToast(`${group.name} created with ${n === 1 ? "1 company" : n + " companies"}`, () => deleteGroup(group.id));
  }

  function onDialogKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.stopPropagation();
      closeDialog();
      return;
    }
    if (e.key !== "Tab" || !dialogEl.current) return;
    const f = Array.from(
      dialogEl.current.querySelectorAll<HTMLElement>('button, input, [href], [tabindex]:not([tabindex="-1"])'),
    ).filter((el) => !(el as HTMLButtonElement).disabled);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  const memberCount = free.filter((c) => draft.members[c.id] && c.id !== draft.parent).length + (draft.parent ? 1 : 0);
  const memberSummary = memberCount === 0 ? "none selected" : `${memberCount} selected`;

  return (
    <div className="cs" role="region" aria-label="Companies">
      {SHOW_GROUPS && <div className="cs__head">
        <h2 className="cs__title">GROUPS</h2>
        <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <span className="cs__count" aria-label={`${groups.length} ${groups.length === 1 ? "group" : "groups"}`}>
            {groups.length}
          </span>
          <button ref={newBtn} type="button" className="cs__add" aria-label="Create a new group" aria-haspopup="dialog" onClick={openDialog}>
            <Icon name="plus" size={16} strokeWidth={2.4} />
          </button>
        </span>
      </div>}

      {SHOW_GROUPS && groups.length === 0 && <p className="cs__empty">No groups yet.</p>}

      {SHOW_GROUPS && groups.map((g) => {
        const u = uiOf(g.id);
        const panel = `cs-panel-${g.id}`;
        const picker = `cs-picker-${g.id}`;
        const ids = g.parentId ? [g.parentId, ...g.memberIds.filter((x) => x !== g.parentId)] : g.memberIds;
        const mark = g.parentId ? initials(byId(g.parentId)) : groupInitials(g.name);
        return (
          <div key={g.id} className="cs__group">
            <div className="cs__grow">
              <button
                type="button"
                className="cs__row cs__row--group"
                aria-expanded={u.expanded}
                aria-controls={panel}
                onClick={() => patchUi(g.id, { expanded: !u.expanded })}
              >
                <Icon name="chevronRight" size={14} strokeWidth={2.4} className="cs__chev" />
                <span className="cs__mark cs__mark--lg" aria-hidden="true">{mark}</span>
                <span className="cs__name">
                  <b>{g.name}</b>
                  <small>{ids.length === 1 ? "1 company" : `${ids.length} companies`}</small>
                </span>
              </button>
              <button
                type="button"
                className="cs__manage"
                aria-pressed={u.managing}
                aria-label={(u.managing ? "Done managing " : "Manage ") + g.name}
                onClick={() => patchUi(g.id, u.managing ? { managing: false, picker: false } : { managing: true, expanded: true })}
              >
                {u.managing ? "Done" : "Manage"}
              </button>
            </div>

            {u.expanded && (
              <div id={panel} className="cs__list">
                {ids.map((id) => {
                  const c = byId(id);
                  const isParent = id === g.parentId;
                  const sel = selected === id;
                  return (
                    <div key={id} className="cs__mrow">
                      <button type="button" className="cs__row" aria-current={sel ? "true" : undefined} onClick={() => pick(id)}>
                        <span className="cs__mark" aria-hidden="true">{initials(c)}</span>
                        <span className="cs__name">
                          <b>{c.name}</b>
                          <small>{isParent ? "Parent company" : "Subsidiary"}</small>
                        </span>
                        {sel && <Icon name="check" size={14} strokeWidth={2.6} />}
                      </button>
                      {u.managing && !isParent && (
                        <button type="button" className="cs__ico cs__ico--remove" aria-label={`Remove ${c.name} from ${g.name}`} onClick={() => change("remove", g.id, id)}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12h8" /></svg>
                        </button>
                      )}
                      {u.managing && isParent && (
                        <span role="img" className="cs__ico" aria-label={`${c.name} is the parent company and can’t be removed`} title="Parent company can’t be removed">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                        </span>
                      )}
                    </div>
                  );
                })}

                {u.managing && (
                  <div className="cs__manage-panel">
                    <button type="button" className="cs__dashed" aria-expanded={u.picker} aria-controls={picker} onClick={() => patchUi(g.id, { picker: !u.picker })}>
                      <Icon name="plus" size={14} strokeWidth={2.4} />
                      Add company
                    </button>
                    {u.picker && (
                      <div id={picker} role="group" aria-label={`Companies you can add to ${g.name}`} className="cs__picker">
                        {free.length ? (
                          free.map((c) => (
                            <div key={c.id} className="cs__prow">
                              <span className="cs__mark cs__mark--sm" aria-hidden="true">{initials(c)}</span>
                              <span className="cs__pname">{c.name}</span>
                              <button type="button" className="cs__padd" aria-label={`Add ${c.name} to ${g.name}`} onClick={() => change("add", g.id, c.id)}>
                                Add
                              </button>
                            </div>
                          ))
                        ) : (
                          <p className="cs__empty">Every company already belongs to a group.</p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      <div className={SHOW_GROUPS ? "cs__head cs__head--spaced" : "cs__head"}>
        <h2 className="cs__title">
          <button type="button" className="cs__toggle" aria-expanded={compOpen} aria-controls="company-list" onClick={() => setCompOpen((o) => !o)}>
            <Icon name="chevronRight" size={12} strokeWidth={2.6} className="cs__chev" />
            COMPANIES
          </button>
        </h2>
        <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <span className="cs__count" aria-label={`${COMPANIES.length} companies`}>
            {COMPANIES.length}
          </span>
          <Link href="/company-scraper" className="cs__add" aria-label="Find a new company in Company Scraper">
            <Icon name="plus" size={16} strokeWidth={2.4} />
          </Link>
        </span>
      </div>

      {compOpen && (
        <div id="company-list" ref={listEl} className="cs__clist" onScroll={(e) => { if (e.currentTarget.scrollTop > 4) tuck(); }}
          onWheel={(e) => { if (e.deltaY < -2 && atTop()) reveal(); else if (e.deltaY > 2) tuck(); }}
          onTouchStart={(e) => { touchY.current = e.touches[0].clientY; }}
          onTouchMove={(e) => {
            if (touchY.current == null) return;
            const dy = e.touches[0].clientY - touchY.current;
            if (dy > 14 && atTop()) reveal();
            else if (dy < -14) tuck();
          }}>
      {status === "ready" && free.length > 0 && (
        <div className="cs__searchwrap" data-open={showSearch} inert={!showSearch}>
        <div className="cs__search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" /></svg>
          <input
            type="text"
            aria-label="Search companies"
            placeholder="Search companies"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") { if (query) setQuery(""); else { setRevealed(false); e.currentTarget.blur(); } }
              if (e.key === "Enter" && shown[0]) pick(shown[0].id);
            }}
          />
        </div>
        </div>
      )}
      {status === "loading" ? (
        <p className="cs__empty">Loading companies…</p>
      ) : status === "error" ? (
        <p className="cs__empty">We couldn’t load your companies.</p>
      ) : free.length && !shown.length ? (
        <p className="cs__empty" role="status">No company found for “{query.trim()}”.</p>
      ) : free.length ? (
        <div className="cs__list">
          {shown.map((c) => (
            <button key={c.id} type="button" className="cs__row" aria-current={selected === c.id ? "true" : undefined} onClick={() => pick(c.id)}>
              <span className="cs__mark" aria-hidden="true">{initials(c)}</span>
              <span className="cs__name">
                <b>{c.name}</b>
                <small>Company</small>
              </span>
              {selected === c.id && <Icon name="check" size={14} strokeWidth={2.6} />}
            </button>
          ))}
        </div>
      ) : (
        <p className="cs__empty">No companies yet.</p>
      )}
        </div>
      )}

      <Link href="/settings" className="cs__link">
        Manage companies &amp; access →
      </Link>

      {dlg && (
        <div className="cs-modal" onClick={(e) => { if (e.target === e.currentTarget) closeDialog(); }} onKeyDown={onDialogKey}>
          <div ref={dialogEl} role="dialog" aria-modal="true" aria-labelledby="new-group-title" aria-describedby="new-group-desc" className="cs-dialog">
            <div className="cs-dialog__head">
              <span className="cs-dialog__icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4" /></svg>
              </span>
              <div className="cs-dialog__titles">
                <h2 id="new-group-title">New group</h2>
                <p id="new-group-desc">Bundle companies under one parent so you can switch between them quickly.</p>
              </div>
              <button type="button" className="cs-dialog__close" aria-label="Close" onClick={closeDialog}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>

            <div className="cs-field">
              <label htmlFor="new-group-name">Group name</label>
              <input
                ref={nameInput}
                id="new-group-name"
                type="text"
                autoComplete="off"
                maxLength={48}
                placeholder="e.g. Nordic Partners"
                value={draft.name}
                aria-invalid={showError}
                aria-describedby="new-group-name-msg"
                data-invalid={showError}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                onFocus={() => setDraft((d) => ({ ...d, focus: true }))}
                onBlur={() => setDraft((d) => ({ ...d, focus: false }))}
              />
              <span id="new-group-name-msg" className="cs-field__msg" data-error={showError}>{showError ? nameError : ""}</span>
            </div>

            <fieldset className="cs-fieldset">
              <legend>Parent company</legend>
              <div className="cs-options" style={{ maxHeight: 176 }}>
                <label className="cs-opt" data-on={draft.parent === ""}>
                  <input type="radio" name="new-group-parent" checked={draft.parent === ""} onChange={() => setDraft((d) => ({ ...d, parent: "" }))} />
                  <span className="cs-opt__none" aria-hidden="true" />
                  <span className="cs-opt__txt"><b>No parent</b><small>Group stands on its own</small></span>
                </label>
                {free.map((c) => (
                  <label key={c.id} className="cs-opt" data-on={draft.parent === c.id}>
                    <input type="radio" name="new-group-parent" checked={draft.parent === c.id} onChange={() => setDraft((d) => ({ ...d, parent: c.id }))} />
                    <span className="cs__mark" aria-hidden="true">{initials(c)}</span>
                    <span className="cs-opt__txt"><b>{c.name}</b><small>Becomes the parent company</small></span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="cs-fieldset">
              <legend>Member companies <span>· {memberSummary}</span></legend>
              {free.filter((c) => c.id !== draft.parent).length ? (
                <div className="cs-options" style={{ maxHeight: 196 }}>
                  {free.filter((c) => c.id !== draft.parent).map((c) => (
                    <label key={c.id} className="cs-opt" data-on={!!draft.members[c.id]}>
                      <input type="checkbox" checked={!!draft.members[c.id]} onChange={() => setDraft((d) => ({ ...d, members: { ...d.members, [c.id]: !d.members[c.id] } }))} />
                      <span className="cs__mark" aria-hidden="true">{initials(c)}</span>
                      <span className="cs-opt__name">{c.name}</span>
                      <small>Subsidiary</small>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="cs-options cs__empty">No other companies are free to add. Remove a company from its group first.</p>
              )}
            </fieldset>

            <div className="cs-dialog__foot">
              <button type="button" className="cs-btn" onClick={closeDialog}>Cancel</button>
              <button type="button" className="cs-btn cs-btn--primary" aria-disabled={!!nameError} data-disabled={!!nameError} onClick={submitDialog}>
                Create group
              </button>
            </div>
          </div>
        </div>
      )}

      <div role="status" aria-live="polite" className="cs-toastwrap">
        {toast && (
          <div className="cs-toast">
            <span>{toast.text}</span>
            {toast.undo && <button type="button" onClick={toast.undo}>Undo</button>}
          </div>
        )}
      </div>
    </div>
  );
}
