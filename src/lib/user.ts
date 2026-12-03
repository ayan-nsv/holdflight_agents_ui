"use client";

import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { authObserver } from "@/components/auth/firebase_auth/firebase_auth";

/** The signed-in Firebase user. `undefined` while the session is still being restored. */
export function useAuthUser(): User | null | undefined {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => authObserver(setUser), []);
  return user;
}

export function displayName(user: User | null | undefined) {
  if (!user) return "";
  return user.displayName || user.email?.split("@")[0] || "User";
}

export function initials(user: User | null | undefined) {
  const src = (user?.displayName || user?.email || "").trim();
  if (!src) return "?";
  const parts = src.split(/[\s@._-]+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}
