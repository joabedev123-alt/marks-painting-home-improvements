/**
 * Single source of truth for business information.
 * Matched to the Mark’s Final Luxury Folder and mobile reference screenshots.
 */
export const site = {
  name: "Mark’s Painting and Home Improvements LLC",
  shortName: "Mark’s Painting & Home Improvements",
  tagline: "Your Vision. Our Craftsmanship.",
  sloganServing: "Serving Connecticut",
  slogans: {
    integrity: "Remodeling With Integrity, Quality, and Care",
    results: "Quality Work. Happy Clients. Lasting Results.",
    managed: "Your Project, Managed the Right Way.",
    dream: "Let’s Build Your Dream Space Together.",
    commitment: "Proudly Serving Our Clients with Excellence.",
  },
  description:
    "Remodeling, painting, carpentry and complete home renovations for homeowners throughout Connecticut. Request a free estimate.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  allowIndexing: false as boolean,

  logo: null as null | { src: string; width: number; height: number },

  phone: {
    display: "(203) 690-4901",
    e164: "+12036904901",
    confirmed: true,
  },
  /**
   * Business inbox shown on Contact and used by the Email / Text request buttons.
   * Set NEXT_PUBLIC_CONTACT_EMAIL in the environment, or replace this value.
   */
  email: ((process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim() ||
    "Markhomeimprovementandpainting@gmail.com") as string | null,

  locationLabel: "Fairfield county, New Haven county, CT",
  location: { city: "Stratford", region: "CT", regionName: "Connecticut", country: "US" },
  serviceAreas: [] as string[],
  serviceRegionOnly: "Connecticut" as const,

  social: {
    instagram: {
      label: "Instagram",
      icon: "instagram",
      url: "https://www.instagram.com/marksfullremodelingandpainting/" as string | null,
      handle: "@marksfullremodelingandpainting",
    },
    facebook: {
      label: "Facebook",
      icon: "facebook",
      url: "https://www.facebook.com/search/pages/?q=Mark%27s%20Home%20Improvements%20LLC" as string | null,
      handle: "Mark’s Home Improvements LLC",
    },
    google: {
      label: "Google Business Profile",
      icon: "google",
      url: "https://www.google.com/search?q=Mark%27s+Painting+and+Home+Improvements+LLC+Connecticut+reviews" as string | null,
    },
  },

  credentials: [
    {
      confirmed: true,
      title: "Experienced & Professional",
      text: "Skilled, reliable, and detail-oriented team with over 10 years of experience in general contracting, home remodeling, and residential improvements.",
    },
    {
      confirmed: true,
      title: "Licensed & Insured",
      text: "Your home and investment are fully protected. We are a fully licensed and insured LLC in Connecticut.",
    },
    {
      confirmed: true,
      title: "Project management certification",
      text: "Mark is a General Contractor and a certified Project Manager through UMass Lowell University.",
    },
    {
      confirmed: true,
      title: "High-Quality Materials",
      text: "We use trusted, durable, and long-lasting products.",
    },
  ],

  about: {
    paragraphs: [
      "At Mark’s Painting and Home Improvements LLC, we bring over 10 years of experience in general contracting, home remodeling, and residential improvements.",
      "As a General Contractor and a certified Project Manager through UMass Lowell University, I approach every project with meticulous planning, transparent communication, strong work ethics, and unwavering attention to detail.",
      "Our mission is to deliver high-quality renovations that enhance the beauty, functionality, and value of your home, with a smooth and professional experience from start to finish.",
    ],
    signatureTitle: "Mark — General Contractor, Certified Project Manager (UMass Lowell University)",
  },

  whyChooseUs: [
    { icon: "award", title: "Experienced & Professional", text: "Skilled, reliable, and detail-oriented team." },
    { icon: "shield-check", title: "Licensed & Insured", text: "Your home and investment are fully protected." },
    { icon: "layers", title: "High-Quality Materials", text: "We use trusted, durable, and long-lasting products." },
    { icon: "calendar3", title: "On-Time & On-Budget", text: "A clear plan, transparent pricing, and consistent communication." },
    { icon: "people", title: "Customer-Focused", text: "We listen, advise, and deliver results that exceed expectations." },
  ],

  valueBar: [
    { icon: "gem", title: "Quality Craftsmanship" },
    { icon: "shield-check", title: "Reliable & Insured" },
    { icon: "calendar3", title: "On-Time & On-Budget" },
    { icon: "people", title: "A Seamless Remodeling Experience" },
  ],

  credit: { label: "Produced with 💚 by CAMALY", url: "https://camaly.com.br/" },
};

export const telHref = `tel:${site.phone.e164}`;
export const smsHref = (body?: string) => {
  const base = `sms:${site.phone.e164}`;
  return body ? `${base}?&body=${encodeURIComponent(body)}` : base;
};
export const mailHref = (subject: string, body: string) => {
  const to = site.email || "";
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
export const isDev = process.env.NODE_ENV === "development";
