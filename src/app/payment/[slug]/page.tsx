import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection, PageHero } from "@/components/blocks";
import { CallButton, TextButton } from "@/components/ui";
import { getPaymentPhase, paymentPhases } from "@/data/payments";
import { mailHref, site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => paymentPhases.map((phase) => ({ slug: phase.slug }));

export async function generateMetadata({ params }: PageProps<"/payment/[slug]">): Promise<Metadata> {
  const phase = getPaymentPhase((await params).slug);
  if (!phase) return {};
  return pageMeta(phase.title, phase.summary, `/payment/${phase.slug}`);
}

export default async function PaymentPhasePage({ params }: PageProps<"/payment/[slug]">) {
  const phase = getPaymentPhase((await params).slug);
  if (!phase) notFound();

  const emailHref = site.email
    ? mailHref(
        `${phase.pct} ${phase.label}`,
        [
          "Hello Mark’s Painting and Home Improvements,",
          "",
          `I would like details about the ${phase.pct} payment: ${phase.label}.`,
          "Project address: ",
          "Phone: ",
          "",
          "Thank you.",
        ].join("\n"),
      )
    : null;

  return (
    <>
      <PageHero
        title={phase.title}
        intro={phase.summary}
        crumbs={[
          { name: "FAQ", href: "/faq" },
          { name: phase.label, href: `/payment/${phase.slug}` },
        ]}
      />
      <section className="section section-cool">
        <div className="container narrow">
          <article className="payment-detail">
            <p className="payment-pct">{phase.pct}</p>
            <h2>{phase.label}</h2>
            <ul>
              {phase.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="actions">
              {emailHref && (
                <a href={emailHref} className="btn btn-primary">
                  Email about this payment
                </a>
              )}
              <CallButton className="btn-outline" />
              <TextButton />
              <Link href="/faq" className="btn btn-outline">
                Back to FAQ
              </Link>
            </div>
          </article>
        </div>
      </section>
      <CtaSection title="Ready to start your project?" text="Request a free estimate and we will confirm the payment schedule for your home." />
    </>
  );
}
