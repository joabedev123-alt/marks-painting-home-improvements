export type Review = {
  status: "approved" | "pending";
  quote: string;
  name: string;
  location: string | null;
  service: string | null;
};

/** Testimonials from the printed folder. */
export const reviews: Review[] = [
  {
    status: "approved",
    quote:
      "Mark’s team did an amazing job on our kitchen remodel. Professional, on time, and the quality is outstanding. Highly recommend!",
    name: "Jennifer R.",
    location: "Stamford, CT",
    service: "kitchen-remodeling",
  },
  {
    status: "approved",
    quote:
      "They remodeled our bathroom and it came out better than we expected. Great communication, clean work, and attention to detail.",
    name: "Michael D.",
    location: "Fairfield, CT",
    service: "bathroom-remodeling",
  },
  {
    status: "approved",
    quote:
      "Our basement remodel was a huge success. The team was reliable, skilled, and easy to work with from start to finish.",
    name: "Karen P.",
    location: "Westport, CT",
    service: "basement-remodeling",
  },
];

export const approvedReviews = reviews.filter((r) => r.status === "approved");
