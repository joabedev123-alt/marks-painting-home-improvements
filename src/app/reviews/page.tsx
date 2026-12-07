import { CtaSection, PageHero, ReviewList } from "@/components/blocks";
import { Icon } from "@/components/ui";
import { approvedReviews } from "@/data/reviews";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Customer Testimonials",
  "What our clients say about working with Mark’s Painting and Home Improvements in Connecticut.",
  "/reviews",
);

export default function ReviewsPage() {
  const google = site.social.google.url;

  return (
    <>
      <PageHero
        title="Customer Testimonials"
        intro="What Our Clients Say About Working With Us"
        crumbs={[{ name: "Reviews", href: "/reviews" }]}
      />
      <section className="section">
        <div className="container">
          <ReviewList reviews={approvedReviews} />
          <p className="google-reviews-note">
            <Icon name="google" /> Check Our Google Reviews and See Why Homeowners Trust Mark’s.
          </p>
          {google && (
            <p className="center">
              <a className="btn btn-dark" href={google} target="_blank" rel="noopener noreferrer">
                <Icon name="google" /> Read our Google reviews
              </a>
            </p>
          )}
          <p className="banner-line">{site.slogans.results}</p>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
