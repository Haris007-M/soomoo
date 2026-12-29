import type { Metadata } from "next";
import Image from "next/image";
import Accordion from "../components/Accordion";
import ContactForm from "../components/ContactForm";
import { SectionHead } from "../components/Sections";
import { getProduct, formatPrice } from "../lib/products";
import { BRAND } from "../lib/brand";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Contact soomoo about orders, sizing, returns and anything else. We reply within one working day.",
  path: "/contact",
  keywords: KEYWORDS.contact,
});

// Placeholder contact details and answers: replace with the real ones.
const INFO = [
  { label: "Email", value: "hello@soomoo.example" },
  { label: "Replies", value: "Within one working day" },
  { label: "Social", value: "@soomoo" },
];
const FAQ = [
  { q: "Shipping", a: `Free over ${formatPrice(BRAND.store.freeShippingOver)}. Orders leave within 2 working days.` },
  { q: "Returns", a: "30 days, free. Unworn, tags on." },
  { q: "Size guide", a: "Our coats run true to size. Between sizes? Size up for layering." },
  { q: "Care", a: "Wool: dry clean. Hoodies: cold wash, inside out." },
];

export default function ContactPage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <h1 className="mb-7 font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em]">Say hello.</h1>
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <ContactForm />
        <div className="relative min-h-[420px] overflow-hidden rounded-[1.75rem] bg-sand">
          <Image src={getProduct("grey-plaid-jacket")!.images[0]} alt="soomoo grey plaid jacket" fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
        </div>
      </div>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="Contact details">
        <div className="grid gap-3 md:grid-cols-3">
          {INFO.map((c) => (
            <div key={c.label} className="rounded-3xl border border-line p-5">
              <b className="block font-medium">{c.label}</b>
              <span className="text-sm text-muted">{c.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 pt-[clamp(48px,6vw,96px)]" aria-label="Questions">
        <SectionHead title="Questions" />
        <Accordion items={FAQ.map((f) => ({ q: f.q, a: f.a }))} openFirst />
      </section>
    </div>
  );
}
