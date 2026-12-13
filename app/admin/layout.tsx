import type { Metadata } from "next";

// The admin is private: keep it out of search results.
export const metadata: Metadata = { title: { default: "Admin", template: "%s · soomoo admin" }, robots: { index: false, follow: false } };

// The admin is not a public page: it may block on the server while it checks your login and loads data.
export const instant = false;

export default function AdminRoot({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-svh bg-[#f6f4f0] text-ink">{children}</div>;
}
