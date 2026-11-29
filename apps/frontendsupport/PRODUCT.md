# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Confirmed by the owner:

- A CTO or engineering lead whose React codebase grew fast with AI coding tools. The codebase now has duplication, slow pages and tests that assert nothing.
- A founder whose product was built largely with AI. The founder does not have the engineers to judge or repair the code.

Both arrive to decide whether to book a free call.

## Product Purpose

Frontend Rescue (frontendrescue.com) sells a codebase rescue for AI-written React codebases. The site exists to make the buyer recognise the problem and book a free call.

The offer today is the codebase rescue. It has no fixed length. The "7-day performance sprint" wording in the `index.html` meta description is out of date.

## Positioning

AI-written code works and passes its checks, and that hides the damage: bloat, duplication, slow pages and hollow tests. A clean codebase is what lets AI write clean code. The rescue is measured: the same numbers are taken before and after.

## Operating Context

The method has three steps, in this order:

1. Measure: read the codebase and put numbers on it (bundle size, duplication, render cost, what the tests assert).
2. Remove: delete dead code, collapse duplicates into one implementation, replace hollow tests with tests that fail when the feature breaks.
3. Prove: show the same numbers, before and after.

Contact is by a free call booking or a contact form. Both open from the contact buttons.

## Capabilities and Constraints

- "If it isn't measurably better, you don't pay" is a real, standing guarantee. It must stay accurate wherever it appears.
- No contact email address is published on the site. Do not add one.
- Routes: `/`, `/posts`, `/posts/:slug`, `/testimonials`, `/about`, `/contact`, `/email/confirmation`.
- The site is prerendered. Code must not touch `window` or `document` during render.
- Styles use vanilla-extract and read tokens from the support theme in `packages/component-library`.
- Light and dark schemes are both supported through a toggle.

## Brand Commitments

- Name: Frontend Rescue. Footer line: "React codebase rescue".
- Voice: first person singular ("I read the codebase"), short declarative sentences, concrete numbers.
- `redesign/home-reference.html` and `redesign/blog-reference.html` are the owner's source of truth for layout, copy, colours, fonts and animation.

## Evidence on Hand

From the repository, not re-confirmed in the interview:

- Three testimonials in `packages/component-library` (`DSTestimonial`, `C2Testimonial`, `Redhatestimonial`), shown on `/testimonials`.
- An about page for Paul Cowan with named past clients and links.
- Four blog posts, served from `posts-list.json` and one JSON file per slug.

The code examples and the commit feed on the home page are illustrations, not client data. No client metrics, pricing or case-study numbers exist in the repository. Do not invent any.

## Product Principles

- Name the problem in the buyer's own terms before describing the service.
- Every claim is either measurable or backed by evidence on hand.
- The guarantee stays visible and stays true.
- One action: book a free call.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` on all animation.
