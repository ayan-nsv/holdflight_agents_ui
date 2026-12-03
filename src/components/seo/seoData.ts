export type SecId = "overview" | "pages" | "keywords" | "opp" | "comp" | "studio" | "aeo" | "tech" | "reports";

export const SECS: [SecId, string, string, string][] = [
  ["overview", "Overview", "Good morning, Robin", "Your SEO command center. Here’s what’s happening with holdflight.se."],
  ["pages", "Website & Pages", "Website & pages", "Explore your website’s content, performance and optimization opportunities."],
  ["keywords", "Keywords & Rankings", "Keyword intelligence", "Find out what ranks, which pages get visibility, and where opportunities exist."],
  ["opp", "Opportunities", "Your SEO opportunities", "High-impact improvements, prioritized for you."],
  ["comp", "Competitors", "Competitor intelligence", "Compare your content with top-ranking results and discover missing topics."],
  ["studio", "AI Content Studio", "AI Content Studio", "Improve existing content with practical, reviewable suggestions."],
  ["aeo", "AI Search / AEO", "AI search visibility", "Get your content ready for answer engines and AI-driven discovery."],
  ["tech", "Technical SEO", "Technical SEO audit", "Find and fix technical issues that may affect search engines and visitors."],
  ["reports", "Reports", "Reports & integrations", "Understand trends, share results and connect the sources you need."],
];

export const KPIS = [
  ["Organic clicks", "4,965", "+18.4% vs prior period"],
  ["Impressions", "68.1K", "+12.6% vs prior period"],
  ["Avg. position", "9.3", "Improved 1.8 positions"],
  ["Average CTR", "7.3%", "+0.4 percentage points"],
];

export const CUR = [1000, 1120, 1040, 1230, 1170, 1300, 1250, 1450, 1390, 1580, 1520, 1700, 1650, 1900];
export const PREV = [880, 910, 930, 960, 990, 980, 1040, 1030, 1110, 1090, 1150, 1170, 1200, 1270];
export const X_LABELS: [string, number][] = [["Aug 1", 0], ["Aug 15", 2.6], ["Sep 1", 5.2], ["Sep 15", 7.8], ["Oct 1", 10.4], ["Oct 15", 13]];

export const PRIO = { High: ["#FDE7E5", "#B42318"], Medium: ["#FFF4DB", "#8A4B00"] } as const;
export type Prio = keyof typeof PRIO;

export const OPPS: [string, number, string, string, Prio, string][] = [
  ["o1", 92, "Improve your Phone AI landing page", "Several high-impression commercial queries rank between positions 8 and 16. Review search intent, headings and missing customer questions.", "High", "/produkter/phone-ai"],
  ["o2", 86, "Expand the Chat AI product page", "The page has visibility for chatbot searches but could explain use cases, integrations and pricing more clearly.", "High", "/produkter/chat-ai"],
  ["o3", 81, "Improve the snippet for your AI agent guide", "Review the title and description against the search intent. Strong impressions may warrant a closer look at CTR.", "High", "/blogg/ai-agenter-guide"],
  ["o4", 72, "Add relevant internal links", "Link from informational guides to the most relevant products using natural contextual anchors.", "Medium", "/blogg/ai-checklista"],
  ["o5", 68, "Answer more beginner questions", "Add practical examples and concise explanations to the AI checklist where genuinely useful.", "Medium", "/blogg/ai-checklista"],
  ["o6", 63, "Review local search intent", "Check whether your product pages address Stockholm-specific searches.", "Medium", "/produkter/phone-ai"],
];

const ST = { Optimize: ["#FFF4DB", "#8A4B00"], Healthy: ["#DDFBE5", "#0F6B32"] } as const;
export const STATUS = ST;
export const PAGES: [string, string, string, string, string, keyof typeof ST][] = [
  ["Phone AI Receptionist", "/produkter/phone-ai", "1,830", "25,400", "8.4", "Optimize"],
  ["AI-agenter för företag – guide", "/blogg/ai-agenter-guide", "1,260", "18,300", "6.7", "Optimize"],
  ["Kom igång med AI – checklista", "/blogg/ai-checklista", "970", "12,700", "4.2", "Healthy"],
  ["Chat AI för hemsidan", "/produkter/chat-ai", "540", "9,300", "12.6", "Optimize"],
  ["Om Holdflight", "/om-oss", "210", "1,800", "3.1", "Healthy"],
  ["Kontakta oss", "/kontakt", "155", "1,200", "2.9", "Healthy"],
];

