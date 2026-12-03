import type { Metadata } from "next";
import { ChatAI } from "@/components/chat/ChatAI";

export const metadata: Metadata = { title: "Chat AI – Holdflight AI Agents" };

export default function ChatAIPage() {
  return <ChatAI />;
}
