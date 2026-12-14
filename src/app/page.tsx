import Image from "next/image";
import { CtaSection, ProcessSteps, ProjectCard, ReviewList, ServiceCard } from "@/components/blocks";
import { GoogleReviewsBadge } from "@/components/GoogleReviews";
import { Photo } from "@/components/Photo";
import { ArrowLink, CallButton, EstimateButton, Icon, SectionHead, TextButton } from "@/components/ui";
import { hero, highlights, pagePhotos } from "@/data/content";
import { visibleProjects } from "@/data/projects";
import { approvedReviews } from "@/data/reviews";
import { publishedServices } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Remodeling & Painting in Stratford, CT | Mark’s",
  "Kitchen, bathroom and basement remodeling, painting, carpentry and complete home renovations throughout Connecticut.",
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
            {site.locationLabel}
          </p>
          <h1>
            <span className="hero-line">{hero.titleLead}</span> {hero.titleMiddle} <em>{hero.titleAccent}</em>
          </h1>
          <p className="lead">{hero.text}</p>
          <div className="actions">
            <EstimateButton arrow />
            <CallButton />
            <TextButton />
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
            eyebrow="Our Remodeling & Home Improvement Services"
            title="Complete solutions for your home, inside and out."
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
            <p className="eyebrow">About Our Company</p>
            <h2>Over 10 years of experience in remodeling and home improvements</h2>
            <p className="lead">{site.about.paragraphs[0]}</p>
            <p>{site.about.paragraphs[1]}</p>
            <div className="about-home-proof">
              <ul className="checks">
                {site.whyChooseUs.slice(0, 3).map((item) => (
                  <li key={item.title}>
                    <Icon name={item.icon} /> {item.title}
                  </li>
                ))}
              </ul>
              <div className="about-sign about-sign-home">
                <div>
                  <span className="about-script">Mark</span>
                  <p>
                    <strong>Mark</strong>
                    <br />
                    General Contractor
                    <br />
                    Certified Project Manager
                    <br />
                    (UMass Lowell University)
                  </p>
                </div>
                <div className="about-umass">
                  <Image
                    src="/images/umass-lowell.png"
                    alt="UMass Lowell"
                    width={122}
                    height={147}
                    className="about-umass-mark"
                  />
                  <div>
                    <span className="about-umass-logo">UMASS</span>
                    <span className="about-umass-sub">LOWELL</span>
                    <p>
                      Certified
                      <br />
                      Project Manager
                    </p>
                  </div>
                </div>
              </div>
            </div>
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
          <SectionHead
            eyebrow="Our Remodeling Process"
            title="A Simple, Clear Process From Start to Finish."
            action={<ArrowLink href="/our-process">See our process</ArrowLink>}
          />
          <ProcessSteps />
          <p className="banner-line on-dark-banner">{site.slogans.managed}</p>
        </div>
      </section>

      {approvedReviews.length > 0 && (
        <section className="section section-cool">
          <div className="container">
            <SectionHead
              eyebrow="Customer Testimonials"
              title="What Our Clients Say About Working With Us"
              action={<ArrowLink href="/reviews">Read all reviews</ArrowLink>}
            />
            <GoogleReviewsBadge href={site.social.google.url} />
            <ReviewList reviews={approvedReviews.slice(0, 3)} />
            <p className="banner-line">{site.slogans.results}</p>
          </div>
        </section>
      )}

      <CtaSection tagline />
    </>
  );
}
