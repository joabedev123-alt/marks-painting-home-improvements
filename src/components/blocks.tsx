import Link from "next/link";
import { processSteps } from "@/data/content";
import type { Project } from "@/data/projects";
import type { Review } from "@/data/reviews";
import type { Service } from "@/data/services";
import { site } from "@/data/site";
import type { Photo as PhotoData } from "@/data/types";
import { JsonLd } from "@/lib/seo";
import { GoogleStars } from "./GoogleReviews";
import { Photo } from "./Photo";
import { CallButton, EstimateButton, Icon, TextButton } from "./ui";

export function PageHero({
  title,
  intro,
  eyebrow,
  crumbs,
  photo,
  icon,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  /** Trail after Home. The last entry is the current page. */
  crumbs: { name: string; href: string }[];
  photo?: PhotoData;
  icon?: string;
  children?: React.ReactNode;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className={`page-hero on-dark${photo ? " has-photo" : ""}`}>
      {photo && <Photo photo={photo} sizes="100vw" priority icon={icon} className="page-hero-bg" />}
      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumbs">
            {trail.map((c, i) => (
              <li key={c.href}>
                {i === trail.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.href}>{c.name}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow">{eyebrow ?? site.locationLabel}</p>
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </section>
  );
}

export function ServiceCard({ service, headingLevel: H = "h3" }: { service: Service; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="card">
      <Photo photo={service.photo} sizes="(min-width: 960px) 33vw, (min-width: 640px) 50vw, 100vw" icon={service.icon} />
      <div className="card-body">
        <H className="card-title">
          <Icon name={service.icon} />
          {/* The stretched link makes the whole card clickable. */}
          <Link href={`/services/${service.slug}`} className="stretched">
            {service.name}
          </Link>
        </H>
        <p>{service.summary}</p>
        <span className="arrow-link" aria-hidden="true">
          Explore service <Icon name="arrow-right" />
        </span>
      </div>
    </article>
  );
}

export function ProjectCard({ project, headingLevel: H = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="project-card">
      <Photo photo={project.cover} sizes="(min-width: 760px) 50vw, 100vw" icon="image" />
      <div className="project-card-body">
        <p className="eyebrow">
          {project.categoryLabel}
          {project.location ? ` · ${project.location}` : ""}
        </p>
        <H>
          <Link href={`/projects/${project.slug}`} className="stretched">
            {project.title}
          </Link>
        </H>
      </div>
    </article>
  );
}

export function ProcessSteps() {
  return (
    <ol className="steps">
      {processSteps.map((step, i) => (
        <li key={step.title}>
          <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
          <Icon name={step.icon} />
          <h3>{step.title}</h3>
          <p>{step.short}</p>
        </li>
      ))}
    </ol>
  );
}

export function ReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="grid grid-3">
      {reviews.map((r) => (
        <li key={`${r.name}-${r.quote.slice(0, 20)}`} className="review">
          <GoogleStars label={`5 stars from ${r.name}`} />
          <blockquote>
            <p>{r.quote}</p>
          </blockquote>
          <p className="review-name">
            {r.name}
            {r.location && <span>{r.location}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function FaqAccordion({ items, name }: { items: { q: string; a: string }[]; name: string }) {
  return (
    <div className="faq">
      {items.map((item) => (
        // Native disclosure: keyboard and screen reader support without JavaScript.
        <details key={item.q} name={name}>
          <summary>
            <span>{item.q}</span>
            <Icon name="chevron-down" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaSection({
  title = "Ready to Start Your Remodeling Project?",
  text = "Contact us today for a free consultation and detailed estimate.",
  service,
  tagline,
}: {
  title?: string;
  text?: string;
  service?: string;
  tagline?: boolean;
}) {
  return (
    <section className="cta on-dark">
      <div className="container">
        {tagline && <p className="tagline">{site.tagline}</p>}
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="actions">
          <EstimateButton service={service} />
          <CallButton />
          <TextButton />
        </div>
      </div>
    </section>
  );
}
