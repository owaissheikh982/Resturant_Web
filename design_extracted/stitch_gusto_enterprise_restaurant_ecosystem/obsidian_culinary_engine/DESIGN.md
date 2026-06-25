---
name: Obsidian Culinary Engine
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e4bebc'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#ab8987'
  outline-variant: '#5b403f'
  surface-tint: '#ffb3b1'
  primary: '#ffb3b1'
  on-primary: '#680011'
  primary-container: '#ff535b'
  on-primary-container: '#5b000e'
  inverse-primary: '#bb152c'
  secondary: '#bdc7d9'
  on-secondary: '#27313f'
  secondary-container: '#404a59'
  on-secondary-container: '#afb9cb'
  tertiary: '#6fd8cc'
  on-tertiary: '#003733'
  tertiary-container: '#2fa096'
  on-tertiary-container: '#00302c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad8'
  primary-fixed-dim: '#ffb3b1'
  on-primary-fixed: '#410007'
  on-primary-fixed-variant: '#92001c'
  secondary-fixed: '#d9e3f6'
  secondary-fixed-dim: '#bdc7d9'
  on-secondary-fixed: '#121c2a'
  on-secondary-fixed-variant: '#3d4756'
  tertiary-fixed: '#8cf4e8'
  tertiary-fixed-dim: '#6fd8cc'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#00504a'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Outfit
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  container-max: 1440px
  gutter: 24px
---

## Brand & Style
The design system is engineered for high-performance restaurant ecosystems, balancing the intensity of a fast-paced kitchen with the sophistication of premium hospitality. The brand personality is authoritative, precise, and cinematic.

The visual style leverages **Glassmorphism** and **Deep Minimalism**. It utilizes high-contrast typography against an obsidian backdrop to ensure legibility in low-light environments (like dining rooms) and high-glare environments (like kitchens). The emotional response is one of "calm control"—complex data is presented through translucent layers and sharp accents of crimson to guide the eye toward critical actions.

## Colors
The palette is dominated by **Deep Obsidian (#0A0A0A)**, providing a void-like depth that allows interface elements to "float." 

- **Primary Action:** Crimson Red (#E63946) is reserved exclusively for high-priority interactions, status alerts, and primary branding.
- **Surface Geometry:** Slate Gray (#1F2937) is used for container fills, often with varying levels of opacity to create a sense of hierarchy.
- **Accents:** Use subtle gradients transitioning from Obsidian to Slate Gray at 45-degree angles to define surface directionality.
- **Glass Effect:** All overlays should use a 1px inner stroke of `glass_stroke_hex` to define edges against the dark background.

## Typography
The typography system pairs **Outfit** for expressive, geometric headings with **Inter** for utilitarian, highly legible body text and data points. 

Headlines use tighter letter spacing and heavier weights to feel "premium and grounded." For data-heavy views (like inventory or kitchen display systems), the `mono-data` style ensures numerical alignment. All labels should be treated with high tracking (letter spacing) to maintain readability on dark backgrounds.

## Layout & Spacing
The design system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile devices. 

A strict 4px spacing scale is used to maintain mathematical harmony. 
- **Desktop:** 24px margins with 24px gutters.
- **Tablet:** 16px margins with 16px gutters.
- **Mobile:** 16px margins with 12px gutters.

Large-scale enterprise dashboards should utilize a "Main-Detail" layout, where the primary navigation resides in a slim left-hand rail (64px collapsed, 240px expanded) to maximize horizontal space for data tables and order flows.

## Elevation & Depth
Elevation is expressed through **Backdrop Blurs (12px to 20px)** and **Tonal Stacking** rather than traditional shadows.

1.  **Level 0 (Base):** Deep Obsidian (#0A0A0A).
2.  **Level 1 (Cards/Containers):** Slate Gray (#1F2937) at 60% opacity with a 12px backdrop blur.
3.  **Level 2 (Modals/Popovers):** Slate Gray at 80% opacity with a 20px backdrop blur and a subtle 0.5px white border at 20% opacity.
4.  **Floating Elements:** Elements like "Add Order" buttons use a Crimson glow shadow (`0px 10px 30px rgba(230, 57, 70, 0.3)`) to separate them from the grid.

## Shapes
The shape language is "Sophisticated Geometric." We use a **0.5rem (8px)** base radius for standard components like input fields and buttons. 

- **Containers:** 1rem (16px) for main dashboard cards and modals.
- **Interactive Small:** 0.25rem (4px) for tags and status indicators.
- **Interactive Large:** Full pill-shape for floating action buttons (FABs).

Avoid sharp 0px corners to prevent the UI from feeling too "industrial"; the rounding should feel engineered and intentional.

## Components

### Buttons
- **Primary:** Solid Crimson Red (#E63946) with White text. Bold weight.
- **Secondary:** Transparent with a 1.5px Pure White border.
- **Tertiary:** Ghost style; White text with no background, highlighting on hover with a subtle Slate Gray tint.

### Glassmorphic Cards
Cards must feature a `background: rgba(31, 41, 55, 0.6)` with a `backdrop-filter: blur(12px)`. Edges should be defined by a 1px top-to-bottom linear gradient border from `rgba(255,255,255,0.15)` to `rgba(255,255,255,0.05)`.

### Data-Rich Tables
Tables use "Zebra-Striping" with alternate rows set to `rgba(255, 255, 255, 0.02)`. Headers are `label-bold` style with a bottom border of 1px Slate Gray.

### Form Inputs
Inputs are dark-filled (Obsidian) with a Slate Gray border. On focus, the border transitions to Crimson Red with a subtle 4px Crimson outer glow.

### Status Chips
Use high-saturation backgrounds at 15% opacity with 100% opacity text for status states:
- **Ready:** Emerald Green
- **Delayed:** Amber Orange
- **Urgent:** Crimson Red