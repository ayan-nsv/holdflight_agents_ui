import type { Metadata } from "next";
import { Ads } from "@/components/ads/Ads";

export const metadata: Metadata = { title: "Ads – Holdflight AI Agents" };

export default function AdsPage() {
  return <Ads />;
}
