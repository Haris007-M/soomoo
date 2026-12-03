import type { Metadata } from "next";
import { Doc, Note, PageHead } from "../components/Doc";
import { SIZE_TABLES } from "../lib/help";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Size guide",
  description: "soomoo size guide: chest, waist and length measurements for coats, jackets and hoodies.",
  path: "/size-guide",
  keywords: KEYWORDS.size,
});

export default function SizeGuidePage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <PageHead title="Size" em="guide." sub="Our pieces run true to size." />
      <Doc
        sections={[
          {
            id: "how-to-measure",
            title: "How to measure",
            body: (
              <>
                <p>
                  <b>Chest:</b> around the fullest part, under the arms. <b>Waist:</b> around your natural waistline. <b>Length:</b> the garment, from the top of the shoulder to the hem.
                </p>
                <p>Between sizes? Size up if you&apos;ll layer a knit or hoodie underneath.</p>
              </>
            ),
          },
          ...SIZE_TABLES.map((t) => ({
            id: t.id,
            title: t.title,
            body: (
              <>
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        <th>Size</th>
                        <th>Chest (cm)</th>
                        <th>Waist (cm)</th>
                        <th>Length (cm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((c, i) => (
                            <td key={i}>{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {t.note && <p>{t.note}</p>}
              </>
            ),
          })),
        ]}
      />
      <div className="mt-7">
        <Note>Sample measurements. Replace them with the measurements from the soomoo pattern sheets before launch.</Note>
      </div>
    </div>
  );
}
