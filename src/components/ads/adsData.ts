// Stand-ins for the design's brand images (not available outside the design file).
export const IMGS = [
  "linear-gradient(135deg,#223439,#3fd3c2)",
  "linear-gradient(135deg,#6dff8e,#223439)",
  "linear-gradient(135deg,#3fd3c2,#f3f6f5 80%)",
];

export const STEP_DEFS: [string, string, string][] = [
  ["Goal", "What do you want to achieve?", "Pick one goal. We set up the right campaign type in Meta and TikTok for you."],
  ["Platforms", "Where should the ad run?", "Choose platforms. Automatic placement usually gives the best results."],
  ["Audience", "Who should see it?", "Start broad and let the platforms find the right people, or narrow it down."],
  ["Ad", "Create the ad", "Choose a format, add images or video and write the text — or let AI do it."],
  ["Budget", "Budget and schedule", "Set how much to spend and for how long. You can pause anytime."],
  ["Review", "Review and publish", "Check everything once more. The platforms review the ad before it goes live."],
];

export const GOALS: [string, string, string, string, string][] = [
  ["awareness", "Awareness", "Show your ads to as many people as possible who are likely to remember them.", "TikTok: Reach", "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"],
  ["traffic", "Traffic", "Send people to holdflight.se, a landing page or your app.", "TikTok: Traffic", "M5 3l14 8-6 2-2 6z"],
  ["engagement", "Engagement", "Get more messages, video views, likes, comments or event responses.", "TikTok: Community interaction / Video views", "M4 5h16v11H9l-5 4z"],
  ["leads", "Leads", "Collect leads with a form, calls or messages.", "TikTok: Lead generation", "M3 4h18l-7 9v6l-4 2v-8z"],
  ["app", "App promotion", "Get more people to install and use your app.", "TikTok: App promotion", "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 6.5M19 14a7 7 0 0 1 3 6"],
  ["sales", "Sales", "Find people likely to buy your product or service.", "TikTok: Website conversions", "M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0"],
];

export const PLATS: [string, string, string][] = [
  ["fb", "Facebook", "Feed, Stories, Reels, Marketplace"],
  ["ig", "Instagram", "Feed, Stories, Reels, Explore"],
  ["tt", "TikTok", "For You feed"],
];

export const PLACEMENTS: [string, string][] = [["feeds", "Feeds"], ["stories", "Stories"], ["reels", "Reels"], ["messenger", "Messenger"], ["tiktok", "TikTok For You"]];

export const PLACES: [string, string, "country" | "city" | "region", number][] = [
  ["Sverige", "Country", "country", 6100000], ["Norge", "Country", "country", 3400000], ["Danmark", "Country", "country", 4000000], ["Finland", "Country", "country", 3600000],
  ["Stockholm", "City · Stockholms län", "city", 900000], ["Göteborg", "City · Västra Götalands län", "city", 450000], ["Malmö", "City · Skåne län", "city", 260000],
  ["Uppsala", "City · Uppsala län", "city", 150000], ["Sundsvall", "City · Västernorrlands län", "city", 75000], ["Härnösand", "City · Västernorrlands län", "city", 20000],
  ["Umeå", "City · Västerbottens län", "city", 100000], ["Luleå", "City · Norrbottens län", "city", 60000], ["Östersund", "City · Jämtlands län", "city", 50000],
  ["Gävle", "City · Gävleborgs län", "city", 80000], ["Örebro", "City · Örebro län", "city", 110000], ["Västerås", "City · Västmanlands län", "city", 120000],
  ["Linköping", "City · Östergötlands län", "city", 120000], ["Norrköping", "City · Östergötlands län", "city", 110000], ["Jönköping", "City · Jönköpings län", "city", 100000],
  ["Helsingborg", "City · Skåne län", "city", 110000], ["Karlstad", "City · Värmlands län", "city", 70000], ["Växjö", "City · Kronobergs län", "city", 70000],
  ["Västernorrlands län", "Region · Sverige", "region", 200000], ["Stockholms län", "Region · Sverige", "region", 1900000], ["Skåne län", "Region · Sverige", "region", 1100000],
];
export const RADIUS_FACTOR: Record<string, number> = { "0": 0.6, "10": 1, "20": 1.5, "40": 2.2, "80": 3.2 };
export const RADII: [string, string, string][] = [["0", "City only", "city only"], ["10", "+10 km", "+10 km"], ["20", "+20 km", "+20 km"], ["40", "+40 km", "+40 km"], ["80", "+80 km", "+80 km"]];

