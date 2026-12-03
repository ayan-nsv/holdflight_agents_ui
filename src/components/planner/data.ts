export type ChannelId = "li" | "ig" | "fb" | "tt" | "blog" | "nl";
export type Status = "pub" | "sched" | "draft";
export type View = "year" | "month" | "week" | "feed";

export type Channel = { id: ChannelId; name: string; g: string; time: string };
export type Post = {
  id: string;
  date: Date; // local date + time the post is scheduled for
  ch: ChannelId;
  title: string;
  time: string;
  st: Status;
  isNew: boolean;
  img: number; // thumbnail variant 0-2
  imageUrl?: string;
};

export const CHANNELS: Channel[] = [
  { id: "li", name: "LinkedIn", g: "in", time: "09:00" },
  { id: "ig", name: "Instagram", g: "IG", time: "15:00" },
  { id: "fb", name: "Facebook", g: "f", time: "13:00" },
  { id: "tt", name: "TikTok", g: "TT", time: "12:00" },
  { id: "blog", name: "Blog", g: "B", time: "08:00" },
  { id: "nl", name: "Newsletter", g: "NL", time: "10:00" },
];
export const CHANNEL_BY_ID = Object.fromEntries(CHANNELS.map((c) => [c.id, c])) as Record<ChannelId, Channel>;

export const IDEA_POOL = [
  "Real examples: AI in daily work",
  "Tips to get more value from AI",
  "How AI supports your next chapter",
  "Behind the scenes: building an AI agent",
  "Common AI myths, explained",
  "One task, before and after AI",
];

export const STATUS_STYLE: Record<Status, { label: string; bg: string; fg: string; dot: string; cal: string }> = {
  pub: { label: "Published", bg: "#DDFBE5", fg: "#0F6B32", dot: "#16A34A", cal: "#16A34A" },
  sched: { label: "Scheduled", bg: "#FFF4DB", fg: "#8A4B00", dot: "#D97706", cal: "#F5B547" },
  draft: { label: "Draft", bg: "#EEF2F1", fg: "#3F4F4D", dot: "#8A9A98", cal: "#9FB3B0" },
};

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const WD_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DOW_UPPER = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
export const DOW_FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const THUMBS = [
  "linear-gradient(135deg,#6DFF8E,#3FD3C2)",
  "linear-gradient(135deg,#3FD3C2,#223439)",
  "linear-gradient(135deg,#F5D08A,#6DFF8E)",
];

export const sortPosts = (posts: Post[]) =>
  [...posts].sort((a, b) => a.date.getTime() - b.date.getTime());

// ---- Date helpers (all local time) ----
export const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3));
export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
export const daysBetween = (a: Date, b: Date) => Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / 86400000);
export const mondayOf = (d: Date) => addDays(startOfDay(d), -((d.getDay() + 6) % 7));
export const inRange = (d: Date, from: Date, to: Date) => d >= from && d < addDays(to, 1); // `to` is inclusive
export const whenText = (p: Post) => `${WD_SHORT[p.date.getDay()]}, ${MONTHS_SHORT[p.date.getMonth()]} ${p.date.getDate()} · ${p.time}`;

export function groupByDay(posts: Post[]) {
  const m = new Map<string, Post[]>();
  for (const p of posts) {
    const k = dayKey(p.date);
    const l = m.get(k);
    if (l) l.push(p); else m.set(k, [p]);
  }
  return m;
}

/** Background for a post thumbnail: its image when it has one, else the gradient placeholder. */
export const thumbBg = (p: Post) =>
  p.imageUrl ? `url("${p.imageUrl.replace(/"/g, "%22")}") center / cover no-repeat, ${THUMBS[p.img]}` : THUMBS[p.img];

export const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
