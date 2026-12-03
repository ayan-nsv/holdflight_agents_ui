import type { Metadata } from "next";
import { CompanyScraper } from "@/components/scraper/CompanyScraper";

export const metadata: Metadata = { title: "Company Scraper – Holdflight AI Agents" };

export default function CompanyScraperPage() {
  return <CompanyScraper />;
}
