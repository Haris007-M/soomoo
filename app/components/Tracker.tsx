"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { captureCode, captureSource, track } from "../lib/track";

// Counts a page view on every navigation. Renders nothing.
export default function Tracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    captureSource();
    captureCode();
    track("page_view", { path: pathname });
  }, [pathname]);
  return null;
}
