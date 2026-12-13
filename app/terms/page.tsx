import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Note, PageHead } from "../components/Doc";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms & conditions",
  description: "The terms that apply when you use the soomoo website and buy from us.",
  path: "/terms",
  keywords: KEYWORDS.terms,
});

export default function TermsPage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <PageHead title="Terms" em="& conditions." sub="Last updated 3 December 2026" />
      <Note>Template text for the soomoo launch. Have it checked by a legal professional and fill in your company details before going live.</Note>
      <Doc
        sections={[
          { id: "about-these-terms", title: "About these terms", body: <p>These terms apply when you use the soomoo website and buy from us. By placing an order you agree to them.</p> },
          {
            id: "orders",
            title: "Orders",
            body: <p>Your order is an offer to buy. We accept it when we send your dispatch confirmation. We may decline an order, for example if a piece is out of stock or a price is shown in error; if so, we&apos;ll refund you in full.</p>,
          },
          {
            id: "prices-payment",
            title: "Prices & payment",
            body: <p>Prices are shown in Pakistani rupees (PKR) and include any taxes stated on the order. Shipping costs are shown in your bag before you order. We confirm your order and the payment method with you on WhatsApp.</p>,
          },
          {
            id: "delivery",
            title: "Delivery",
            body: (
              <p>
                Delivery times are estimates. Risk in the goods passes to you on delivery. See <Link href="/shipping">Shipping &amp; returns</Link> for details.
              </p>
            ),
          },
          {
            id: "returns-refunds",
            title: "Returns & refunds",
            body: <p>You can return unworn pieces with tags within 30 days of delivery for a refund. This doesn&apos;t affect your legal rights for faulty goods.</p>,
          },
          { id: "product-information", title: "Product information", body: <p>We show our pieces as accurately as we can, but colours may look slightly different on your screen.</p> },
          {
            id: "intellectual-property",
            title: "Intellectual property",
            body: <p>All content on this site, including photos, text and the soomoo name and logo, belongs to soomoo or its licensors and may not be reused without permission.</p>,
          },
          {
            id: "liability",
            title: "Liability",
            body: <p>Nothing in these terms limits liability that can&apos;t be limited by law. Otherwise, our liability for any order is limited to the price you paid.</p>,
          },
          {
            id: "changes-contact",
            title: "Changes & contact",
            body: (
              <p>
                We may update these terms; the version on the site when you order applies. Questions? Use the <Link href="/contact">contact page</Link>.
              </p>
            ),
          },
        ]}
      />
    </div>
  );
}
