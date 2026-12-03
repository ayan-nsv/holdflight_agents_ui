import type { Metadata } from "next";
import { Planner } from "@/components/planner/Planner";

export const metadata: Metadata = { title: "Planner – Holdflight AI Agents" };

export default function PlannerPage() {
  return <Planner />;
}
