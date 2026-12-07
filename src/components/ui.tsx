import Link from "next/link";
import { isDev, site, smsHref, telHref } from "@/data/site";

export { Logo } from "./Logo";

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <i className={`bi bi-${name}${className ? ` ${className}` : ""}`} aria-hidden="true" />;
}

export const estimateHref = (service?: string) => (service ? `/contact?service=${service}` : "/contact");

export function EstimateButton({
  service,
  className = "btn-primary",
  arrow,
}: {
  service?: string;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={estimateHref(service)} className={`btn ${className}`}>
      <Icon name="calendar-check" />
      Get a Free Estimate
      {arrow && <Icon name="arrow-right" />}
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

export function TextButton({
  className = "btn-outline",
  serviceName,
}: {
  className?: string;
  serviceName?: string;
}) {
  const body = serviceName
    ? `Hi Mark’s Painting and Home Improvements — I’d like a free estimate for ${serviceName} in Connecticut.`
    : "Hi Mark’s Painting and Home Improvements — I’d like a free estimate. My project is in Connecticut.";
  return (
    <a href={smsHref(body)} className={`btn ${className}`}>
      <Icon name="chat-dots" />
      Send Text Message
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
