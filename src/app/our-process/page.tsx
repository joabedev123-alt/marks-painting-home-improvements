import { CtaSection, PageHero } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { Icon } from "@/components/ui";
import { pagePhotos, processSteps } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Our Remodeling Process",
  "Five steps from consultation to final walkthrough: what to expect when you plan a project with Mark’s.",
  "/our-process",
);

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title="Our Remodeling Process"
        intro="A simple, clear process from start to finish, so you know what happens next."
        crumbs={[{ name: "Our Process", href: "/our-process" }]}
      />
      <section className="section">
        <div className="container split split-top">
          <ol className="timeline">
            {processSteps.map((step, i) => (
              <li key={step.title}>
                <span className="timeline-num">{i + 1}</span>
                <div>
                  <h2>
                    <Icon name={step.icon} /> {step.title}
                  </h2>
                  <p>{step.short}</p>
                  <p>
                    <strong>What you can expect:</strong> {step.expect}
                  </p>
                  <Photo photo={step.photo} sizes="(min-width: 860px) 360px, 80vw" className="timeline-photo" />
                </div>
              </li>
            ))}
          </ol>
          <Photo photo={pagePhotos.process} sizes="(min-width: 860px) 40vw, 100vw" icon="clipboard-check" className="split-media sticky" />
        </div>
      </section>
      <CtaSection title="Start with a consultation" text="Step one is a conversation about your goals." />
    </>
  );
}
