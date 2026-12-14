/** Official multicolor Google “G” mark used on the reviews badge. */
export function GoogleLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`google-logo ${className}`.trim()}
      viewBox="0 0 24 24"
      width="36"
      height="36"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function GoogleStars({ label = "5 star rating" }: { label?: string }) {
  return (
    <span className="google-stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M12 2.5l2.76 6.36 6.9.6-5.22 4.54 1.56 6.74L12 17.77 5.99 20.74l1.56-6.74L2.34 9.46l6.9-.6L12 2.5z"
          />
        </svg>
      ))}
    </span>
  );
}

export function GoogleReviewsBadge({ href }: { href?: string | null }) {
  const content = (
    <>
      <span className="google-reviews-brand">
        <GoogleLogo />
        <span className="google-wordmark">
          <span className="g-blue">G</span>
          <span className="g-red">o</span>
          <span className="g-yellow">o</span>
          <span className="g-blue">g</span>
          <span className="g-green">l</span>
          <span className="g-red">e</span>
          <span className="google-reviews-word"> Reviews</span>
        </span>
      </span>
      <GoogleStars label="Five stars from Google reviewers" />
      <p>Check Our Google Reviews and See Why Homeowners Trust Mark’s.</p>
    </>
  );

  if (href) {
    return (
      <a className="google-reviews-block" href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <div className="google-reviews-block">{content}</div>;
}
