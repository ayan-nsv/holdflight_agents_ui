"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CompanySwitcher } from "@/components/CompanySwitcher";
import { Icon, Logo } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import { useAgents, type Agents } from "@/lib/agents";
import { displayName, initials, useAuthUser } from "@/lib/user";

type NavItem = { label: string; href: string; icon: IconName; count?: string; ai?: boolean; agent?: keyof Agents };

const NAV: NavItem[] = [
  { label: "Overview", href: "/overview", icon: "chart" },
  { label: "Planner", href: "/planner", icon: "grid", count: "4" },
  { label: "Ads", href: "/ads", icon: "ads", agent: "ads" },
  { label: "Phone AI", href: "/phone-ai", icon: "phone", ai: true, agent: "phone" },
  { label: "Chat AI", href: "/chat-ai", icon: "chat", ai: true, agent: "chat" },
  { label: "SEO/AEO", href: "/seo", icon: "seo", agent: "seo" },
];

export function Sidebar() {
  const pathname = usePathname();
  const agents = useAgents();
  const user = useAuthUser();
  const name = displayName(user);
  const items = NAV.filter((n) => !n.agent || agents[n.agent]);
  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <aside className="side" aria-label="Sidebar">
      <Link href="/overview" className="side__brand" style={{ textDecoration: "none" }}>
        <Logo />
      </Link>

      <CompanySwitcher />

      <nav className="side__section" aria-label="Workspace">
        <span className="side__heading">WORKSPACE</span>
        {items.map((n) => (
          <Link key={n.href} href={n.href} className="nav" aria-current={current(n.href)}>
            <Icon name={n.icon} />
            <span className="nav__label">{n.label}</span>
            {n.count && <span className="badge">{n.count}</span>}
            {n.ai && <span className="badge-ai">AI</span>}
          </Link>
        ))}
      </nav>

      <div className="side__foot">
        <div className="promo">
          <span
            className="promo__glow"
            aria-hidden="true"
            style={{ top: -26, right: -22, width: 96, height: 96, background: "#6DFF8E", opacity: 0.55, filter: "blur(16px)" }}
          />
          <span
            className="promo__glow"
            aria-hidden="true"
            style={{ bottom: -30, right: 22, width: 104, height: 104, background: "#3FD3C2", opacity: 0.42, filter: "blur(18px)" }}
          />
          <span
            className="promo__glow"
            aria-hidden="true"
            style={{ bottom: -18, left: -26, width: 78, height: 78, background: "#6DFF8E", opacity: 0.3, filter: "blur(16px)" }}
          />
          <div className="promo__card">
            <svg className="promo__star" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2l2 7.5 7.5 2.5-7.5 2.5L12 22l-2-7.5L2.5 12 10 9.5z" />
            </svg>
            <span className="promo__title">A little inspiration?</span>
            <span className="promo__text">Your next great idea is one prompt away.</span>
            <Link href="/planner" className="promo__cta">
              Create with AI
              <Icon name="arrowUpRight" size={13} strokeWidth={2.2} />
            </Link>
          </div>
        </div>

        <Link href="/settings" className="nav nav--filled" aria-current={current("/settings")}>
          <Icon name="gear" />
          Settings
        </Link>
        <a href="#" className="nav">
          <Icon name="help" />
          <span className="nav__label">Help &amp; resources</span>
          <Icon name="arrowUpRight" size={13} strokeWidth={2} />
        </a>
      </div>

      <Link href="/profile" className="profile-chip" aria-label={`${name || "Your"} account and profile`}>
        <span className="avatar">{user ? initials(user) : ""}</span>
        <span className="profile-chip__text">
          <span className="profile-chip__name">{name || "\u00a0"}</span>
          <span className="profile-chip__role">{user?.email ?? "\u00a0"}</span>
        </span>
        <Icon name="chevronDown" size={16} strokeWidth={2} />
      </Link>
    </aside>
  );
}
