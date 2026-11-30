export type Review = {
  /** "pending" entries are never rendered. Approve only with the reviewer's permission. */
  status: "approved" | "pending";
  quote: string;
  /** Name exactly as the reviewer authorized it. */
  name: string;
  location: string | null;
  service: string | null;
};

/** Candidate quotes from the printed folder. They still need to be verified. */
export const reviews: Review[] = [
  {
    status: "pending",
    quote: "Mark’s team did an amazing job on our kitchen remodel. Professional, on time, and the quality is outstanding. Highly recommend!",
    name: "Jennifer R.",
    location: "Stamford, CT",
    service: "kitchen-remodeling",
  },
  {
    status: "pending",
    quote: "They remodeled our bathroom and it came out better than we expected. Great communication, clean work, and attention to detail.",
    name: "Michael D.",
    location: "Fairfield, CT",
    service: "bathroom-remodeling",
  },
  {
    status: "pending",
    quote: "Our basement remodel was a huge success. The team was reliable, skilled, and easy to work with from start to finish.",
    name: "Karen P.",
    location: "Westport, CT",
    service: "basement-remodeling",
  },
];

export const approvedReviews = reviews.filter((r) => r.status === "approved");
