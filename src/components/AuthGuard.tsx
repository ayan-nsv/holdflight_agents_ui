"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthUser } from "@/lib/user";

/** Renders children only for a signed-in user; otherwise redirects to /login. */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useAuthUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (user === null) {
      const next = pathname && pathname !== "/" ? `?next=${encodeURIComponent(pathname)}` : "";
      router.replace(`/login${next}`);
    }
  }, [user, router, pathname]);

  // undefined = restoring session, null = redirecting. Render nothing either way.
  if (!user) return null;
  return <>{children}</>;
}
