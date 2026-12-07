export type Faq = { status: "published" | "pending"; q: string; a: string };

/** Exact FAQ copy from the Mark’s Final Luxury Folder. */
export const faqs: Faq[] = [
  {
    status: "published",
    q: "How do we get started?",
    a: "It’s simple. We schedule a consultation, discuss your goals, review the space, and provide a detailed, written estimate.",
  },
  {
    status: "published",
    q: "Do you provide a detailed estimate?",
    a: "Yes. You’ll receive a clear, itemized estimate for labor, materials, and the full scope of work.",
  },
  {
    status: "published",
    q: "Are you licensed and insured?",
    a: "Yes. We are a fully licensed and insured LLC in Connecticut, protecting your home and investment.",
  },
  {
    status: "published",
    q: "How long will the project take?",
    a: "Timelines vary by scope: Kitchens typically 2–4 weeks, bathrooms 2–3 weeks, and full basements 4–8 weeks.",
  },
  {
    status: "published",
    q: "Do you help with design and material selection?",
    a: "Yes. We can guide you on layout, style, and materials to match your vision and budget.",
  },
  {
    status: "published",
    q: "How is payment handled?",
    a: "We use a simple, 3-phase payment schedule: 30% initial deposit, 35% progress payment at midpoint, and 35% final payment after the walkthrough.",
  },
  {
    status: "published",
    q: "Do you offer a warranty?",
    a: "Yes. We stand behind our work with a workmanship warranty for your peace of mind. Warranty coverage is typically 6 months to 1 year, by project scope.",
  },
];

export const publishedFaqs = faqs.filter((f) => f.status === "published");
