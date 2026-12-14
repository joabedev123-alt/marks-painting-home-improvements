export type PaymentPhase = {
  slug: string;
  pct: string;
  label: string;
  title: string;
  summary: string;
  details: string[];
};

/** Destinations for the three payment buttons shown on the FAQ. */
export const paymentPhases: PaymentPhase[] = [
  {
    slug: "initial-deposit",
    pct: "30%",
    label: "Initial Deposit to Start",
    title: "30% Initial Deposit to Start",
    summary: "This is the first payment in the 3-phase schedule. It is due to start the project.",
    details: [
      "The initial deposit is 30% of the agreed project total.",
      "Work is scheduled after this payment is arranged.",
      "Call, text, or email Mark’s Painting and Home Improvements to confirm the deposit for your estimate.",
    ],
  },
  {
    slug: "progress-payment",
    pct: "35%",
    label: "Progress Payment at Midpoint",
    title: "35% Progress Payment at Midpoint",
    summary: "This is the second payment in the 3-phase schedule. It is due at the midpoint of the project.",
    details: [
      "The progress payment is 35% of the agreed project total.",
      "It is requested when the work reaches the midpoint.",
      "Call, text, or email Mark’s Painting and Home Improvements to confirm this payment for your project.",
    ],
  },
  {
    slug: "final-payment",
    pct: "35%",
    label: "Final Payment After the Walkthrough",
    title: "35% Final Payment After the Walkthrough",
    summary: "This is the last payment in the 3-phase schedule. It is due after the final walkthrough.",
    details: [
      "The final payment is 35% of the agreed project total.",
      "It is due after the walkthrough, when the completed work has been reviewed with you.",
      "Call, text, or email Mark’s Painting and Home Improvements to confirm the final payment.",
    ],
  },
];

export const getPaymentPhase = (slug: string) => paymentPhases.find((phase) => phase.slug === slug);
