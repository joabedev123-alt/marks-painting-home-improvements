export type Faq = { status: "published" | "pending"; q: string; a: string };

export const faqs: Faq[] = [
  {
    status: "published",
    q: "How do I request a consultation?",
    a: "Send the estimate form or call us. Tell us your Connecticut address, the kind of work you have in mind and a short description. We then arrange a time to talk about your goals and look at the space.",
  },
  {
    status: "published",
    q: "What does the estimate include?",
    a: "A written, itemized proposal that describes the scope of work, materials, expected timeline and payment plan, so you can review everything before deciding.",
  },
  {
    status: "published",
    q: "Do you help with design and material selection?",
    a: "Yes. We can talk through layout, finishes and materials to match your style and budget before construction starts.",
  },
  {
    status: "published",
    q: "How does the final walkthrough work?",
    a: "When the work is complete, we review the project with you room by room, note anything that needs attention and confirm that it matches the agreed scope.",
  },

  // Pending client confirmation. Verify the wording, then set status to "published".
  {
    status: "pending",
    q: "Are you licensed and insured?",
    a: "Yes. We are a licensed and insured LLC in Connecticut.",
  },
  {
    status: "pending",
    q: "How long will my project take?",
    a: "Timelines vary by scope. Kitchens typically take 2–4 weeks, bathrooms 2–3 weeks and full basements 4–8 weeks.",
  },
  {
    status: "pending",
    q: "How is payment handled?",
    a: "We use three payments: 30% to start, 35% at the midpoint and 35% after the final walkthrough.",
  },
  {
    status: "pending",
    q: "Do you offer a warranty?",
    a: "CONFLICT TO RESOLVE: the folder says 6 months to 1 year by project scope; the mobile layout says 2 years.",
  },
];

export const publishedFaqs = faqs.filter((f) => f.status === "published");
