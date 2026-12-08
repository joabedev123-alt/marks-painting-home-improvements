import { CtaSection, PageHero } from "@/components/blocks";
import { publishedFaqs } from "@/data/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Frequently Asked Questions",
  "Helpful answers for your remodeling project with Mark’s Painting and Home Improvements in Connecticut.",
  "/faq",
);

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        intro="Helpful Answers for Your Remodeling Project."
        crumbs={[{ name: "FAQ", href: "/faq" }]}
      />
      <section className="section section-cool">
        <div className="container narrow">
          <h2 className="sr-only">Questions and answers</h2>
          <ul className="qa-list">
            {publishedFaqs.map((f) => (
                <li key={f.q} className="qa-item">
                  <div className="qa-q">
                    <span className="qa-label">Q:</span>
                    <h3>{f.q}</h3>
                  </div>
                  <div className="qa-a">
                    <p>
                      <span className="qa-label a">A:</span> {f.a}
                    </p>
                    {f.phases && (
                      <ol className="qa-phases" aria-label="Payment schedule">
                        {f.phases.map((ph, i) => (
                          <li key={ph.pct + ph.label} className={`phase phase-${i + 1}`}>
                            <strong>{ph.pct}</strong>
                            <span>{ph.label}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                    {f.note && <p className="qa-note">{f.note}</p>}
                  </div>
                </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection title="Still have a question?" text="Call, text, or email us with the service you need." />
    </>
  );
}
