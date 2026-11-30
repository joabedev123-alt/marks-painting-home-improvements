import Link from "next/link";
import { EstimateButton, Icon } from "@/components/ui";

export const metadata = { title: "Page not found | Mark’s Painting & Home Improvements" };

export default function NotFound() {
  return (
    <section className="page-hero page-message on-dark">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1>We couldn’t find that page</h1>
        <p className="lead">The address may have changed, or the page is not published.</p>
        <div className="actions">
          <Link href="/" className="btn btn-outline">
            <Icon name="house-door" /> Back to Home
          </Link>
          <Link href="/services" className="btn btn-outline">
            View services
          </Link>
          <EstimateButton />
        </div>
      </div>
    </section>
  );
}
