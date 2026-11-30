import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaSection, PageHero } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ArrowLink, Icon, SectionHead } from "@/components/ui";
import { visibleProjects } from "@/data/projects";
import { getService } from "@/data/services";
import { pageMeta } from "@/lib/seo";

// Unknown or unpublished slugs return 404. Only visible projects are rendered.
export const generateStaticParams = () => visibleProjects.map((p) => ({ slug: p.slug }));

const find = (slug: string) => visibleProjects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  return {
    ...pageMeta(project.title, project.summary, `/projects/${project.slug}`),
    ...(project.status !== "published" && { robots: { index: false } }),
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = find((await params).slug);
  if (!project) notFound();
  const service = getService(project.service);
  const pair = project.beforeAfter?.verified ? project.beforeAfter : null;

  return (
    <>
      <PageHero
        title={project.title}
        eyebrow={[project.categoryLabel, project.location].filter(Boolean).join(" · ")}
        intro={project.summary}
        crumbs={[
          { name: "Projects", href: "/projects" },
          { name: project.title, href: `/projects/${project.slug}` },
        ]}
      />

      <section className="section">
        <div className="container split">
          <Photo photo={project.cover} sizes="(min-width: 860px) 50vw, 100vw" priority icon="image" className="split-media wide" />
          <div className="prose">
            <h2>The transformation</h2>
            <p>{project.transformation}</p>
            <h3>Scope of work</h3>
            <ul className="checks">
              {project.scope.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle" /> {item}
                </li>
              ))}
            </ul>
            {service && <ArrowLink href={`/services/${service.slug}`}>About {service.name}</ArrowLink>}
          </div>
        </div>
      </section>

      {pair && (
        <section className="section section-cool">
          <div className="container">
            <SectionHead title="Before and after" />
            <div className="grid grid-2">
              {[["Before", pair.before] as const, ["After", pair.after] as const].map(([label, photo]) => (
                <figure key={label}>
                  <Photo photo={photo} sizes="(min-width: 760px) 50vw, 100vw" icon="image" className="ratio" />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.gallery.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead title="Project gallery" />
            <PhotoGallery photos={project.gallery} />
          </div>
        </section>
      )}

      <CtaSection title="Have a similar project in mind?" service={service?.slug} />
    </>
  );
}
