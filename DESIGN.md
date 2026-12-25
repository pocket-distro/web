---
name: "Pocket Distro Editorial Spec"
description: "Crisp Swiss/Japanese editorial hardware spec and risograph halftone print design system for pocket-distro."
---

## Overview

Pocket Distro Editorial Spec pairs the tactile precision of a Swiss/Japanese technical field guide with bold risograph halftone print art. Designed for Mac and local-AI users and open-source contributors, the system rejects generic SaaS cards and dark-mode AI tropes in favor of cool off-white paper surfaces, deep ink typography, cobalt functional accents, and ruled specification tables.

## Colors

The palette pairs a cool stark off-white paper ground (`#F8F9FB`) and crisp white specimen sheets (`#FFFFFF`) with deep ink (`#191C1E`) and a bold cobalt primary (`#002C8E` / container `#1442B8`). Structural hierarchy is drawn with crisp 1px slate rules (`#C4C5D6`) and muted graphite (`#444653`) for secondary text.

- **Primary (Cobalt):** Drives primary CTAs, technical highlights, and active specification accents.
- **Secondary (Graphite):** Anchors technical metadata, package licenses, and secondary UI states.
- **Neutral Surfaces:** Cool off-white paper (`surface`, `surface-container-low`) and crisp white sheets (`surface-container-lowest`) separated by 1px rules.

```yaml
colors:
  light:
    primary: "#002C8E"
    on-primary: "#FFFFFF"
    primary-container: "#1442B8"
    on-primary-container: "#ACBCFF"
    secondary: "#5C5E65"
    on-secondary: "#FFFFFF"
    secondary-container: "#DEDFE7"
    on-secondary-container: "#606369"
    tertiary: "#671D00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#8E2B00"
    on-tertiary-container: "#FFAA8D"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8F9FB"
    on-background: "#191C1E"
    surface: "#F8F9FB"
    surface-dim: "#D8DADC"
    surface-bright: "#F8F9FB"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F6"
    surface-container: "#ECEEF0"
    surface-container-high: "#E6E8EA"
    surface-container-highest: "#E0E3E5"
    on-surface: "#191C1E"
    surface-variant: "#E0E1F2"
    on-surface-variant: "#444653"
    outline: "#747685"
    outline-variant: "#C4C5D6"
    inverse-surface: "#2D3133"
    inverse-on-surface: "#EFF1F3"
    inverse-primary: "#B6C4FF"
  dark:
    primary: "#B6C4FF"
    on-primary: "#00277F"
    primary-container: "#1442B8"
    on-primary-container: "#ACBCFF"
    secondary: "#C4C6CD"
    on-secondary: "#2E3036"
    secondary-container: "#44474D"
    on-secondary-container: "#B3B5BC"
    tertiary: "#FFB59C"
    on-tertiary: "#5C1900"
    tertiary-container: "#8E2B00"
    on-tertiary-container: "#FFAA8D"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101415"
    on-background: "#E0E3E5"
    surface: "#101415"
    surface-dim: "#101415"
    surface-bright: "#363A3B"
    surface-container-lowest: "#0B0F10"
    surface-container-low: "#191C1E"
    surface-container: "#1D2022"
    surface-container-high: "#272A2C"
    surface-container-highest: "#323537"
    on-surface: "#E0E3E5"
    surface-variant: "#444653"
    on-surface-variant: "#C4C5D6"
    outline: "#8E909F"
    outline-variant: "#444653"
    inverse-surface: "#E0E3E5"
    inverse-on-surface: "#2D3133"
    inverse-primary: "#2E55CA"
```

## Typography

A high-contrast editorial-technical pairing: **Newsreader** brings bookish, authoritative poise to oversized display and section headlines; **Plus Jakarta Sans** provides clean geometric legibility for body copy and controls; and **IBM Plex Mono** anchors package identifiers (`pocket-distro`, `lms-core`, `lms-hex-rust`, `lms-skyfall`, `lms-jan`), licenses, and `tabular-nums` benchmarks.

```yaml
typography:
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 72px
    fontWeight: 500
    lineHeight: 72px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 34px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Newsreader"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-lg:
    fontFamily: "IBM Plex Mono"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
```

## Layout & Spacing

The desktop layout uses a **12-column Fixed-Max-Width Grid** (`max-w-[1200px]` centered inside a 1440px viewport) with generous vertical breathing room and asymmetric editorial splits. Rather than repeating grids of identical rounded cards, content is organized into ruled specification ledgers, split app directory rows, and clean monospace manifest blocks.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section: 64px
  section-lg: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is flat, architectural, and print-inspired. Surfaces step cleanly between cool off-white paper (`surface`) and crisp white specimen sheets (`surface-container-lowest`) separated by 1px ink and slate rules. Zero drop shadows, zero glassmorphism, and zero glowing blurs. Hero imagery uses full-bleed risograph halftone dot-screen print art with a smooth left-side fade behind display typography.

## Shapes

Sharp, rectilinear hardware-spec geometry: `0px` (`sm`) on buttons, directory rows, and spec manifest blocks, with `2px` (`DEFAULT`) for subtle inline code tags. No pill badges above headlines.

```yaml
rounded:
  sm: 0px
  DEFAULT: 2px
  md: 2px
  lg: 4px
  xl: 8px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are immediate and restrained (`120ms` color and border shifts on hover). Nothing loops, pulses, or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Honest, plain-spoken, and grounded in real Apple Silicon constraints. Hero copy stays ultra-minimal (under 20 words total) with zero filler paragraphs.
- **Benchmark honesty:** Always label `7 MB` client RAM overhead and `~160 ms` warm speech latency as an early speech-sharing measurement on a 16 GB Apple Silicon Mac.
- **Attribution:** Credit every upstream project (`anomalyco/hex`, `PycKamil/skyfall`, `janhq/jan`) and license (`MIT`, `Apache-2.0`) clearly.

## Components

Component specimens live in `components/` and define the canonical HTML structure for buttons, typography, cards, and badges:
- `components/button.html`
- `components/typography.html`
- `components/card.html`
- `components/badge.html`
