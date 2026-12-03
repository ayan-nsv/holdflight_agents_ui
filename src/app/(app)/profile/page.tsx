import type { Metadata } from "next";
import { Profile } from "@/components/profile/Profile";

export const metadata: Metadata = { title: "Profile – Holdflight AI Agents" };

export default function ProfilePage() {
  return <Profile />;
}
