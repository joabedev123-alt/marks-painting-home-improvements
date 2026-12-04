import { PageHero } from "@/components/blocks";
import { EstimateForm } from "@/components/EstimateForm";
import { CallButton, DevNote, Icon } from "@/components/ui";
import { getService, publishedServices } from "@/data/services";
import { isDev, site, telHref } from "@/data/site";
import { isDeliveryConfigured } from "@/lib/delivery";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Get a Free Estimate",
  "Request a free estimate for remodeling, painting or carpentry anywhere in Connecticut.",
  "/contact",
);

// Reading searchParams keeps this page dynamic, so delivery settings are checked at request time.
export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { service } = await searchParams;
  const selected = typeof service === "string" ? getService(service) : undefined;
  const configured = isDeliveryConfigured();
  // In development the form stays visible for testing. A submission still fails honestly.
  const showForm = configured || isDev;

  return (
    <>
      <PageHero
        title="Get a Free Estimate"
        intro="Describe the work you want at your Connecticut home and leave your contact details."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <section className="section section-cool">
        <div className="container contact-grid">
          <div className="panel">
            {showForm ? (
              <>
                {!configured && (
                  <DevNote>Delivery is not configured, so sending will fail. Production shows the phone option instead. See .env.example.</DevNote>
                )}
                <EstimateForm
                  key={selected?.slug ?? "none"}
                  services={publishedServices.map(({ slug, name }) => ({ slug, name }))}
                  defaultService={selected?.slug ?? ""}
                />
              </>
            ) : (
              <div className="call-instead">
                <h2>Request your estimate by phone</h2>
                <p>Online requests are not available right now. Give us a call to set up your free estimate.</p>
                {selected && (
                  <p>
                    Mention that you are interested in <strong>{selected.name}</strong>.
                  </p>
                )}
                <CallButton className="btn-primary" />
                <p>Have your address and a short description of the project ready.</p>
              </div>
            )}
          </div>

          <aside className="contact-aside">
            <h2>Contact details</h2>
            <ul>
              <li>
                <Icon name="telephone" />
                <a href={telHref}>{site.phone.display}</a>
              </li>
              {site.email && (
                <li>
                  <Icon name="chat-left-text" />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              <li>
                <Icon name="geo-alt" />
                <span>
                  {site.location.city}, {site.location.regionName}
                </span>
              </li>
            </ul>
            <h3>Service area</h3>
            <p>
              Based in {site.location.city}. We serve homeowners throughout {site.serviceRegionOnly} only — no other states.
              {site.serviceAreas.length > 0 && ` Towns we serve include ${site.serviceAreas.join(", ")}.`} Include your full address
              so we can confirm coverage.
            </p>
            {!site.phone.confirmed && <DevNote>Confirm the phone number before publishing.</DevNote>}
          </aside>
        </div>
      </section>
    </>
  );
}
