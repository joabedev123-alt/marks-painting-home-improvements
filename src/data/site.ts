/**
 * Single source of truth for business information.
 * Anything with `confirmed: false` or `null` still depends on the client.
 */
export const site = {
  name: "Mark’s Painting and Home Improvements LLC",
  shortName: "Mark’s Painting & Home Improvements",
  tagline: "Your Vision. Our Craftsmanship.",
  description:
    "Home remodeling, painting and carpentry for homeowners in Connecticut. Request a free estimate.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  /** Set to true once the phone number and content are confirmed by the client. */
  allowIndexing: false as boolean,

  /** Drop the original logo in /public/images and set it here. */
  logo: null as null | { src: string; width: number; height: number },

  phone: {
    display: "(203) 690-4901",
    e164: "+12036904901",
    /** TODO: CONFIRM WITH CLIENT BEFORE PUBLISHING. Taken from the reference layout. */
    confirmed: false,
  },
  email: null as string | null,

  location: { city: "Stratford", region: "CT", regionName: "Connecticut", country: "US" },
  /** Service is limited to Connecticut only. Add towns after the client confirms them. */
  serviceAreas: [] as string[],
  serviceRegionOnly: "Connecticut" as const,

  /** A button is rendered only when `url` is filled with a confirmed link. */
  social: {
    instagram: { label: "Instagram", icon: "instagram", url: null as string | null, handle: "@marksfullremodelingandpainting" },
    facebook: { label: "Facebook", icon: "facebook", url: null as string | null },
    google: { label: "Google Business Profile", icon: "google", url: null as string | null },
  },

  /** Each credential is shown on the About page only when `confirmed` is true. */
  credentials: [
    {
      confirmed: false,
      title: "Professional experience",
      text: "More than 10 years of professional experience in general contracting, remodeling and residential improvements.",
    },
    {
      confirmed: false,
      title: "Project management certification",
      text: "Mark holds a project management certification from UMass Lowell.",
    },
    { confirmed: false, title: "Licensed", text: "Licensed in Connecticut. Add the registration or license number." },
    { confirmed: false, title: "Insured", text: "Add the type of insurance coverage carried." },
  ],

  credit: { label: "Produced with 💚 by CAMALY", url: "https://camaly.com.br/" },
};

export const telHref = `tel:${site.phone.e164}`;
export const isDev = process.env.NODE_ENV === "development";
