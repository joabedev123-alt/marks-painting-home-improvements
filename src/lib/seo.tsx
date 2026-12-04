import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta(title: string, description: string, path: string, absolute = false): Metadata {
  const fullTitle = absolute ? title : `${title} | ${site.shortName}`;
  const image = { url: "/og", width: 1200, height: 630, alt: site.name };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Local business data limited to confirmed facts. */
export function businessJsonLd() {
  const sameAs = Object.values(site.social).flatMap((s) => (s.url ? [s.url] : []));
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    areaServed: [
      { "@type": "State", name: site.serviceRegionOnly },
      ...site.serviceAreas.map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "State", name: site.serviceRegionOnly } })),
    ],
    ...(site.phone.confirmed && { telephone: site.phone.e164 }),
    ...(site.email && { email: site.email }),
    ...(sameAs.length > 0 && { sameAs }),
  };
}
