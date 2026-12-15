# Product

<!-- impeccable:product-schema 1 -->

<!-- Written without a live interview: every fact below is inferred from the repository
     and the owner's written brief (December 2026 audit). Marked (inferred) where it is not
     stated in that brief. -->

## Platform

web

## Users

Procurement and sustainability managers at European brands (fashion, textiles, packaging) who need to find, vet and compare suppliers with verifiable environmental credentials, and to report supplier impact for CSRD / Scope 3. (inferred)

The live site is also shown as a conference demo (UN PRME, 2024), so a second audience is people seeing it once, on a projector or phone.

## Product Purpose

Green B2B Match is a demo of a B2B tool for finding sustainable suppliers: search and filter suppliers, open a supplier profile, shortlist and compare, track active partnerships, and see aggregate impact (CO₂, water, spend, CSRD readiness).

## Positioning

Supplier discovery ranked by measurable environmental data (CO₂ and water per unit, certifications, risk) rather than by marketing claims. (inferred)

## Operating Context

Used at a desk during sourcing work: scanning many suppliers, comparing two or three side by side, exporting evidence for reports. Interface language is English (international audience, EU suppliers).

## Capabilities and Constraints

- Front-end only prototype: React 18, Vite 7, Tailwind 3, lucide-react. No backend, no accounts, no real requests.
- Functions: search + filters + sort, supplier detail, favourites, compare (up to 3), partnerships list, impact dashboard.
- Quote requests, report exports and CSRD reports do not exist in the demo and must say so when triggered.

## Evidence on Hand

None. All suppliers, figures, ratings, partnerships and platform statistics are invented demo data. Company names must be fictional; no real companies or client brands may appear, and the UI must label the data as demo data. Charts must be deterministic.

## Product Principles

- Honest demo: never imply that invented numbers or partnerships are real.
- Data first: numbers are the content; they must be scannable and comparable.
- Calm tool, not a pitch: no hype banners, no fake urgency or social-proof nudges.

## Accessibility & Inclusion

WCAG 2.1 AA as the floor: text contrast ≥ 4.5:1, text ≥ 12px, keyboard-operable dialogs with focus trap and Esc, zoom not blocked, reduced-motion respected.
