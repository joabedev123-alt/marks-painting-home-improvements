import { CtaSection, ProcessSteps, ProjectCard, ReviewList, ServiceCard } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { ArrowLink, CallButton, EstimateButton, Icon, SectionHead } from "@/components/ui";
import { hero, highlights, pagePhotos } from "@/data/content";
import { visibleProjects } from "@/data/projects";
import { approvedReviews } from "@/data/reviews";
import { publishedServices } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Remodeling & Painting in Stratford, CT | Mark’s",
  "Kitchen, bathroom and basement remodeling, painting and carpentry for homeowners throughout Connecticut. Request a free estimate.",
  "/",
  true,
);

export default function HomePage() {
  const featuredServices = publishedServices.filter((s) => s.featured);
  const featuredProjects = visibleProjects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section className="hero on-dark">
        <Photo photo={pagePhotos.hero} sizes="100vw" priority className="hero-bg" />
        <div className="container hero-inner">
          <p className="eyebrow">
            {site.location.city}, {site.location.regionName}
          </p>
          <h1>
            <span className="hero-line">{hero.titleLead}</span> {hero.titleMiddle} <em>{hero.titleAccent}</em>
          </h1>
          <p className="lead">{hero.text}</p>
          <div className="actions">
            <EstimateButton arrow />
            <CallButton />
          </div>
        </div>
      </section>

      <section className="highlights on-dark" aria-label="Why choose us">
        <ul className="container">
          {highlights.map((h) => {
            const item = h.confirmed ? h.claim : h.fallback;
            return (
              <li key={item.text}>
                <Icon name={item.icon} />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title="Services for the rooms that matter most"
            action={<ArrowLink href="/services">View all services</ArrowLink>}
          />
          <div className="grid grid-services">
            {featuredServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cool">
        <div className="container split">
          <Photo photo={pagePhotos.about} sizes="(min-width: 860px) 50vw, 100vw" icon="person-check" className="split-media wide" />
          <div>
            <p className="eyebrow">About us</p>
            <h2>Led by Mark, from the first visit to the final walkthrough</h2>
            <p className="lead">
              A renovation goes better when you know the plan. Mark and the team focus on three things: careful planning, clear
              communication and a finish that holds up to a close look.
            </p>
            <ul className="checks">
              <li><Icon name="rulers" /> Scope and materials settled before work starts</li>
              <li><Icon name="chat-left-text" /> Straightforward updates while the work is underway</li>
              <li><Icon name="check-circle" /> A walkthrough of the details at the end</li>
            </ul>
            <ArrowLink href="/about">Get to know us</ArrowLink>
          </div>
        </div>
      </section>

      {featuredProjects.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Our work" title="Featured projects" action={<ArrowLink href="/projects">View Our Projects</ArrowLink>} />
            <div className="grid grid-featured">
              {featuredProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-navy on-dark">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Five clear steps" action={<ArrowLink href="/our-process">See our process</ArrowLink>} />
          <ProcessSteps />
        </div>
      </section>

      {approvedReviews.length > 0 && (
        <section className="section section-cool">
          <div className="container">
            <SectionHead
              eyebrow="Reviews"
              title="What homeowners say"
              action={
                site.social.google.url ? (
                  <a className="arrow-link" href={site.social.google.url} target="_blank" rel="noopener noreferrer">
                    See us on Google <Icon name="arrow-right" />
                  </a>
                ) : (
                  <ArrowLink href="/reviews">Read all reviews</ArrowLink>
                )
              }
            />
            <ReviewList reviews={approvedReviews.slice(0, 3)} />
          </div>
        </section>
      )}

      <CtaSection tagline />
    </>
  );
}
