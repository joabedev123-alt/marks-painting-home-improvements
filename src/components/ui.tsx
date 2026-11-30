import Link from "next/link";
import { isDev, site, telHref } from "@/data/site";

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <i className={`bi bi-${name}${className ? ` ${className}` : ""}`} aria-hidden="true" />;
}

export const estimateHref = (service?: string) => (service ? `/contact?service=${service}` : "/contact");

export function EstimateButton({ service, className = "btn-primary" }: { service?: string; className?: string }) {
  return (
    <Link href={estimateHref(service)} className={`btn ${className}`}>
      <Icon name="calendar-check" />
      Get a Free Estimate
    </Link>
  );
}

export function CallButton({ className = "btn-outline" }: { className?: string }) {
  return (
    <a href={telHref} className={`btn ${className}`}>
      <Icon name="telephone" />
      Call {site.phone.display}
    </a>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="arrow-link">
      {children}
      <Icon name="arrow-right" />
    </Link>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  action,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {action}
    </div>
  );
}

/** Reminder visible only while developing. Never part of the production HTML. */
export function DevNote({ children }: { children: React.ReactNode }) {
  if (!isDev) return null;
  return (
    <p className="dev-note">
      <Icon name="info-circle" />
      <span>
        <strong>Dev only:</strong> {children}
      </span>
    </p>
  );
}

export function Logo() {
  if (site.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="logo-img" src={site.logo.src} width={site.logo.width} height={site.logo.height} alt={site.name} />
    );
  }
  // Temporary text lockup until the original logo file is supplied.
  return (
    <span className="wordmark">
      <Icon name="house-door" />
      <span>
        <strong>Mark’s</strong>
        <small>Painting &amp; Home Improvements LLC</small>
      </span>
    </span>
  );
}
