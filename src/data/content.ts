import type { Photo } from "./types";

export const hero = {
  titleLead: "Transform Your Home",
  titleMiddle: "With Expert",
  titleAccent: "Remodeling & Painting",
  // Lists only published services. Tile, drywall, cabinets, decks and power washing await approval.
  text: "Kitchen remodels, bathroom remodels, basement remodels, interior and exterior painting, and custom carpentry — all with quality craftsmanship and a clean, professional job site.",
};

/**
 * The four positions of the band under the hero. `claim` replaces `fallback`
 * only when the client confirms it and `confirmed` is set to true.
 */
export const highlights = [
  {
    confirmed: false as boolean,
    claim: { icon: "clock", text: "Free Estimate in 24 Hours" },
    fallback: { icon: "clock", text: "Free Project Estimates" },
  },
  {
    confirmed: false as boolean,
    claim: { icon: "people", text: "Trained Professionals" },
    fallback: { icon: "chat-dots", text: "Clear Communication" },
  },
  {
    // CONFLICT: the layout says 2 years, the folder says 6 months to 1 year.
    confirmed: false as boolean,
    claim: { icon: "shield-check", text: "2-Year Service Guarantee" },
    fallback: { icon: "clipboard-check", text: "Itemized Written Estimates" },
  },
  {
    confirmed: false as boolean,
    claim: { icon: "award", text: "Licensed & Insured" },
    fallback: { icon: "check2-square", text: "Final Walkthrough" },
  },
];

/**
 * Photos cut from the client's folder screenshots, at the client's request. They are
 * low resolution and illustrative: replace them with original files when available,
 * and do not present them as completed projects.
 */
export const pagePhotos: Record<"hero" | "about" | "mark" | "process", Photo> = {
  hero: { src: "/images/folder/hero.jpg", alt: "Kitchen with island and range hood", width: 848, height: 592 },
  about: { src: "/images/folder/cover.jpg", alt: "Kitchen with navy island and white cabinets", width: 1656, height: 680 },
  mark: { src: "/images/folder/basement.jpg", alt: "Finished living space", width: 632, height: 348 },
  process: { src: "/images/folder/consultation.jpg", alt: "Floor plans and a tape measure on a table", width: 508, height: 180 },
};

export const processSteps = [
  {
    title: "Consultation",
    photo: { src: "/images/folder/consultation.jpg", alt: "Floor plans and a tape measure on a table", width: 508, height: 180 },
    icon: "chat-dots",
    short: "We talk through your goals, needs, timing and budget.",
    expect: "Walk us through the space and what you want to change. Bring photos, ideas and questions.",
  },
  {
    title: "Detailed Estimate",
    photo: { src: "/images/folder/estimate.jpg", alt: "Estimate form on a clipboard", width: 508, height: 188 },
    icon: "clipboard-check",
    short: "You receive a clear, itemized proposal.",
    expect: "The proposal sets out scope, materials, expected timeline and payment plan for you to review before any work begins.",
  },
  {
    title: "Design & Material Selection",
    photo: { src: "/images/folder/materials.jpg", alt: "Stone and cabinet finish samples", width: 508, height: 188 },
    icon: "palette",
    short: "Choose layout, finishes and materials.",
    expect: "We help you compare options and settle selections early, so ordering does not hold up the work later.",
  },
  {
    title: "Construction",
    photo: { src: "/images/folder/construction.jpg", alt: "Interior wood framing during a renovation", width: 508, height: 184 },
    icon: "tools",
    short: "The work is carried out with steady updates.",
    expect: "Expect an organized job site and regular communication about progress and any decision that needs your input.",
  },
  {
    title: "Final Walkthrough",
    photo: { src: "/images/folder/walkthrough.jpg", alt: "Completed kitchen", width: 508, height: 204 },
    icon: "check2-square",
    short: "We review the finished project together.",
    expect: "We go through the completed work with you and note anything that needs attention.",
  },
];

export const principles = [
  { icon: "rulers", title: "Planning", text: "Decisions, materials and sequence are worked out before the first wall is opened." },
  { icon: "chat-left-text", title: "Clear communication", text: "You know what is happening, what comes next and when your input is needed." },
  { icon: "calendar3", title: "An organized job site", text: "Your home is treated as a home: work areas are kept orderly and protected." },
  { icon: "check-circle", title: "Attention to finish", text: "Lines, joints, caulk and paint edges are checked, because that is what you see every day." },
];
