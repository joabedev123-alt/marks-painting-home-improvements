import { PageHero } from "@/components/blocks";
import { ContactChannels } from "@/components/ContactChannels";
import { EstimateForm } from "@/components/EstimateForm";
import { Photo } from "@/components/Photo";
import { CallButton, DevNote, TextButton } from "@/components/ui";
import { pagePhotos } from "@/data/content";
import { getService, publishedServices } from "@/data/services";
import { isDev, site } from "@/data/site";
import { isDeliveryConfigured } from "@/lib/delivery";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Get in Touch",
  "Ready to start your remodeling project? Contact Mark’s Painting and Home Improvements for a free consultation and detailed estimate in Connecticut.",
  "/contact",
);

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { service } = await searchParams;
  const selected = typeof service === "string" ? getService(service) : undefined;
  const configured = isDeliveryConfigured();
  const showForm = configured || isDev;
  const serviceOptions = publishedServices.map(({ slug, name }) => ({ slug, name }));

  return (
    <>
      <PageHero
        title="Get in Touch"
        intro="Ready to Start Your Remodeling Project? Contact us today for a free consultation and detailed estimate."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <section className="section section-cool">
        <div className="container contact-grid">
          <div className="panel">
            <ContactChannels services={serviceOptions} defaultService={selected?.slug ?? ""} />

            <hr className="contact-divider" />

            <h2 className="form-section-title">Personalized Project Proposal</h2>
            <p className="form-hint">Prepared specifically for your home. Tell us what you want done.</p>

            {showForm ? (
              <>
                {!configured && (
                  <DevNote>
                    Online form delivery is not configured yet. Use Call, Text Message, or Email above. See .env.example.
                  </DevNote>
                )}
                <EstimateForm
                  key={selected?.slug ?? "none"}
                  services={serviceOptions}
                  defaultService={selected?.slug ?? ""}
                />
              </>
            ) : (
              <div className="call-instead">
                <h2>Prefer to talk or text?</h2>
                <p>Use the buttons above to call, send a text message, or email us with your service type.</p>
                {selected && (
                  <p>
                    Mention that you are interested in <strong>{selected.name}</strong>.
                  </p>
                )}
                <div className="actions">
                  <CallButton className="btn-primary" />
                  <TextButton serviceName={selected?.name} />
                </div>
              </div>
            )}
          </div>

          <aside className="contact-aside">
            <Photo photo={pagePhotos.contact} sizes="(min-width: 900px) 33vw, 100vw" icon="house-door" className="split-media wide" />
            <p className="commitment-box">
              <strong>Our commitment</strong>
              <span>{site.slogans.commitment}</span>
            </p>
            <h3>Service area</h3>
            <p>
              Based in {site.location.city}. We serve homeowners throughout {site.serviceRegionOnly} only
              {site.serviceAreas.length > 0 ? `, including ${site.serviceAreas.join(", ")}` : ""}.
            </p>
            <p className="banner-line">{site.slogans.dream}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
