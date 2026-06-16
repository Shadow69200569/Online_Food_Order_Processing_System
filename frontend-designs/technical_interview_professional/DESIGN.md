---
name: Technical Interview Professional
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45474c'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#545f73'
  primary: '#091426'
  on-primary: '#ffffff'
  primary-container: '#1e293b'
  on-primary-container: '#8590a6'
  inverse-primary: '#bcc7de'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#201100'
  on-tertiary: '#ffffff'
  tertiary-container: '#3c2300'
  on-tertiary-container: '#c88000'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e3fb'
  primary-fixed-dim: '#bcc7de'
  on-primary-fixed: '#111c2d'
  on-primary-fixed-variant: '#3c475a'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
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
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin: 32px
  max-width: 1280px
---

## Brand & Style

This design system is engineered for clarity, reliability, and technical proficiency. It targets a professional audience—recruiters, hiring managers, and candidates—who require a friction-less interface during high-stakes evaluations. 

The design style is **Corporate / Modern** with a strong emphasis on **Minimalism**. It prioritizes information density without clutter, using generous whitespace to reduce cognitive load. The emotional response should be one of "calm confidence"—the interface stays out of the way, allowing the technical content and user performance to remain the focal point. Subtle borders and a structured grid communicate a sense of order and institutional trust.

## Colors

The palette is anchored by **Deep Navy (#1E293B)**, used for primary branding, headings, and high-emphasis text to establish authority and trust. 

Functional states are clearly mapped to a semantic logic:
- **Emerald (#10B981)**: Success, completion, and "Passed" states.
- **Amber (#F59E0B)**: Preparation, pending status, or "In-Progress" interviews.
- **Rose (#F43F5E)**: Critical errors, cancellations, or "Failed" requirements.

The background uses a soft Slate (#F8FAFC) to reduce eye strain compared to pure white, while neutral greys are used for borders and secondary metadata to maintain a clean visual hierarchy.

## Typography

**Inter** is the sole typeface for this design system, chosen for its exceptional legibility in technical contexts and its systematic, utilitarian feel. 

- **Headlines**: Use tighter letter-spacing and heavier weights to create a strong visual anchor.
- **Body Text**: Maintain a comfortable 1.5x line height for extended reading of interview questions or feedback.
- **Labels**: Small caps or increased letter spacing should be used for secondary metadata (e.g., timestamps, category tags) to distinguish them from interactive elements.
- **Monospaced Utility**: While not in the primary tokens, any code blocks or technical snippets should default to a system-available mono font (e.g., JetBrains Mono or SF Mono) at `14px`.

## Layout & Spacing

The system utilizes a **Fluid Grid** with a maximum container width of 1280px for desktop. A 12-column system is recommended for complex dashboard views, while a centered 8-column layout should be used for focused interview sessions.

- **Desktop**: 12 columns, 24px gutters, 32px side margins.
- **Tablet**: 8 columns, 16px gutters, 24px side margins.
- **Mobile**: 4 columns, 16px gutters, 16px side margins.

Spacing follows a linear 8px scale. For "Layman-friendly" clarity, use `spacing.lg` (40px) between major sections and `spacing.sm` (16px) for internal component padding.

## Elevation & Depth

To maintain a "Professional/Clean" aesthetic, this design system avoids heavy shadows. Instead, it uses **Low-contrast outlines** and **Tonal layers**.

- **Level 0 (Base)**: Background color (#F8FAFC).
- **Level 1 (Cards/Surface)**: White background with a 1px border (#E2E8F0). No shadow.
- **Level 2 (Dropdowns/Modals)**: White background with a subtle, ultra-diffused shadow (Blur: 12px, Y: 4, Opacity: 0.05, Color: #1E293B). 
- **Active State**: Use a 2px Deep Navy (#1E293B) border to indicate focus or selection.

Depth is communicated primarily through the layering of these surfaces and the use of subtle background shifts rather than physical height.

## Shapes

The shape language is **Soft**. It uses a conservative 0.25rem (4px) base radius to maintain a professional, organized appearance that feels modern but not overly "playful."

- **Buttons & Inputs**: 4px (base roundedness).
- **Cards & Containers**: 8px (`rounded-lg`).
- **Badges & Chips**: 12px (`rounded-xl`) to create a distinct visual pill shape that contrasts with square-ish layout blocks.

## Components

### Buttons
- **Primary**: Deep Navy background, white text. No gradient. Solid state.
- **Secondary**: White background, 1px border (#E2E8F0), Deep Navy text.
- **Ghost**: No background or border, Deep Navy text. Used for less prominent actions.

### Chips & Badges
- Used for status indicators (e.g., "Ready", "In-Progress"). 
- Should use high-contrast text on a low-opacity background of the same semantic color (e.g., Emerald text on 10% opacity Emerald background).

### Input Fields
- 1px Slate-200 border, 12px horizontal padding.
- Focused state: 1px Deep Navy border with a 2px soft outer glow.
- Labels sit above the field in `label-sm` style.

### Steppers
- Use a vertical stepper for interview stages on desktop and a horizontal progress bar for mobile.
- Completed steps: Emerald icon. Active step: Deep Navy circle with a white center.

### Lists
- Clean rows separated by 1px horizontal lines (#F1F5F9).
- Hover state: Subtle background shift to #F8FAFC.
- Use `body-md` for primary list text and `body-sm` (Neutral) for secondary metadata.

### Cards
- White background, 1px Slate-200 border.
- Grouped information should use a 16px internal padding for "Standard" density and 24px for "Focused" content.