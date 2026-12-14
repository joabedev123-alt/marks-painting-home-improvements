import { CtaSection, PageHero, ReviewList } from "@/components/blocks";
import { GoogleReviewsBadge } from "@/components/GoogleReviews";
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
          <GoogleReviewsBadge href={google} />
          <ReviewList reviews={approvedReviews} />
          <p className="banner-line">
            <Icon name="house-door" /> {site.slogans.results}
          </p>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
