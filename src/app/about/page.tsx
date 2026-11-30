import { CtaSection, PageHero } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { ArrowLink, DevNote, Icon, SectionHead } from "@/components/ui";
import { pagePhotos, principles } from "@/data/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Mark and Our Approach",
  "Meet Mark and learn how we plan, communicate and finish remodeling and painting work in Stratford, Connecticut.",
  "/about",
);

export default function AboutPage() {
  const credentials = site.credentials.filter((c) => c.confirmed);

  return (
    <>
      <PageHero
        title="About Our Company"
        eyebrow={site.tagline}
        intro="A Stratford-based company for homeowners who want their remodeling, painting and home improvement work planned and finished with care."
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="section">
        <div className="container split">
          <Photo photo={pagePhotos.mark} sizes="(min-width: 860px) 50vw, 100vw" icon="person-check" className="split-media wide" />
          <div className="prose">
            <h2>Meet Mark</h2>
            <p>
              Mark is the person responsible for the work at Mark’s Painting and Home Improvements. The company is built around a
              simple idea: your home deserves a plan before it gets a renovation.
            </p>
            <p>
              That means listening to what you want to change, being clear about what it involves and staying in touch while it
              happens. The goal is work that improves how your home looks, functions and holds its value, with a process that feels
              manageable from start to finish.
            </p>
            <p className="signature">{site.tagline}</p>
            <ArrowLink href="/our-process">See how a project runs</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section section-cool">
        <div className="container">
          <SectionHead eyebrow="Principles" title="How we work" />
          <ul className="grid grid-4">
            {principles.map((p) => (
              <li key={p.title} className="feature">
                <Icon name={p.icon} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {credentials.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Background" title="Experience and credentials" />
            <ul className="grid grid-2">
              {credentials.map((c) => (
                <li key={c.title} className="feature">
                  <Icon name="shield-check" />
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="container">
        <DevNote>
          Experience, certification, license and insurance stay hidden until set to <code>confirmed: true</code> in
          src/data/site.ts. Keep “years of professional experience” separate from the age of the company.
        </DevNote>
      </div>

      <CtaSection />
    </>
  );
}
