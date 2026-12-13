import type { Metadata } from "next";
import Link from "next/link";
import { Doc, PageHead } from "../components/Doc";
import { KEYWORDS } from "../lib/site";
import { BRAND } from "../lib/brand";
import { formatPrice } from "../lib/money";

const FREE = formatPrice(BRAND.store.freeShippingOver);
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Shipping & returns",
  description: `soomoo shipping times and prices, free shipping over ${FREE}, and free ${BRAND.store.returnDays}-day returns.`,
  path: "/shipping",
  keywords: KEYWORDS.shipping,
});

const BAND = [
  { big: "Free", small: `Shipping on orders over ${FREE}` },
  { big: "30 days", small: "Free returns, unworn with tags" },
  { big: "1–5 days", small: "Delivery, depending on speed" },
];

export default function ShippingPage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <PageHead title="Shipping" em="& returns." sub={`Simple, and free over ${FREE}.`} />

      <div className="mb-[clamp(36px,5vw,64px)] grid gap-3 md:grid-cols-3">
        {BAND.map((b) => (
          <div key={b.big} className="reveal rounded-3xl border border-line bg-white/55 p-[22px]">
            <b className="mb-1.5 block font-serif text-[2rem] font-normal leading-none">{b.big}</b>
            <span className="text-[0.88rem] text-muted">{b.small}</span>
          </div>
        ))}
      </div>

      <Doc
        sections={[
          {
            id: "delivery-options",
            title: "Delivery options",
            body: (
              <>
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        <th>Option</th>
                        <th>Time</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Standard</td>
                        <td>3–5 working days</td>
                        <td>{formatPrice(BRAND.store.shippingFee)} · free over {FREE}</td>
                      </tr>
                      <tr>
                        <td>Express</td>
                        <td>1–2 working days</td>
                        <td>{formatPrice(BRAND.store.expressFee)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>Orders placed before 1pm on a working day leave the same day. We message you the tracking details on WhatsApp.</p>
              </>
            ),
          },
          {
            id: "returns",
            title: "Returns",
            body: (
              <>
                <p>Changed your mind? Send unworn pieces back with the tags on within 30 days of delivery. Returns are free.</p>
                <ul>
                  <li>
                    Start a return by messaging us on WhatsApp or through the <Link href="/contact">contact page</Link> with your order number.
                  </li>
                  <li>We&apos;ll arrange the return pickup with you on WhatsApp.</li>
                  <li>Pack the piece in its original packaging if you can.</li>
                </ul>
              </>
            ),
          },
          { id: "refunds", title: "Refunds", body: <p>We refund to your original payment method within 5–7 working days of your return reaching us.</p> },
          { id: "exchanges", title: "Exchanges", body: <p>Need another size? Return the piece and place a new order — it&apos;s the fastest way to get the size you want.</p> },
        ]}
      />
    </div>
  );
}
