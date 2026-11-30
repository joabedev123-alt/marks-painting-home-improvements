import { isDev } from "./site";
import type { Photo, Status } from "./types";

export type Project = {
  slug: string;
  title: string;
  status: Status;
  /** Slug of a service in services.ts. Used for filtering. */
  service: string;
  categoryLabel: string;
  /** Shown only when the homeowner approved it. */
  location: string | null;
  summary: string;
  transformation: string;
  scope: string[];
  cover: Photo;
  gallery: Photo[];
  /** Only set `verified: true` when both photos show the same job. */
  beforeAfter: { verified: boolean; before: Photo; after: Photo } | null;
  featured: boolean;
};

const photo = (alt: string): Photo => ({ src: null, alt, width: 1600, height: 1200 });

const sample = (n: number, service: string, categoryLabel: string): Project => ({
  slug: `sample-${service}-${n}`,
  title: `Sample ${categoryLabel} Project ${n}`,
  status: "sample",
  service,
  categoryLabel,
  location: null,
  summary: "Development-only placeholder that previews the project layout.",
  transformation: "Replace with a short, approved description of how the space changed.",
  scope: ["Approved scope item", "Approved scope item", "Approved scope item"],
  cover: photo(`${categoryLabel} project cover`),
  gallery: [1, 2, 3].map((i) => photo(`${categoryLabel} project photo ${i}`)),
  beforeAfter: null,
  featured: n === 1,
});

/**
 * Add approved jobs here with status "published". The `sample` entries below never
 * reach production and can be deleted once real projects exist.
 */
export const projects: Project[] = [
  sample(1, "kitchen-remodeling", "Kitchen"),
  sample(1, "bathroom-remodeling", "Bathroom"),
  sample(1, "basement-remodeling", "Basement"),
  sample(2, "kitchen-remodeling", "Kitchen"),
  sample(2, "bathroom-remodeling", "Bathroom"),
  sample(2, "basement-remodeling", "Basement"),
];

export const visibleProjects = projects.filter(
  (p) => p.status === "published" || (isDev && p.status === "sample"),
);
