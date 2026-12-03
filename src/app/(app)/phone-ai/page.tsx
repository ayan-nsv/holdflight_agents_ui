import type { Metadata } from "next";
import { PhoneAI } from "@/components/phone/PhoneAI";

export const metadata: Metadata = { title: "Phone AI – Holdflight AI Agents" };

export default function PhoneAIPage() {
  return <PhoneAI />;
}
