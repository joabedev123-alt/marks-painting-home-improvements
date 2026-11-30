import { CtaSection, PageHero, ReviewList } from "@/components/blocks";
import { DevNote, Icon } from "@/components/ui";
import { approvedReviews } from "@/data/reviews";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const hasReviews = approvedReviews.length > 0;

export const metadata = {
  ...pageMeta("Customer Reviews", "What homeowners say about working with Mark’s Painting and Home Improvements.", "/reviews"),
  // Keep the page out of search results until there is approved content.
  ...(!hasReviews && { robots: { index: false } }),
};

export default function ReviewsPage() {
  const google = site.social.google.url;

  return (
    <>
      <PageHero
        title="Customer Reviews"
        intro={
          hasReviews
            ? "Feedback from homeowners, shared with their permission."
            : "We are collecting permission to share client feedback here. Please check back soon."
        }
        crumbs={[{ name: "Reviews", href: "/reviews" }]}
      />
      {(hasReviews || google) && (
        <section className="section">
          <div className="container">
            {hasReviews && <ReviewList reviews={approvedReviews} />}
            {google && (
              <p className="center">
                <a className="btn btn-dark" href={google} target="_blank" rel="noopener noreferrer">
                  <Icon name="google" /> Read our Google reviews
                </a>
              </p>
            )}
          </div>
        </section>
      )}
      <div className="container">
        <DevNote>Candidate quotes are in src/data/reviews.ts. Set status to “approved” after verifying each one.</DevNote>
      </div>
      <CtaSection />
    </>
  );
}
