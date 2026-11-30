"use client";

import { CallButton } from "@/components/ui";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="page-hero page-message on-dark">
      <div className="container">
        <h1>Something went wrong</h1>
        <p className="lead">Please try again. If you were requesting an estimate, you can also call us.</p>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={reset}>
            Try again
          </button>
          <CallButton />
        </div>
      </div>
    </section>
  );
}
