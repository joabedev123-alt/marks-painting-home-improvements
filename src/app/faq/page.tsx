import { CtaSection, FaqAccordion, PageHero } from "@/components/blocks";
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
      <section className="section">
        <div className="container narrow">
          <h2 className="sr-only">Questions and answers</h2>
          <FaqAccordion items={publishedFaqs} name="faq" />
        </div>
      </section>
      <CtaSection title="Still have a question?" text="Call, text, or email us with the service you need." />
    </>
  );
}
