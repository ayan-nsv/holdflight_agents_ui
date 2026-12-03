import { ICONS, type IconName } from "@/lib/icons";

type Props = {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export function Icon({ name, size = 18, strokeWidth = 1.8, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="logo">
      <span className="logo__mark">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#223439" aria-hidden="true">
          <path d={ICONS.home} />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name" style={light ? undefined : { color: "var(--ink)" }}>
          holdflight
        </span>
        <span className="logo__tag">AI AGENTS</span>
      </span>
    </span>
  );
}
