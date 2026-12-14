import Link from "next/link";
import { publishedServices } from "@/data/services";
import { site, telHref } from "@/data/site";
import type { NavLink } from "./Header";
import { DevNote, Icon, Logo } from "./ui";

export function Footer({ links }: { links: NavLink[] }) {
  const socials = Object.values(site.social).flatMap((s) => (s.url ? [{ ...s, url: s.url }] : []));

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand" aria-label="Mark’s Painting and Home Improvements, home">
            <span className={site.logo ? "logo-chip" : undefined}>
              <Logo />
            </span>
          </Link>
          <p>{site.tagline}</p>
          {socials.length > 0 && (
            <ul className="socials">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${s.label} (opens in a new tab)`}>
                    <Icon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {publishedServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Contact</h2>
          <ul>
            <li>
              <a href={telHref}>
                <Icon name="telephone" /> {site.phone.display}
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            {site.social.instagram.url && (
              <li>
                <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" /> {site.social.instagram.handle}
                </a>
              </li>
            )}
            {site.social.facebook.url && (
              <li>
                <a href={site.social.facebook.url} target="_blank" rel="noopener noreferrer">
                  <Icon name="facebook" /> {site.social.facebook.handle}
                </a>
              </li>
            )}
            <li>
              <Icon name="geo-alt" /> {site.locationLabel}
            </li>
          </ul>
          <p className="footer-area">Service area: {site.serviceRegionOnly}.</p>
          {!site.phone.confirmed && <DevNote>Confirm the phone number before publishing.</DevNote>}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          <a href={site.credit.url} target="_blank" rel="noopener">
            {site.credit.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
