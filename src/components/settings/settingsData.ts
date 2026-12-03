export type SubId = "channels" | "business" | "app" | "notifications" | "account" | "agents" | "billing" | "users" | "whatsapp" | "telegram" | "terms" | "privacy" | "signout";

export const SUBS: ([SubId, string, string, string] | null)[] = [
  ["channels", "Social media channels", "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4", "Configure your active marketing channels"],
  ["business", "Business Knowledge", "M3 8h18v12H3zM8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 14h18M11 14h2", "Brand profile, company info, products and surveys"],
  ["app", "App settings", "M12 21a9 9 0 1 1 0-18c5 0 9 3.6 9 8 0 2.5-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 21zM7.5 11h.01M10 7h.01M15 7h.01", "Switch between light and dark themes"],
  ["notifications", "Notifications", "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4", "Manage notification preferences"],
  ["account", "Account settings", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0", "Manage your image preferences"],
  ["agents", "Agents & add-ons", "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z", "Choose which AI agents you use"],
  ["billing", "Billing & subscription", "M3 6h18v12H3zM3 10h18M7 15h3", "Manage your subscription and billing"],
  ["users", "Users & roles", "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 6.5M19 14a7 7 0 0 1 3 6", "Who can work in which company, and with what role"],
  ["whatsapp", "WhatsApp", "M4 5h16v11H9l-5 4z", "Configure your WhatsApp number"],
  ["telegram", "Telegram", "M21 4L3 11l6 2 2 6 3-4 5 4z", "Connect your Telegram account"],
  null,
  ["terms", "Terms of use", "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6", "The terms for using the service"],
  ["privacy", "Privacy policy", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", "How we handle your data"],
  null,
  ["signout", "Sign out", "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10", "Sign out of your account"],
];

export const CHANNEL_DEFS = [
  { id: "email", name: "Email campaigns", icon: "M3 5h18v14H3zM3 6l9 7 9-7", social: false },
  { id: "blog", name: "Blog", icon: "M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3", social: false },
  { id: "instagram", name: "Instagram", glyph: "IG", social: true, handle: "@holdflight", accountType: "Business account" },
  { id: "facebook", name: "Facebook", glyph: "f", social: true, handle: "Holdflight", accountType: "Facebook page" },
  { id: "linkedin", name: "LinkedIn", glyph: "in", social: true, handle: "Holdflight", accountType: "Company page" },
  { id: "tiktok", name: "TikTok", glyph: "TT", social: true, handle: "@holdflight", accountType: "TikTok business account" },
] as { id: string; name: string; icon?: string; glyph?: string; social: boolean; handle?: string; accountType?: string }[];

export const AGENT_DEFS: [string, string, string, number, string][] = [
  ["phone", "Phone AI", "Answers calls, books meetings and handles callbacks — around the clock.", 1995, "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"],
  ["chat", "Chat AI", "A chatbot on your website that answers questions and captures leads.", 1495, "M4 5h16v11H9l-5 4zM8 10h8M8 13h5"],
  ["seo", "SEO / AEO", "Rankings, visibility in AI answers, technical audit and content studio.", 790, "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4M8 11l2 2 4-4"],
  ["ads", "Ads", "Create and run ads on Facebook, Instagram and TikTok in a few steps.", 990, "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"],
];
export const MENU_PREVIEW: [string, string, string | null][] = [
  ["Overview", "M3 21h18M6 17v-6M10 17V7M14 17v-4M18 17V4", null],
  ["Planner", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z", null],
  ["Ads", AGENT_DEFS[3][4], "ads"],
  ["Phone AI", AGENT_DEFS[0][4], "phone"],
  ["Chat AI", AGENT_DEFS[1][4], "chat"],
  ["SEO/AEO", AGENT_DEFS[2][4], "seo"],
];

export const COS = [
  { id: "hf", name: "Holdflight", type: "Parent company", tile: "HF", logo: true },
  { id: "fb", name: "Funnelbud", type: "Subsidiary", tile: "FB", logo: false },
];
export const RN: Record<string, string> = { admin: "Admin", editor: "Editor", writer: "Writer", viewer: "Viewer" };
export const PEOPLE: [string, string, string, string, string][] = [
  ["robin", "RJ", "Robin Järvi", "robin@holdflight.se", "Active"],
  ["sara", "SL", "Sara Lind", "sara@holdflight.se", "Active"],
  ["jonas", "JE", "Jonas Ek", "jonas@holdflight.se", "Active"],
  ["maja", "MH", "Maja Holm", "maja@holdflight.se", "Active"],
  ["erik", "EN", "Erik Nyström", "erik@funnelbud.se", "Active"],
  ["anna", "AB", "Anna Berg", "anna@funnelbud.se", "Invited"],
];
export const ROLE_CARDS: [string, string, string, boolean][] = [
  ["admin", "Admin", "Full access. Manages users, billing, integrations and all content.", true],
  ["editor", "Editor", "Creates, edits, approves and publishes. Can change brand profile, products and agent settings.", false],
  ["writer", "Writer", "Creates drafts and uses AI. Sends posts for review — can’t publish or schedule.", false],
  ["viewer", "Viewer", "Can see everything in the company, but can’t create or change anything.", false],
];
export const ROLE_CHIP: Record<string, [string, string]> = { admin: ["rgba(109,255,142,0.18)", "#6DFF8E"], editor: ["#DDFBE5", "#0F6B32"], writer: ["#E3EEFF", "#1E4E9C"], viewer: ["#EEF2F1", "#3F4F4D"] };
export const MATRIX: [string, string][] = [
  ["View planner, results and reports", "YYYY"], ["Create and edit drafts", "YYYN"], ["Generate content with AI", "YYYN"], ["Send posts for review", "YYYN"],
  ["Approve, schedule and publish", "YYNN"], ["Edit brand profile and products", "YYNN"], ["Phone AI and Chat AI settings", "YYNN"],
  ["Connect channels and integrations", "YNNN"], ["Manage users and roles", "YNNN"], ["Billing and subscription", "YNNN"],
];

export const BK_TABS: [string, string][] = [["brand", "Brand profile"], ["images", "Images"], ["info", "Company info"], ["products", "Products"], ["surveys", "Surveys"]];
export const BK_KEYWORDS = ["AI-agenter", "marknadsföring", "säljautomation", "kundkommunikation", "effektivitet", "tillväxtbolag", "lösningar", "partnerskap", "produkter", "automatisering"];
export const BK_AI_KEYWORDS = ["3D-rendering", "futuristisk", "abstrakt", "grönt", "blått", "modern", "dynamisk", "minimalistisk", "teknologi", "mjuk belysning", "harmonisk komposition", "innovativ", "digital konst", "geometriska former"];
export const BK_ANALYSIS: [string, string, string][] = [
  ["Composition & style", "M4 4h16v16H4zM4 15l4-4 4 4 3-3 5 5", "Kameravinklarna är centrerade och fokuserade, vilket framhäver de abstrakta formerna. Det finns en känsla av djup och dimension i bilderna. Kompositionen är balanserad med en harmonisk fördelning av form och färg, vilket skapar en enhetlig stil."],
  ["Environment", "M3 20l6-10 4 6 3-4 5 8z", "Rummet som återspeglas i bilderna är en abstrakt och minimalistisk miljö. Det finns inga specifika möbler eller inredningsdetaljer, vilket skapar en ren och öppnare känsla. Färgpaletten består av kyliga toner av grönt och blått, vilket förstärker den futuristiska känslan."],
  ["Image types & animation", "M3 6h18v12H3zM3 10h18M7 6v4M11 6v4M15 6v4", "Bilderna är alla 3D-renderingar som visar komplexa former och strukturer. Det finns inga animerade bilder eller GIF:ar; alla bilder är statiska och visar detaljerade 3D-modeller. Det finns en konsekvent användning av 3D-renderingar, vilket betonar en modern och futuristisk stil."],
  ["Lighting & color tone", "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4", "Belysningen är mjukt och jämnt fördelad, vilket ger en lugn och harmonisk känsla. Det finns inga hårda skuggor eller starka ljuskällor. Färgpaletten är dominerad av neutrala och kalla toner med inslag av accentfärger i grönt och blått, vilket bidrar till den moderna känslan."],
  ["Subjects & people", "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 6.5M19 14a7 7 0 0 1 3 6", "Det finns inga människor eller specifika subjekt i bilderna; fokus ligger helt på de abstrakta formerna. Eftersom det inte finns några mänskliga figurer finns det inget att säga om demografi, kläder eller ansiktsuttryck."],
  ["Technology elements", "M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4", "De synliga tekniska elementen är de abstrakta 3D-formerna som verkar vara inspirerade av teknologi och digital konst. Det finns inga synliga enheter eller skärmar. Kombinationen av formerna och färgerna ger en känsla av avancerad teknik."],
  ["Theme & atmosphere", "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z", "Den övergripande tematiken är futuristisk och abstrakt, med en känsla av rörelse och dynamik. Atmosfären är modern och teknologisk, vilket ger en känsla av innovation och kreativitet. Det kan upplevas som inspirerande och tankeväckande."],
];
const PI = {
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 6.5M19 14a7 7 0 0 1 3 6",
  tool: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z",
  phone: AGENT_DEFS[0][4], chat: AGENT_DEFS[1][4], seo: AGENT_DEFS[2][4], grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z",
} as Record<string, string>;
export const CAT_NAMES: Record<string, string> = { ai: "AI-agenter", tools: "Verktyg", services: "Tjänster" };
export const PRODUCTS = [
  { id: "phone", name: "Phone AI Receptionist", cat: "ai", icon: PI.phone, price: "från 1 995 kr/mån", status: "Active", posts: 6, url: "/produkter/phone-ai", audience: "Småföretag med många samtal", desc: "Svarar i telefon dygnet runt, bokar möten direkt i kalendern och skickar en sammanfattning efter varje samtal.", benefits: ["Svarar 24/7", "Bokar möten", "Svenska röster"] },
  { id: "chat", name: "Chat AI Assistant", cat: "ai", icon: PI.chat, price: "från 1 495 kr/mån", status: "Active", posts: 4, url: "/produkter/chat-ai", audience: "Företag med mycket webbtrafik", desc: "En chatbot för hemsidan som svarar på frågor, fångar leads och bokar demo — tränad på er egen webbplats.", benefits: ["Fångar leads", "Bokar demo", "Tränas på er sajt"] },
  { id: "lead", name: "Lead Qualifier Agent", cat: "ai", icon: PI.target, price: "2 495 kr/mån", status: "Draft", posts: 0, url: "—", audience: "B2B-säljteam", desc: "Kvalificerar inkommande leads, poängsätter dem och skickar de bästa vidare till säljteamet.", benefits: ["Poängsätter leads", "CRM-koppling", "Automatisk uppföljning"] },
  { id: "planner", name: "Content Planner", cat: "tools", icon: PI.grid, price: "990 kr/mån", status: "Active", posts: 3, url: "/produkter/planner", audience: "Marknadsansvariga", desc: "Planera, skapa och publicera innehåll i alla kanaler med AI — en hel månad på en gång.", benefits: ["Årsplan", "AI-genererade inlägg", "Alla kanaler"] },
  { id: "seo", name: "SEO/AEO Insights", cat: "tools", icon: PI.seo, price: "790 kr/mån", status: "Active", posts: 2, url: "/produkter/seo", audience: "Marknadsansvariga", desc: "Följ rankningar på Google och hur ofta AI-assistenter nämner ert företag.", benefits: ["Google-rankning", "Synlighet i AI-svar", "Konkreta förslag"] },
  { id: "workshop", name: "AI-workshop", cat: "services", icon: PI.people, price: "14 900 kr", status: "Active", posts: 1, url: "/tjanster/workshop", audience: "Ledningsgrupper", desc: "En halvdag där vi tillsammans hittar era bästa AI-möjligheter och gör en plan.", benefits: ["Halvdag", "Konkret handlingsplan", "På plats eller digitalt"] },
  { id: "impl", name: "Implementeringspaket", cat: "services", icon: PI.tool, price: "från 24 900 kr", status: "Active", posts: 0, url: "/tjanster/implementering", audience: "Företag som vill komma igång snabbt", desc: "Vi sätter upp, anpassar och kopplar ihop agenterna med era system.", benefits: ["Uppsättning", "Integrationer", "Utbildning"] },
];
export const LEVEL_NAMES = ["Illustration", "Stylized 3D", "Polished render", "Studio photo", "Casual phone photo"];
