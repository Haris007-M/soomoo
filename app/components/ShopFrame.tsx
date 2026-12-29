"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import Motion from "./Motion";

// The storefront chrome (announcement, navbar, footer, WhatsApp button). The admin area has its own
// layout, so on /admin/* this renders just the page. The pieces are server components passed in as props.
export default function ShopFrame({
  barHeight,
  bar,
  popup,
  navbar,
  footer,
  chat,
  tracker,
  children,
}: {
  barHeight: number;
  bar: ReactNode;
  popup: ReactNode;
  navbar: ReactNode;
  footer: ReactNode;
  chat: ReactNode;
  tracker: ReactNode;
  children: ReactNode;
}) {
  // Only the first part of the URL is read ("admin" or a shop page), which does not depend on dynamic ids.
  const first = useSelectedLayoutSegment();
  if (first === "admin") return <>{children}</>;
  return (
    <div className="flex flex-1 flex-col" style={{ "--bar-h": `${barHeight}px`, paddingTop: barHeight } as CSSProperties}>
      {bar}
      {navbar}
      <main className="flex-1">{children}</main>
      {footer}
      {chat}
      {popup}
      {tracker}
      <Motion />
    </div>
  );
}
