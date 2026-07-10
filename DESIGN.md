# Design

## Visual Direction

Loops uses a black-and-white interface with high contrast, restrained spacing, and compact line illustrations. The website should feel like a clean ledger or renewal calendar, not a fintech trading screen.

## Color

Use OKLCH tokens throughout:

- Background: `oklch(1 0 0)`
- Foreground: `oklch(0.12 0 0)`
- Muted text: `oklch(0.38 0 0)`
- Border: `oklch(0.84 0 0)`
- Soft surface: `oklch(0.97 0 0)`
- Inverse: `oklch(0.08 0 0)` with white text

No color accents are required for v1. Use line weight, spacing, and hierarchy rather than hue.

## Typography

Use the existing Geist Sans and Geist Mono fonts from the starter project. Geist Sans carries the product voice; Geist Mono is reserved for compact labels, dates, prices, and placeholder values.

## Components

- Header: simple brand mark, product/legal navigation, and App Store CTA.
- Footer: repeated Apple-review links plus Synetra Systems parent-company contact.
- CTA: central `appStoreUrl` config controls whether the App Store button is live or disabled.
- Legal pages: narrow readable column, dated policy metadata, explicit contact block.
- Illustrations: CSS/HTML line objects only, no raster imagery.

## Layout

Use full-width sections with constrained inner content. Avoid nested cards and large decorative shadows. Legal pages should prioritize scanning, headings, and direct contact information.

## Motion

Use subtle hover/focus transitions only. Respect `prefers-reduced-motion`.
