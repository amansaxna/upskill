---
name: "Curriculum OS — Tinted Obsidian Glass"
description: "A glossy, tinted-glass design system built on sculpted dark obsidian waves, electric chartreuse accents, sage-olive glass tinting, and crisp geometric + monospace typography."
---

## Overview

Curriculum OS is a desktop-first, high-craft interactive operating system for mastering an AI / ML / FDE curriculum (Phases 0–6). Inspired by tactile consumer-health and editorial hardware interfaces, it pairs a **clean alabaster canvas (`#F4F4F6`)** with **pure white frosted squircle cards** and **luminous soft-focus mesh-gradient highlight cards** (Solar Amber, Rose Coral, Soft Lavender).

The personality is **airy, tactile, and razor-sharp**: crisp dark-ink typography (`#141518`) sits over generous white and pastel-mesh surfaces, punctuated by floating circular `+` / `×` icon buttons, concentric target rings, and dot-arc telemetry gauges.

- **Style:** Light-mode alabaster minimalism with luminous soft-focus mesh-gradient cards and floating circular controls.
- **Audience:** Technical builders, ML engineers, and forward-deployed engineers tracking multi-phase mastery.

## Colors

The palette is derived from the attached reference: a soft alabaster ground, pure white elevated cards, crisp charcoal-black primary ink, and luminous rose-coral, solar-amber, and lavender mesh accents. It supports **3 selectable luminous mesh-gradient schemas**:

1. **Solar Amber (Default):** Alabaster ground (`#F4F4F6`) with warm solar-amber (`#FFD859`) and soft lavender (`#E5D4FA`) mesh highlights.
2. **Rose Coral:** Soft blush-rose (`#F47A92` → `#FAD4DC`) mesh highlights with warm ivory cards.
3. **Mist Alabaster:** Cool slate-mist (`#E4E9F2` → `#F4F4F6`) with crisp charcoal-ink telemetry.

```yaml
colors:
  primary: "#141518"
  on-primary: "#FFFFFF"
  primary-container: "#2A2C32"
  on-primary-container: "#FFFFFF"
  secondary: "#F47A92"
  on-secondary: "#373737"
  secondary-container: "#FDE8ED"
  on-secondary-container: "#7A1E34"
  tertiary: "#7A5AF8"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#EDE6FE"
  on-tertiary-container: "#3B228A"
  accent: "#FFD859"
  on-accent: "#141518"
  error: "#E5484D"
  on-error: "#181818"
  error-container: "#FFE5E5"
  on-error-container: "#8C1D22"
  background: "#F4F4F6"
  on-background: "#141518"
  surface: "#FFFFFF"
  surface-dim: "#EAECEF"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F8F8FA"
  surface-container: "#F1F2F5"
  surface-container-high: "#E7E9EE"
  surface-container-highest: "#DCDFE6"
  on-surface: "#141518"
  on-surface-variant: "#5C606B"
  outline: "#737782"
  outline-variant: "#E2E4EA"
```

## Typography

A modern three-role typographic hierarchy pairs neo-grotesque geometric clarity with crisp UI legibility and technical monospace precision:

- **Headline (`Plus Jakarta Sans`):** Modern geometric sans-serif with tight negative tracking on display and headline levels.
- **Body (`Inter`):** Clean, neutral UI and prose typeface for guidelines, descriptions, and workspace controls.
- **Mono (`JetBrains Mono`):** Crisp technical monospace for telemetry numerals, module codes (`Module 3.1`), dates, and micro-badges, always rendered with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.6px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 25px
    letterSpacing: -0.3px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.15px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: -0.05px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.5px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
```

## Layout & Spacing

Desktop-first fluid workspace anchored on an 8px spacing rhythm (4px half-step for compact badges). The main application uses a 3-zone desktop shell: a full-width top telemetry strip, a 320px scrollable left phase accordion sidebar, and a fluid right detail workspace.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **tinted glassmorphism** over the sculpted obsidian wave backdrop:

- **Frosted Layers:** Cards and panels use translucent dark surfaces (`rgba(22, 24, 29, 0.68)`) with `backdrop-filter: blur(24px) saturate(130%)`.
- **1px Directional Specular Borders:** Every glass card carries a subtle directional rim highlight—brighter on the top and left edges (`rgba(255, 255, 255, 0.18)`) and softer on the bottom and right (`rgba(255, 255, 255, 0.04)`), paired with a soft inner top glow.
- **Backdrop Texture & Motion:** A fine film-grain noise overlay and subtle dot-matrix pattern sit behind the glass, with distinct ambient background motion presets per screen (slow specular wave drift on Landing, subtle caustic light sweep on Workspace, calm dimmed parallax behind the Reminders Drawer).

## Shapes

Generous, tactile pill and squircle geometry inspired by sculpted hardware and modern glass widgets. Nested inner elements step down their corner radius proportionally.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 22px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is tactile and deliberate. Controls respond immediately (`100ms`), while drawers and overlays decelerate smoothly (`260ms`). Background ambient motions run slowly (`14s–22s`) and respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, technical, and motivating—built for engineers shipping real AI systems.
- **Capitalisation:** Sentence case for descriptions and guidelines; Title Case for phase names, module titles, and navigation pills.
- **Formatting:** Module codes (`Module 3.1`), counts (`12/28`), and date spans (`Dec 18 → Dec 20`) always use monospace with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Drawer** → `@components/drawer.html` — `drawer-left`

## Anti-Slop & Craft Standards (Do's and Don'ts)

- **Do** use 1px directional specular top/left highlight borders and `backdrop-blur` on glass cards over the obsidian wave backdrop.
- **Do** use electric chartreuse (`primary`) for active states, radial progress rings, and primary CTAs.
- **Do** pair tight negative tracking on `Plus Jakarta Sans` headings with `tabular-nums` on `JetBrains Mono` telemetry.
- **Don't** use flat opaque cards without translucency or generic Tailwind colors (`bg-blue-500`, `bg-gray-800`).
- **Don't** use purple-to-blue gradients, neon glow blobs on dark surfaces, or gradient text (`bg-clip-text text-transparent`) on headings.
- **Don't** use decorative `01 / 02 / 03` numbered badges, `border-l-4` accent stripes, or `animate-pulse` dots that signify nothing.
- **Don't** use buzzword copy, `Lorem ipsum`, or unrequested auxiliary chrome.

