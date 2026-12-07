import { CtaSection, PageHero } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { Icon, SectionHead } from "@/components/ui";
import { aboutValues, pagePhotos, principles } from "@/data/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Our Company",
  "Over 10 years of experience in general contracting, remodeling and residential improvements in Connecticut.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our Company"
        eyebrow={site.tagline}
        intro="The right team for your remodeling and home improvement project."
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="section">
        <div className="container split">
          <Photo photo={pagePhotos.mark} sizes="(min-width: 860px) 50vw, 100vw" icon="person-check" className="split-media wide" />
          <div className="prose">
            {site.about.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            <p className="signature">Mark</p>
            <p className="lead">{site.about.signatureTitle}</p>
          </div>
        </div>
      </section>

      <section className="section section-navy on-dark">
        <div className="container">
          <ul className="highlights-inline">
            {aboutValues.map((v) => (
              <li key={v.title}>
                <Icon name={v.icon} />
                <span>{v.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-cool">
        <div className="container">
          <SectionHead
            eyebrow="Why Choose Us?"
            title="The right team for your remodeling and home improvement project."
          />
          <ul className="grid grid-2">
            {principles.map((p) => (
              <li key={p.title} className="feature feature-row">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="banner-line">{site.slogans.integrity}</p>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
