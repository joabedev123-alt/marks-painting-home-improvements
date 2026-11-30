import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Link from "next/link";
import "./icons.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header, type NavItem, type NavLink } from "@/components/Header";
import { Icon } from "@/components/ui";
import { approvedReviews } from "@/data/reviews";
import { publishedServices } from "@/data/services";
import { site, telHref } from "@/data/site";
import { JsonLd, businessJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-head", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.shortName,
  description: site.description,
  // Search engines are kept out until the business details are confirmed (see site.ts).
  ...(!site.allowIndexing && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071C32",
};

// Reviews is listed only once there is approved content.
const resources: NavLink[] = [
  ...(approvedReviews.length > 0 ? [{ label: "Reviews", href: "/reviews" }] : []),
  { label: "FAQ", href: "/faq" },
];

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    children: [
      { label: "All Services", href: "/services" },
      ...publishedServices.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/our-process" },
  { label: "Resources", children: resources },
  { label: "Contact", href: "/contact" },
];

const footerLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/our-process" },
  ...resources,
  { label: "Contact", href: "/contact" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${inter.variable} ${manrope.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header items={navItems} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer links={footerLinks} />
        <nav className="mobile-bar" aria-label="Quick contact">
          <a href={telHref} className="btn btn-outline">
            <Icon name="telephone" />
            Call
          </a>
          <Link href="/contact" className="btn btn-primary">
            <Icon name="calendar-check" />
            Free Estimate
          </Link>
        </nav>
        <JsonLd data={businessJsonLd()} />
      </body>
    </html>
  );
}
