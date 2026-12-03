"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

import { displayName, initials, useAuthUser } from "@/lib/user";
import { fetchUserCompanies, useActiveCompanyId, type UserCompany } from "@/lib/companies";

type CompanyCard = UserCompany;

function CompanyLogo({ name, src }: { name: string; src?: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (src && !failed) {
    return (
      <span className="pf-co__mark pf-co__mark--logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${name} logo`} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      </span>
    );
  }
  return <span className="pf-co__mark" aria-hidden="true">{(name || "?").slice(0, 2).toUpperCase()}</span>;
}

export function Profile() {
  const authUser = useAuthUser();
  const user = authUser ?? null;
  const [userCompanies, setUserCompanies] = useState<CompanyCard[]>([]);
  const currentCompany = useActiveCompanyId();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 1. Identify the user (waits for Firebase to restore the session).
  useEffect(() => {
    if (authUser === null) {
      setUserCompanies([]);
      setLoading(false);
    }
  }, [authUser]);

  // 2. Once we know who they are, fetch their companies by Firebase uid.
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setLoading(true);
    setError("");
    fetchUserCompanies(user.uid)
      .then((companies) => {
        if (!cancelled) setUserCompanies(companies);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load companies:", err);
        setError("We couldn’t load your companies. Please try again.");
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [user]);

  return (
    <div className="pf">
      <section className="pf-hero">
        <div className="pf-hero__who">
          <span className="pf-av">{initials(user)}</span>
          <div>
            <h1>{displayName(user) || "\u00a0"}</h1>
            <span>{user?.email || ""}</span>
            <span className="pf-uid">User ID · {user?.uid || ""}</span>
          </div>
        </div>
        <button type="button" className="pf-edit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" /></svg>Edit profile</button>
      </section>

      <section className="pf-card">
        <h2>Personal information</h2>
        <div className="pf-fields">
          <label>Name<input type="text" value={displayName(user)} readOnly /></label>
          <label>Email<input type="email" value={user?.email || ""} readOnly /></label>
        </div>
      </section>

      <div className="pf-head">
        <div>
          <h2>My companies</h2>
          <span>{userCompanies.length} companies · switch workspace from the sidebar</span>
        </div>
        <Link href="/company-scraper" className="pf-add"><Icon name="plus" size={16} strokeWidth={2} />Add company</Link>
      </div>

      {loading ? (
        <div className="pf-grid" role="status" aria-busy="true" aria-label="Loading companies">
          {Array.from({ length: 8 }, (_, i) => i).map((i) => (
            <section key={i} className="pf-co pf-sk" aria-hidden="true">
              <div className="pf-co__top">
                <span className="sk sk--logo" />
                <span className="sk sk--badge" />
              </div>
              <div className="pf-co__t">
                <span className="sk sk--title" />
                <span className="sk sk--sub" />
              </div>
              <div className="pf-sk__lines">
                <span className="sk sk--line" />
                <span className="sk sk--line" />
                <span className="sk sk--line sk--short" />
              </div>
              <div className="pf-co__foot">
                <span className="sk sk--link" />
                <span className="sk sk--btn" />
              </div>
            </section>
          ))}
        </div>
      ) : error ? (
        <div role="alert">{error}</div>
      ) : (
        <div className="pf-grid">
          {userCompanies.map((company) => (
            <section key={company.uuid} className="pf-co">
              <div className="pf-co__top">
                <CompanyLogo name={company.company_name} src={company.logo_url} />
                {currentCompany === company.uuid && (
                  <span className="pf-co__badge">
                    Active workspace
                  </span>
                )}
              </div>

              <div className="pf-co__t">
                <h3>{company.company_name}</h3>
                <span>{company.industry}</span>
              </div>

              <p>{company.company_info == null ? "" : String(company.company_info)}</p>
              <div className="pf-co__foot">
              {company.url && (
                <a href={company.url} target="_blank" rel="noreferrer">{company.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
              )}
                <Link href="/settings#business">Open</Link>
              </div>
            </section>
          ))}

          
          <Link href="/company-scraper" className="pf-new">
            <span><Icon name="plus" size={20} strokeWidth={2} /></span>
            Add a new company
          </Link>
        </div>
      )}
      </div>
  );
}
