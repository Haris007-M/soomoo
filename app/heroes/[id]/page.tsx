import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { HEROES } from "../../components/heroes/Heroes";

// One hero on its own, for previews and screenshots: /heroes/1 … /heroes/5
export function generateStaticParams() {
  return HEROES.map((h) => ({ id: String(h.id) }));
}

export const metadata: Metadata = { title: "Hero preview" };

export default function HeroPreview({ params }: PageProps<"/heroes/[id]">) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <OneHero params={params} />
    </Suspense>
  );
}

async function OneHero({ params }: { params: PageProps<"/heroes/[id]">["params"] }) {
  const { id } = await params;
  const hero = HEROES.find((h) => String(h.id) === id);
  if (!hero) notFound();
  const { Component } = hero;
  return (
    <>
      {/* Hide the Next.js dev badge so previews look like the real site */}
      <style>{"nextjs-portal{display:none!important}"}</style>
      <Component preload />
    </>
  );
}
