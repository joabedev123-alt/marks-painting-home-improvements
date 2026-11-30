import type { Photo } from "./types";

/** Page photography. Fill `src` with approved files placed in /public/images. */
export const pagePhotos: Record<"hero" | "about" | "mark" | "process", Photo> = {
  hero: { src: null, alt: "Remodeled kitchen in a Connecticut home", width: 2400, height: 1350 },
  about: { src: null, alt: "Mark’s team at work on a renovation", width: 1200, height: 1500 },
  mark: { src: null, alt: "Mark, who leads the work", width: 1200, height: 1500 },
  process: { src: null, alt: "Plans and material samples on a table", width: 1600, height: 1067 },
};

export const processSteps = [
  {
    title: "Consultation",
    icon: "chat-dots",
    short: "We talk through your goals, needs, timing and budget.",
    expect: "Walk us through the space and what you want to change. Bring photos, ideas and questions.",
  },
  {
    title: "Detailed Estimate",
    icon: "clipboard-check",
    short: "You receive a clear, itemized proposal.",
    expect: "The proposal sets out scope, materials, expected timeline and payment plan for you to review before any work begins.",
  },
  {
    title: "Design & Material Selection",
    icon: "palette",
    short: "Choose layout, finishes and materials.",
    expect: "We help you compare options and settle selections early, so ordering does not hold up the work later.",
  },
  {
    title: "Construction",
    icon: "tools",
    short: "The work is carried out with steady updates.",
    expect: "Expect an organized job site and regular communication about progress and any decision that needs your input.",
  },
  {
    title: "Final Walkthrough",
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
