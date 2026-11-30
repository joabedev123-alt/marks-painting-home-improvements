import { CtaSection, FaqAccordion, PageHero } from "@/components/blocks";
import { DevNote } from "@/components/ui";
import { publishedFaqs } from "@/data/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Frequently Asked Questions",
  "How to request a consultation, what an estimate details, choosing materials and how the final walkthrough works.",
  "/faq",
);

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        intro="Helpful answers for planning your remodeling project."
        crumbs={[{ name: "FAQ", href: "/faq" }]}
      />
      <section className="section">
        <div className="container narrow">
          <h2 className="sr-only">Questions and answers</h2>
          <FaqAccordion items={publishedFaqs} name="faq" />
          <DevNote>Timeline, payment, warranty and licensing answers are pending in src/data/faq.ts.</DevNote>
        </div>
      </section>
      <CtaSection title="Still have a question?" text="Call us or send the details with your estimate request." />
    </>
  );
}