export const INTERESTS: [string, string][] = [
  ["owners", "Small business owners"], ["entre", "Entrepreneurship"], ["ai", "Artificial intelligence"],
  ["mkt", "Digital marketing"], ["cs", "Customer service"], ["saas", "Software & SaaS"],
];
export const AUD_TOGGLES: [string, string, string][] = [
  ["advantage", "Let the platforms expand the audience", "Meta Advantage+ and TikTok targeting expansion find similar people when it helps results."],
  ["visitors", "Include website visitors", "People who visited holdflight.se in the last 30 days."],
  ["customers", "Include a customer list", "Upload a CSV with emails or phone numbers to reach existing customers."],
];
export const FORMATS: [string, string, string][] = [["image", "Single image", "1 image"], ["video", "Video", "9:16 or 1:1, up to 60 s"], ["carousel", "Carousel", "2–10 images"]];

export const STATUS_CLR: Record<string, [string, string]> = {
  Active: ["#DDFBE5", "#0F6B32"], Paused: ["#EEF2F1", "#3F4F4D"], Draft: ["#EEF2F1", "#3F4F4D"], "In review": ["#FFF4DB", "#8A4B00"], Rejected: ["#FDE7E5", "#B42318"],
};
export const BASE_CAMPAIGNS: [string, string, [string, string][], string, string, string, string][] = [
  ["Phone AI – leads november", "Facebook, Instagram · Leads", [["Meta", "Active"]], "200 kr/day", "3 840 kr", "46 leads", "83 kr"],
  ["Holdflight – awareness Q4", "Facebook, Instagram, TikTok · Awareness", [["Meta", "Active"], ["TikTok", "In review"]], "5 000 kr total", "2 310 kr", "58 200 reached", "40 kr / 1 000"],
  ["Chat AI – demo video", "TikTok · Engagement", [["TikTok", "Draft"]], "150 kr/day", "—", "—", "—"],
];
export const CAMP_KPIS = [["Spent this month", "6 150 kr"], ["Leads", "46"], ["Cost per lead", "83 kr"], ["People reached", "58 200"]];

export const AI_SINGLE: [string, string][] = [
  ["Phone AI never sleeps", "A calm 3D scene at night: a glowing phone answering a call, in brand green and blue."],
  ["Missed calls → booked meetings", "Missed-call icons turning into a neat calendar full of meetings."],
  ["Your new AI colleague", "Minimal 3D shapes forming a headset, with room for a short headline."],
];
export const AI_CAROUSEL: [string, string, string[]][] = [
  ["How Phone AI works in 3 steps", "A customer calls · the AI answers in Swedish · the meeting lands in your calendar.", ["A customer calls", "The AI answers in Swedish", "The meeting is booked", "You get a summary", "Follow-up by SMS"]],
  ["3 products, one platform", "Phone AI, Chat AI and Content Planner — one card each.", ["Phone AI", "Chat AI", "Content Planner", "SEO / AEO", "All in one place"]],
  ["Before and after AI", "Card by card: from missed calls and a full inbox to a calm, booked week.", ["Missed calls", "Full inbox", "AI takes over", "Meetings booked", "A calmer week"]],
];
export const AI_STYLES: [string, string][] = [["brand", "Brand colors"], ["d3", "3D style"], ["nopeople", "No people"], ["text", "Text in image"]];

export const AI_WRITE = {
  primary: "Låt AI svara i telefon medan du jobbar. Phone AI tar samtalen, bokar möten och skickar sammanfattningar – på svenska, dygnet runt.",
  headline: "Missa aldrig ett samtal igen",
};
