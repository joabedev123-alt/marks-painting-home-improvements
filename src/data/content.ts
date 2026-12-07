import type { Photo } from "./types";

export const hero = {
  titleLead: "Transform Your Home",
  titleMiddle: "With Expert",
  titleAccent: "Remodeling & Painting",
  text: "Kitchen remodels, bathroom remodels, basement remodels, painting, carpentry, tile, drywall, cabinets, decks, and power washing — all with quality craftsmanship and a clean, professional job site.",
};

/** Band under the hero — wording from the mobile reference layout. */
export const highlights = [
  {
    confirmed: true as boolean,
    claim: { icon: "clock", text: "Free Estimate in 24 Hours" },
    fallback: { icon: "clock", text: "Free Project Estimates" },
  },
  {
    confirmed: true as boolean,
    claim: { icon: "people", text: "Trained Professionals" },
    fallback: { icon: "chat-dots", text: "Clear Communication" },
  },
  {
    confirmed: true as boolean,
    claim: { icon: "shield-check", text: "2-Year Service Guarantee" },
    fallback: { icon: "clipboard-check", text: "Itemized Written Estimates" },
  },
  {
    confirmed: true as boolean,
    claim: { icon: "award", text: "Licensed & Insured" },
    fallback: { icon: "check2-square", text: "Final Walkthrough" },
  },
];

export const pagePhotos: Record<"hero" | "about" | "mark" | "process" | "contact", Photo> = {
  hero: { src: "/images/folder/hero.jpg", alt: "Kitchen with island and range hood", width: 848, height: 592 },
  about: { src: "/images/folder/cover.jpg", alt: "Kitchen with navy island and white cabinets", width: 1656, height: 680 },
  mark: { src: "/images/folder/basement.jpg", alt: "Finished living space", width: 632, height: 348 },
  process: { src: "/images/folder/consultation.jpg", alt: "Floor plans and a tape measure on a table", width: 508, height: 180 },
  contact: { src: "/images/folder/kitchen.jpg", alt: "Remodeled kitchen with navy island", width: 632, height: 456 },
};

/** Exact process copy from the printed folder. */
export const processSteps = [
  {
    title: "Consultation",
    photo: { src: "/images/folder/consultation.jpg", alt: "Floor plans and a tape measure on a table", width: 508, height: 180 },
    icon: "chat-dots",
    short: "We meet with you to discuss your vision, needs, timeline, and budget.",
    expect: "We meet with you to discuss your vision, needs, timeline, and budget.",
  },
  {
    title: "Detailed Estimate",
    photo: { src: "/images/folder/estimate.jpg", alt: "Estimate form on a clipboard", width: 508, height: 188 },
    icon: "clipboard-check",
    short: "You’ll receive a clear, itemized proposal with scope, materials, timeline, and payment plan.",
    expect: "You’ll receive a clear, itemized proposal with scope, materials, timeline, and payment plan.",
  },
  {
    title: "Design & Material Selection",
    photo: { src: "/images/folder/materials.jpg", alt: "Stone and cabinet finish samples", width: 508, height: 188 },
    icon: "palette",
    short: "We help you choose the right layout, finishes, and materials to match your style.",
    expect: "We help you choose the right layout, finishes, and materials to match your style.",
  },
  {
    title: "Construction",
    photo: { src: "/images/folder/construction.jpg", alt: "Interior wood framing during a renovation", width: 508, height: 184 },
    icon: "tools",
    short: "Our skilled team completes the work with quality, care, and constant communication.",
    expect: "Our skilled team completes the work with quality, care, and constant communication.",
  },
  {
    title: "Final Walkthrough",
    photo: { src: "/images/folder/walkthrough.jpg", alt: "Completed kitchen", width: 508, height: 204 },
    icon: "check2-square",
    short: "We review the completed project with you to ensure everything meets your expectations.",
    expect: "We review the completed project with you to ensure everything meets your expectations.",
  },
];

export const aboutValues = [
  { icon: "shield-check", title: "Quality Craftsmanship" },
  { icon: "calendar3", title: "Reliable Scheduling" },
  { icon: "chat-dots", title: "Clear Communication" },
  { icon: "house-door", title: "Respect for Your Home" },
];

export const principles = [
  { icon: "award", title: "Experienced & Professional", text: "Skilled, reliable, and detail-oriented team." },
  { icon: "shield-check", title: "Licensed & Insured", text: "Your home and investment are fully protected." },
  { icon: "layers", title: "High-Quality Materials", text: "We use trusted, durable, and long-lasting products." },
  { icon: "calendar3", title: "On-Time & On-Budget", text: "A clear plan, transparent pricing, and consistent communication." },
  { icon: "people", title: "Customer-Focused", text: "We listen, advise, and deliver results that exceed expectations." },
];
