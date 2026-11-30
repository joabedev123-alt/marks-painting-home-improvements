import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { approvedReviews } from "@/data/reviews";
import { publishedServices } from "@/data/services";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    ...publishedServices.map((s) => `/services/${s.slug}`),
    "/projects",
    ...projects.filter((p) => p.status === "published").map((p) => `/projects/${p.slug}`),
    "/our-process",
    ...(approvedReviews.length > 0 ? ["/reviews"] : []),
    "/faq",
    "/contact",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