export const posStyle = (p: number) => (p <= 5 ? ["#DDFBE5", "#0F6B32"] : p <= 20 ? ["#FFF4DB", "#8A4B00"] : ["#FDE7E5", "#B42318"]);
export const KEYWORDS: [string, string, number, string, string, string, string][] = [
  ["ai telefonist", "Commercial", 8.4, "520", "9,800", "5.3%", "/produkter/phone-ai"],
  ["ai-agent för företag", "Informational", 6.7, "430", "8,100", "5.3%", "/blogg/ai-agenter-guide"],
  ["ai receptionist småföretag", "Commercial", 11.3, "280", "7,200", "3.9%", "/produkter/phone-ai"],
  ["kom igång med ai", "Informational", 4.2, "410", "6,900", "5.9%", "/blogg/ai-checklista"],
  ["chatbot för hemsida", "Commercial", 12.6, "145", "5,100", "2.8%", "/produkter/chat-ai"],
  ["vad är en ai-agent", "Informational", 3.2, "360", "4,800", "7.5%", "/blogg/ai-agenter-guide"],
  ["ai-byrå stockholm", "Local", 19.4, "53", "3,800", "1.4%", "/produkter/phone-ai"],
  ["effektivisera med ai", "Informational", 24.1, "39", "3,600", "1.1%", "/blogg/ai-checklista"],
  ["ai kundtjänst", "Commercial", 15.7, "79", "2,900", "2.7%", "/produkter/phone-ai"],
];

export const COMPARE = [
  ["Topic coverage", "Which important questions and subtopics are missing from your page?", "M4 6h16M4 12h10M4 18h7"],
  ["Search intent alignment", "Does your content solve the same problem as the top results?", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
  ["Page structure & clarity", "How do leading pages organize their answers, headings and evidence?", "M4 4h16v16H4zM4 9h16M9 9v11"],
  ["Internal links & authority", "Where could relevant links help visitors explore your website?", "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"],
];

export const READINESS: [string, number][] = [
  ["Clear, direct answers", 78],
  ["Structured page headings", 86],
  ["Credibility and source information", 54],
  ["Topic coverage", 70],
  ["Internal content connections", 61],
];

export const TECH_KPIS = [
  ["Pages checked", "6", "holdflight.se", "#5A6B69", false],
  ["Issues found", "4", "2 medium, 2 low", "#5A6B69", false],
  ["Critical issues", "0", "No critical issues", "#127A3A", false],
  ["Health score", "82/100", "Internal diagnostic", "#6DFF8E", true],
] as const;

const LV = { Medium: ["#FFF4DB", "#8A4B00"], Low: ["#DDFBE5", "#0F6B32"] } as const;
export const LEVELS = LV;
export const ISSUES: [string, string, keyof typeof LV, string, boolean][] = [
  ["Missing meta description", "Add a concise summary of the page. Search engines may otherwise write their own snippet.", "Medium", "/produkter/chat-ai", true],
  ["H1 heading needs review", "Make the main heading clearer and more descriptive of the product.", "Medium", "/produkter/phone-ai", true],
  ["Images missing descriptive alt text", "Describe meaningful images accurately for accessibility and context.", "Low", "/blogg/ai-agenter-guide", true],
  ["Internal linking opportunity", "Link relevant introductory content to the matching product pages.", "Low", "/blogg/ai-checklista", false],
];

export const SOURCES: [string, string, string, boolean][] = [
  ["Google Search Console", "Verified clicks, impressions and query → page mapping", "M7 17L17 7M8 7h9v9", true],
  ["Google Analytics 4", "Organic visits and conversions", "M3 21h18M6 17v-6M10 17V7M14 17v-4M18 17V4", false],
  ["SERP data provider", "Top 10/20 results and ranking observations", "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4", false],
  ["PageSpeed Insights", "Performance and Core Web Vitals", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 12l4-3", false],
  ["AI visibility provider", "Brand mentions and website citations in AI answers", "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", false],
];
