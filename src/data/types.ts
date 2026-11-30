export type Photo = {
  /** Path inside /public, e.g. "/images/projects/kitchen-01.jpg". `null` until an approved file exists. */
  src: string | null;
  alt: string;
  width: number;
  height: number;
};

/**
 * published: visible everywhere.
 * draft:     never rendered.
 * sample:    layout preview only, rendered in `npm run dev` and never in production.
 */
export type Status = "published" | "draft" | "sample";
