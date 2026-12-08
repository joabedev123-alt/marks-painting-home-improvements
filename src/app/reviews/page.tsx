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

          <div className="google-reviews-block">
            <Icon name="google" />
            <div>
              <p className="google-stars" aria-label="5 star rating">
                ★★★★★
              </p>
              <p>
                Check Our Google Reviews and See Why Homeowners Trust Mark’s.
                {google && (
                  <>
                    {" "}
                    <a href={google} target="_blank" rel="noopener noreferrer">
                      Open Google reviews
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>

          <p className="banner-line">
            <Icon name="house-door" /> {site.slogans.results}
          </p>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
