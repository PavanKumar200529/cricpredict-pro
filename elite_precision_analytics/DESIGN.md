---
name: Elite Precision Analytics
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1c'
  surface-container: '#201f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#c7c6cc'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#909096'
  outline-variant: '#46464c'
  surface-tint: '#c3c6d7'
  primary: '#c3c6d7'
  on-primary: '#2c303d'
  primary-container: '#0a0e1a'
  on-primary-container: '#777b8a'
  inverse-primary: '#5a5e6d'
  secondary: '#a5e7ff'
  on-secondary: '#003543'
  secondary-container: '#00d2ff'
  on-secondary-container: '#00566a'
  tertiary: '#2ae500'
  on-tertiary: '#053900'
  tertiary-container: '#011200'
  on-tertiary-container: '#178f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe2f3'
  primary-fixed-dim: '#c3c6d7'
  on-primary-fixed: '#171b28'
  on-primary-fixed-variant: '#434654'
  secondary-fixed: '#b6ebff'
  secondary-fixed-dim: '#47d6ff'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#004e60'
  tertiary-fixed: '#79ff5b'
  tertiary-fixed-dim: '#2ae500'
  on-tertiary-fixed: '#022100'
  on-tertiary-fixed-variant: '#095300'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Montserrat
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
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  data-tabular:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-margin: 24px
  gutter: 16px
  card-padding: 20px
---

## Brand & Style

The design system is engineered for a premium, high-stakes sports environment. It targets professional analysts, bettors, and enthusiasts who require split-second clarity and deep data immersion. The aesthetic is a fusion of **Modern Dark Theme** and **Glassmorphism**, drawing heavy inspiration from high-end broadcasting graphics found in international cricket leagues.

The emotional response is one of authority, speed, and precision. By utilizing translucent layers and vibrant accent glows, the UI mimics a futuristic command center. The visual narrative focuses on "illuminated intelligence"—where critical insights glow against a deep, infinite backdrop, ensuring that complex DLS (Duckworth-Lewis-Stern) predictions and player metrics remain the focal point.

## Colors

This design system utilizes a tiered dark palette to establish depth and hierarchy without relying on heavy borders.

- **Primary (Background):** #0A0E1A. A deep, void-like navy that minimizes eye strain during long data-analysis sessions.
- **Accent (Electric Blue):** #00D2FF. Used for interactive elements, progress bars, and primary CTAs. It represents the "energy" of the live game.
- **Success (Neon Green):** #39FF14. Reserved for positive delta, winning probabilities, and "In-Play" status indicators.
- **Warning/Prediction (Vibrant Orange):** #FF8C00. Specifically used for DLS targets, projected scores, and high-risk weather alerts.
- **Surface:** #161B2D. Applied with 60-80% opacity to create the glassmorphism effect, allowing background gradients or data visualizations to subtly bleed through.

## Typography

The typography strategy balances high-impact broadcasting style with utilitarian data density. 

**Montserrat** is used for headlines and display scores to provide a bold, geometric presence that feels "athletic." **Inter** is used for all functional UI text and data tables, chosen for its exceptional legibility at small sizes. For all numeric data, ensure `tabular-nums` are enabled to allow for easy vertical scanning of player stats and run rates.

## Layout & Spacing

The design system employs a **Fluid Grid** model with a maximum content width of 1440px. The spacing rhythm is strictly based on an 8px base unit to ensure alignment across complex data widgets.

- **Desktop:** 12-column grid with 24px margins. Use 16px gutters for data-heavy tables and 32px gutters for high-level dashboard overviews.
- **Mobile:** 4-column grid with 16px margins. Content cards should span the full width to maximize horizontal real estate for graphs.
- **Vertical Rhythm:** Use 48px or 64px sections to separate distinct match phases (e.g., Live Score vs. DLS Projection).

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Inner Glows** rather than traditional drop shadows.

- **Layer 0 (Background):** The base Dark Navy (#0A0E1A).
- **Layer 1 (Cards):** Surface color (#161B2D) at 70% opacity with a 20px backdrop blur. Apply a 1px white border at 10% opacity to simulate a "glass edge."
- **Layer 2 (Modals/Popovers):** Higher opacity (90%) with a subtle outer glow using the Accent color (#00D2FF) at 15% opacity to indicate focus.
- **Interactive States:** On hover, cards should increase in opacity and the border strength should double to create a tactile "lighting up" effect.

## Shapes

The shape language is **Soft (0.25rem - 0.75rem)**. This provides a professional, "precision-machined" feel that is less playful than fully rounded systems but more modern than sharp-edged brutalism.

- **Primary Buttons & Inputs:** 4px (0.25rem) corner radius for a sharp, technical look.
- **Data Cards:** 8px (0.5rem) corner radius to soften the layout of dense dashboards.
- **Status Pills:** 12px (0.75rem) to differentiate them from functional inputs.

## Components

- **Scoreboard Cards:** Large display typography for the current score. Use a gradient background (Secondary to Primary) at 20% opacity to highlight the active inning.
- **DLS Prediction Slider:** A custom range input using the Warning Orange (#FF8C00). The "thumb" should be a glowing neon dot.
- **Data Tables:** Zebra-striping is forbidden. Instead, use 1px subtle dividers (#FFFFFF at 5% opacity). Header rows must use `label-caps`.
- **Primary Buttons:** Solid Electric Blue (#00D2FF) with white text. Use a slight outer glow on hover.
- **Ghost Buttons:** Transparent background with a 1px Electric Blue border.
- **Status Chips:** Small, high-contrast badges (e.g., "LIVE", "RAIN DELAY"). "LIVE" must use the Success Neon Green with a soft pulse animation.
- **Interactive Graphs:** Line charts should use a 2px stroke of the Accent color with a semi-transparent area fill underneath.