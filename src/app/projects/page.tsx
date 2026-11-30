import { CtaSection, PageHero, ServiceCard } from "@/components/blocks";
import { ProjectGrid } from "@/components/ProjectGrid";
import { DevNote, SectionHead } from "@/components/ui";
import { visibleProjects } from "@/data/projects";
import { publishedServices } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Remodeling & Painting Projects",
  "Remodeling, painting and carpentry projects by Mark’s Painting and Home Improvements in Connecticut.",
  "/projects",
);

export default function ProjectsPage() {
  const hasProjects = visibleProjects.length > 0;

  return (
    <>
      <PageHero
        title="Our Projects"
        intro={
          hasProjects
            ? "A look at how spaces change with planning and careful finishing."
            : "We are preparing photos of completed work. In the meantime, tell us about your project and ask to see relevant examples."
        }
        crumbs={[{ name: "Projects", href: "/projects" }]}
      />
      <section className="section">
        <div className="container">
          {hasProjects ? (
            <>
              <DevNote>These are sample entries. Production lists only projects with status “published”.</DevNote>
              <ProjectGrid projects={visibleProjects} />
            </>
          ) : (
            <>
              <SectionHead title="What can we help you with?" />
              <div className="grid grid-3">
                {publishedServices.map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
