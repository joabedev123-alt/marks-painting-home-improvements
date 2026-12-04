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

const size = { width: 1152, height: 864 } as const;

const sampleImages: Record<
  string,
  { covers: [Photo, Photo]; galleries: [Photo[], Photo[]] }
> = {
  "kitchen-remodeling": {
    covers: [
      { src: "/images/folder/project-kitchen-1.jpg", alt: "Remodeled kitchen with navy island and white cabinets", ...size },
      { src: "/images/folder/project-kitchen-2.jpg", alt: "Open kitchen with dining view and range hood", ...size },
    ],
    galleries: [
      [
        { src: "/images/folder/project-kitchen-detail-1.jpg", alt: "Kitchen sink and subway tile backsplash detail", ...size },
        { src: "/images/folder/project-kitchen-detail-2.jpg", alt: "Kitchen pantry cabinet storage detail", ...size },
        { src: "/images/folder/project-kitchen-detail-3.jpg", alt: "Kitchen island seating with pendant lights", ...size },
      ],
      [
        { src: "/images/folder/project-kitchen-detail-3.jpg", alt: "Kitchen island seating with pendant lights", ...size },
        { src: "/images/folder/project-kitchen-detail-1.jpg", alt: "Kitchen sink and subway tile backsplash detail", ...size },
        { src: "/images/folder/project-kitchen-detail-2.jpg", alt: "Kitchen pantry cabinet storage detail", ...size },
      ],
    ],
  },
  "bathroom-remodeling": {
    covers: [
      { src: "/images/folder/project-bathroom-1.jpg", alt: "Remodeled bathroom with glass shower and navy vanity", ...size },
      { src: "/images/folder/project-bathroom-2.jpg", alt: "Guest bathroom with walk-in shower and patterned tile", ...size },
    ],
    galleries: [
      [
        { src: "/images/folder/project-bathroom-detail-1.jpg", alt: "Frameless glass shower with stone tile", ...size },
        { src: "/images/folder/project-bathroom-detail-2.jpg", alt: "Navy double vanity with brass fixtures", ...size },
        { src: "/images/folder/project-bathroom-detail-3.jpg", alt: "Bathroom tile layout and shower threshold", ...size },
      ],
      [
        { src: "/images/folder/project-bathroom-detail-2.jpg", alt: "Navy double vanity with brass fixtures", ...size },
        { src: "/images/folder/project-bathroom-detail-3.jpg", alt: "Bathroom tile layout and shower threshold", ...size },
        { src: "/images/folder/project-bathroom-detail-1.jpg", alt: "Frameless glass shower with stone tile", ...size },
      ],
    ],
  },
  "basement-remodeling": {
    covers: [
      { src: "/images/folder/project-basement-1.jpg", alt: "Finished basement family room with media wall", ...size },
      { src: "/images/folder/project-basement-2.jpg", alt: "Finished basement lounge and office area", ...size },
    ],
    galleries: [
      [
        { src: "/images/folder/project-basement-detail-1.jpg", alt: "Basement media wall with built-in shelves", ...size },
        { src: "/images/folder/project-basement-detail-2.jpg", alt: "Basement staircase with white trim", ...size },
        { src: "/images/folder/project-basement-detail-3.jpg", alt: "Basement lounge corner with natural light", ...size },
      ],
      [
        { src: "/images/folder/project-basement-detail-3.jpg", alt: "Basement lounge corner with natural light", ...size },
        { src: "/images/folder/project-basement-detail-1.jpg", alt: "Basement media wall with built-in shelves", ...size },
        { src: "/images/folder/project-basement-detail-2.jpg", alt: "Basement staircase with white trim", ...size },
      ],
    ],
  },
};

const sample = (n: number, service: string, categoryLabel: string): Project => {
  const images = sampleImages[service];
  const index = n - 1;
  return {
    slug: `sample-${service}-${n}`,
    title: `Sample ${categoryLabel} Project ${n}`,
    status: "sample",
    service,
    categoryLabel,
    location: null,
    summary: "Development-only placeholder that previews the project layout.",
    transformation: "Replace with a short, approved description of how the space changed.",
    scope: ["Approved scope item", "Approved scope item", "Approved scope item"],
    cover: images.covers[index],
    gallery: images.galleries[index],
    beforeAfter: null,
    featured: n === 1,
  };
};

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
