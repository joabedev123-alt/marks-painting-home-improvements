import { CtaSection, PageHero, ServiceCard } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { publishedServices, serviceCategories } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Remodeling, Painting & Carpentry Services",
  "Explore kitchen, bathroom and basement remodeling, interior and exterior painting and carpentry in Connecticut.",
  "/services",
);

export default function ServicesPage() {
  const groups = serviceCategories
    .map((c) => ({ ...c, services: publishedServices.filter((s) => s.category === c.id) }))
    .filter((g) => g.services.length > 0);

  return (
    <>
      <PageHero
        title="Our Services"
        intro="Choose the kind of work you have in mind to see how we approach it and what to think about before your estimate."
        crumbs={[{ name: "Services", href: "/services" }]}
      />
      {groups.map((group, i) => (
        <section key={group.id} className={`section${i % 2 ? " section-cool" : ""}`}>
          <div className="container">
            <SectionHead title={group.title} text={group.intro} />
            <div className="grid grid-3">
              {group.services.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaSection title="Not sure which service you need?" text="Describe the project and we will help you sort out the scope." />
    </>
  );
}
