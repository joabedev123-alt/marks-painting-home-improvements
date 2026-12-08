import { CtaSection, PageHero } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { Icon } from "@/components/ui";
import { processSteps } from "@/data/content";
import { site } from "@/data/site";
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
        intro="A Simple, Clear Process From Start to Finish."
        crumbs={[{ name: "Our Process", href: "/our-process" }]}
      />
      <section className="section">
        <div className="container">
          <ol className="process-cards">
            {processSteps.map((step, i) => (
              <li key={step.title} className="process-card">
                <div className="process-card-copy">
                  <span className="process-icon" aria-hidden="true">
                    <Icon name={step.icon} />
                  </span>
                  <div>
                    <p className="process-step-label">Step {i + 1}</p>
                    <h2>{step.title}</h2>
                    <p>{step.short}</p>
                  </div>
                </div>
                <Photo photo={step.photo} sizes="(min-width: 860px) 280px, 40vw" className="process-card-photo" />
              </li>
            ))}
          </ol>
          <p className="banner-line">
            <Icon name="house-door" /> {site.slogans.managed}
          </p>
        </div>
      </section>
      <CtaSection title="Start with a consultation" text="Your Project, Managed the Right Way." />
    </>
  );
}
