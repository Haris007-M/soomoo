import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Note, PageHead } from "../components/Doc";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "How soomoo collects, uses and protects your personal information.",
  path: "/privacy",
  keywords: KEYWORDS.privacy,
});

export default function PrivacyPage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <PageHead title="Privacy" em="policy." sub="Last updated 3 December 2026" />
      <Note>Template text for the soomoo launch. Have it checked by a legal professional and fill in your company details before going live.</Note>
      <Doc
        sections={[
          {
            id: "who-we-are",
            title: "Who we are",
            body: <p>soomoo (&quot;we&quot;, &quot;us&quot;) sells coats, jackets and hoodies online. This policy explains what personal information we collect when you use our website and shop with us, and how we use it.</p>,
          },
          {
            id: "what-we-collect",
            title: "What we collect",
            body: (
              <ul>
                <li>Contact details you give us: name, email, phone and delivery address.</li>
                <li>Order details: what you buy, sizes, and order history.</li>
                <li>Payment information, which is handled by our payment provider. We don&apos;t store full card numbers.</li>
                <li>Technical data: device, browser and how you use the site, collected through cookies.</li>
              </ul>
            ),
          },
          {
            id: "how-we-use-it",
            title: "How we use it",
            body: (
              <ul>
                <li>To process and deliver your orders.</li>
                <li>To answer your questions and handle returns.</li>
                <li>To send newsletters, only if you sign up. You can unsubscribe at any time.</li>
                <li>To keep the website secure and improve it.</li>
              </ul>
            ),
          },
          {
            id: "cookies",
            title: "Cookies",
            body: <p>We use essential cookies to run the site and your bag. With your consent, we also use analytics cookies to understand how the site is used. You can change your choice at any time.</p>,
          },
          {
            id: "sharing",
            title: "Sharing",
            body: <p>We share data only with the services we need to run the shop: payment, delivery, email and hosting providers. We never sell your personal information.</p>,
          },
          {
            id: "how-long-we-keep-it",
            title: "How long we keep it",
            body: <p>We keep order records for as long as the law requires for tax and accounting, and other data only as long as we need it.</p>,
          },
          {
            id: "your-rights",
            title: "Your rights",
            body: <p>Depending on where you live, you can ask to access, correct, delete or export your data, or object to how we use it. Contact us to make a request.</p>,
          },
          {
            id: "contact",
            title: "Contact",
            body: (
              <p>
                Questions about privacy? Write to us through the <Link href="/contact">contact page</Link>.
              </p>
            ),
          },
        ]}
      />
    </div>
  );
}
