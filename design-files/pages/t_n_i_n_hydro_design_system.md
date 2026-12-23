---
name: "Tân Điền Hydro — Luxury Industrial"
description: "Modern luxury industrial e-commerce design system for Tân Điền Hydro, pairing warm alabaster surfaces, refined rounded bento geometry, and a clean 2-font hierarchy."
---

## Overview

Tân Điền Hydro combines high-trust Vietnamese agricultural engineering with modern luxury e-commerce restraint. Warm alabaster and soft stone surfaces frame documentary equipment photography, crisp 2-font typography (`Plus Jakarta Sans` and `Inter`), and uncluttered product cards with rounded pill actions.

## Colors

Warm alabaster canvas (`#F6F5F2`) and pure white surfaces (`#FFFFFF`) are paired with soft stone-sand product wells (`#F3F2EE`), a warm stone-taupe consultation banner (`#DDD6CC`), and deep forest-charcoal ink (`#14211D`). Muted agricultural green (`#1E5B3A`) is reserved for primary purchase and Zalo consultation actions.

```yaml
colors:
  primary: "#14211D"
  on-primary: "#FFFFFF"
  canvas: "#F6F5F2"
  on-canvas: "#14211D"
  surface: "#FFFFFF"
  on-surface: "#14211D"
  surface-subtle: "#F3F2EE"
  on-surface-subtle: "#14211D"
  surface-warm: "#DDD6CC"
  on-surface-warm: "#14211D"
  ink: "#14211D"
  on-ink: "#FFFFFF"
  ink-muted: "#53615C"
  accent: "#1E5B3A"
  on-accent: "#FFFFFF"
  accent-hover: "#115131"
  divider: "#E5E2DC"
  outline-strong: "#3C4A45"
```

## Typography

A strict 2-font system for clean, effortless readability across Vietnamese diacritics: **Plus Jakarta Sans** for display and section headlines, and **Inter** for all body copy, labels, and `tabular-nums` technical figures (HP, m, m³/h, VND).

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -1.0px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.3px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
```

## Layout & Spacing

Desktop uses a centered max-width `1320px` editorial e-commerce grid with generous breathing room (`24px`–`64px`) and rounded bento groupings. Mobile (`390px`) uses a 2-column product matrix and a sticky bottom specification bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-lg: 64px
  page-margin: 24px
```

## Elevation & Depth

Clean tonal layering (`#F6F5F2` canvas → `#FFFFFF` cards → `#F3F2EE` image wells) paired with subtle `1px` warm borders (`#E5E2DC`), avoiding heavy drop shadows or glassmorphism.

## Shapes

Refined architectural rounding: `12px` for inner callouts and thumbnails, `16px` for category and product cards, `24px` for hero bento containers and the consultation banner, and `9999px` pills for primary buttons and circular arrow controls.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Restrained CSS-only transitions: subtle `1.02x` product image scale on hover and smooth `150ms` border and background color shifts on interactive pills and cards.

```yaml
motion:
  border-shift:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  image-zoom:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Concise, high-trust Vietnamese engineering copy with clean `tabular-nums` alignment for HP, head (`m`), flow rate (`m³/h`), and VND prices.

## Components

- `components/button.html`
- `components/card.html`
- `components/list.html`
- `components/typography.html`
