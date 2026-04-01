"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackPublicEvent } from "@/actions/analytics";
import { getOrCreateVisitorToken } from "@/components/analytics/visitor-token";

/**
 * Records `page_visit` on initial load and client navigations (public site only).
 */
export function PageViewTracker() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    if (last.current === pathname) return;
    last.current = pathname;
    void trackPublicEvent("page_visit", {
      visitorToken: getOrCreateVisitorToken(),
      pagePath: pathname,
    });
  }, [pathname]);

  return null;
}
