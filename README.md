# Mark’s Painting and Home Improvements LLC: website

Next.js (App Router), TypeScript, CSS variables and Bootstrap Icons. Interface in US English.

## Run

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000 (shows placeholders, sample projects and dev notes)

npm run lint
npm run typecheck
npm run build
npm start            # production behavior
```

Environment: copy `.env.example` to `.env.local` and fill it in.

## Where to update content

| What | File |
|---|---|
| Phone, email, logo, social links, service areas, credentials, footer credit | `src/data/site.ts` |
| Services (text, scope, FAQs, publication status, photos) | `src/data/services.ts` |
| Projects | `src/data/projects.ts` |
| Reviews | `src/data/reviews.ts` |
| FAQ | `src/data/faq.ts` |
| Home hero text, four-item band (`confirmed` switches each claim on), photos, process steps | `src/data/content.ts` |
| Colors, spacing, typography | `src/app/globals.css` (`:root`) |

Content changes need a new build and deploy.

- **Publish a service:** set `status: "published"`. It then appears in menus, pages, the form and the sitemap.
- **Add a photo:** put the file in `public/images/`, then set `src: "/images/file.jpg"` with its real `width` and `height`. Use compressed originals (about 2400 px wide at most).
- **Add a project:** add an entry with `status: "published"`. `sample` entries never reach production. Category filters appear from 6 projects. Before/after needs `verified: true`.
- **Add a review:** set `status: "approved"`. This also adds Reviews to the menu, sitemap and Home.
- **Add the logo:** set `site.logo`. Until then a temporary text lockup is shown. Also replace `src/app/icon.svg`.

## Estimate form

Configure one option on the server: Resend (`RESEND_API_KEY`, `ESTIMATE_TO_EMAIL`, `ESTIMATE_FROM_EMAIL`, with a verified sending domain) or `ESTIMATE_WEBHOOK_URL` (JSON POST).

- Without configuration, production shows the phone number in place of the form.
- Success appears only after the provider answers with a 2xx status.
- Validation runs in the browser and again on the server. There is a honeypot and a basic per-instance rate limit; use your host’s protection if spam becomes a problem.

## Deploy

Needs a Node.js host (for example Vercel), because the contact page and form run on the server. Set `NEXT_PUBLIC_SITE_URL` **before building**; otherwise canonical URLs, sitemap and Open Graph point to `localhost`.

Production: https://marks-painting-home-improvements.vercel.app. The Vercel project is connected to this repository, so every push to `main` publishes.

## Before publishing: pending from the client

- [ ] Confirm the phone number (203) 690-4901, then set `phone.confirmed: true`
- [ ] After confirming content, set `allowIndexing: true` in `src/data/site.ts` (the site is `noindex` until then)
- [ ] Original logo file
- [ ] Authorized original photos (hero, services, About, Mark, projects)
- [ ] Business email
- [ ] Final Instagram URL, Facebook URL, Google Business Profile URL
- [ ] Final service list: decks, roofing, siding, landscaping, driveways, tile, drywall, cabinets, power washing (independent or part of another service)
- [ ] Scope of each service (`scopeStatus: "confirmed"`)
- [ ] Towns served
- [ ] Experience (10+ years of professional experience, not company age), UMass Lowell certification wording, license number, insurance
- [ ] Reviews: authenticity, permission and how each name appears
- [ ] Response time (the reference layout says 24 hours)
- [ ] Payment schedule (folder: 30/35/35)
- [ ] Warranty: **conflict**, folder says 6 months to 1 year, mobile layout says 2 years
- [ ] Project timelines
- [ ] Domain and form delivery credentials and recipient
- [ ] Whether a privacy policy is required

## Notes

- Photos in `public/images/folder/` were cut from the folder screenshots and upscaled with Real-ESRGAN. They are illustrative, not completed projects. Replace them with original files when available.

- Icons: `scripts/build-icons.mjs` generates `src/app/icons.css` with only the Bootstrap Icons used in `src/`. It runs before `dev` and `build`; restart `dev` after adding a new icon.
- Bootstrap Icons has no `bi-stairs` or `bi-paint-roller`; basements use `bi-layers` and painting uses `bi-paint-bucket`.
- The WhatsApp screenshots in the project root are references and are not committed to Git.
