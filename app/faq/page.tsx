import type { Metadata } from "next";
import Link from "next/link";
import Accordion from "../components/Accordion";
import { Doc, PageHead } from "../components/Doc";
import JsonLd from "../components/JsonLd";
import { FAQ } from "../lib/help";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "FAQ",
  description: "Answers about soomoo orders, shipping, returns, sizing and care.",
  path: "/faq",
  keywords: KEYWORDS.faq,
});

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.flatMap((g) => g.items).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <JsonLd data={jsonLd} />
      <PageHead
        title="Questions"
        em="& answers."
        sub={
          <>
            Can&apos;t find it?{" "}
            <Link href="/contact" className="underline underline-offset-[3px]">
              Contact us
            </Link>
            .
          </>
        }
      />
      <Doc sections={FAQ.map((g) => ({ id: slug(g.group), title: g.group, body: <Accordion items={g.items} openFirst /> }))} />
    </div>
  );
}
