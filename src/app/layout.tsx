import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./icons.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header, type NavItem, type NavLink } from "@/components/Header";
import { Icon } from "@/components/ui";
import { publishedServices } from "@/data/services";
import { site, smsHref, telHref } from "@/data/site";
import { JsonLd, businessJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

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
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#071C32" },
    { media: "(prefers-color-scheme: dark)", color: "#071C32" },
  ],
};

const resources: NavLink[] = [
  { label: "Reviews", href: "/reviews" },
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
    <html lang="en-US" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header items={navItems} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer links={footerLinks} />
        <nav className="mobile-bar on-dark mobile-bar-3" aria-label="Quick contact">
          <a href={telHref} className="btn btn-primary" aria-label={`Call ${site.phone.display}`}>
            <Icon name="telephone" />
            <span>
              Call<span className="bar-number"> {site.phone.display}</span>
            </span>
          </a>
          <a
            href={smsHref("Hi Mark’s Painting and Home Improvements — I’d like a free estimate. My project is in Connecticut.")}
            className="btn btn-outline"
          >
            <Icon name="chat-dots" />
            Text
          </a>
          <Link href="/contact" className="btn btn-outline">
            Email / Estimate
          </Link>
        </nav>
        <JsonLd data={businessJsonLd()} />
      </body>
    </html>
  );
}
