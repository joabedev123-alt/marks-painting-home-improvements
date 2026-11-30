import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaSection, FaqAccordion, PageHero, ServiceCard } from "@/components/blocks";
import { Photo } from "@/components/Photo";
import { PhotoGallery } from "@/components/PhotoGallery";
import { CallButton, DevNote, EstimateButton, Icon, SectionHead } from "@/components/ui";
import { getService, publishedServices } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => publishedServices.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta(service.headline, service.summary, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const related = service.related.flatMap((slug) => getService(slug) ?? []);
  const gallery = service.gallery.filter((p) => p.src);
  const confirmed = service.scopeStatus === "confirmed";

  return (
    <>
      <PageHero
        title={service.headline}
        intro={service.summary}
        crumbs={[
          { name: "Services", href: "/services" },
          { name: service.name, href: `/services/${service.slug}` },
        ]}
      >
        <div className="actions">
          <EstimateButton service={service.slug} />
          <CallButton />
        </div>
      </PageHero>

      <section className="section">
        <div className="container split">
          <Photo photo={service.photo} sizes="(min-width: 860px) 50vw, 100vw" priority icon={service.icon} className="split-media wide" />
          <div className="prose">
            <h2>Our approach</h2>
            {service.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cool">
        <div className="container">
          <SectionHead
            title={confirmed ? "What’s included" : "What to plan before your estimate"}
            text={confirmed ? undefined : "Topics we can go over with you. Your written estimate defines the actual scope of work."}
          />
          <ul className="grid grid-2">
            {service.scope.map((item) => (
              <li key={item.title} className="feature feature-row">
                <Icon name={service.icon} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          {!confirmed && <DevNote>Confirm this scope with the client, then set scopeStatus to “confirmed”.</DevNote>}
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead title="Gallery" />
            <PhotoGallery photos={gallery} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container narrow">
          <SectionHead title={`${service.name} questions`} />
          <FaqAccordion items={service.faqs} name="service-faq" />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-cool">
          <div className="container">
            <SectionHead title="Related services" />
            <div className="grid grid-3">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        title={`Planning ${service.name.toLowerCase()}?`}
        text="Send us the details and request a free estimate."
        service={service.slug}
      />
    </>
  );
}
