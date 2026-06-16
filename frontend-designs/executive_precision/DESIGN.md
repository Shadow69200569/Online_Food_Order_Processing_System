---
name: Executive Precision
colors:
  surface: '#faf8ff'
  surface-dim: '#d9d9e5'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fe'
  surface-container: '#ededf9'
  surface-container-high: '#e7e7f3'
  surface-container-highest: '#e1e2ed'
  on-surface: '#191b23'
  on-surface-variant: '#434655'
  inverse-surface: '#2e3039'
  inverse-on-surface: '#f0f0fb'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006591'
  on-secondary: '#ffffff'
  secondary-container: '#39b8fd'
  on-secondary-container: '#004666'
  tertiary: '#943700'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc4800'
  on-tertiary-container: '#ffede6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#faf8ff'
  on-background: '#191b23'
  surface-variant: '#e1e2ed'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: '0'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  stack-xl: 48px
---

## Brand & Style
The design system is engineered for high-performance enterprise SaaS environments, drawing inspiration from the clarity of Linear and the refinement of Stripe. It targets professional users who require speed, density without clutter, and a sense of absolute reliability. 

The visual style is **Corporate Modern with a Minimalist lean**. It prioritizes functional aesthetics through generous whitespace, a strictly governed color hierarchy, and subtle depth. The emotional response is one of "calm productivity"—reducing cognitive load while providing clear signifiers for action and status.

## Colors
This design system utilizes a sophisticated cool-toned palette. The primary background (#F8FAFC) creates a soft canvas that allows white surface cards to "pop" with minimal effort. 

**Functional Color Application:**
- **Primary Accent:** Used for the main "North Star" actions and active navigation states.
- **Secondary Accent:** Used for illustrative icons, secondary badges, or supporting data visualizations.
- **Status Semantic Palette:** 
    - **Blue (#2563EB):** PLACED.
    - **Amber (#F59E0B):** PAYMENT_PROCESSING.
    - **Green (#22C55E):** PAYMENT_SUCCESS, DELIVERED.
    - **Red (#EF4444):** PAYMENT_FAILED, CANCELLED.
    - **Purple (#A855F7):** KITCHEN_PREPARATION.
    - **Cyan (#06B6D4):** FOOD_READY.
    - **Orange (#F97316):** OUT_FOR_DELIVERY.

## Typography
Inter is used exclusively to maintain a systematic, utilitarian aesthetic. It is highly legible at small sizes, which is critical for data-heavy dashboards.

**Hierarchy Rules:**
- Use **Display-LG** only for marketing hero sections or empty state headers.
- **Headline-SM** and **Body-MD** are the workhorses of the dashboard.
- Labels use a medium-to-semibold weight to differentiate them from body text, often used in navigation or as table headers.
- Reduce letter-spacing slightly on headlines to create a "tight," premium feel.

## Layout & Spacing
The design system employs a **Fluid Grid** with a fixed maximum width for content containers. A strictly enforced 4px base unit ensures consistent vertical rhythm.

- **Breakpoints:** Mobile (under 768px), Tablet (768px - 1024px), Desktop (1024px+).
- **Margins:** Desktop views use a 32px side margin to allow the UI to breathe. 
- **Internal Spacing:** Components use a 16px (stack-md) default padding. Card-to-card spacing should be 24px (stack-lg) to emphasize the separation of data modules.

## Elevation & Depth
Depth is conveyed through **Ambient Shadows** and **Tonal Layers**. We avoid heavy borders in favor of soft shadows that lift elements off the slate-colored background.

- **Level 0 (Floor):** #F8FAFC. No shadow.
- **Level 1 (Cards/Surface):** #FFFFFF. Shadow: `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`. Used for the main dashboard content.
- **Level 2 (Dropdowns/Modals):** #FFFFFF. Shadow: `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`.
- **Level 3 (Active Toasts):** #FFFFFF. Shadow: `0 20px 25px -5px rgb(0 0 0 / 0.1)`.

Minimal 1px borders in #E2E8F0 are used only when elements of the same color overlap (e.g., a white input field inside a white card).

## Shapes
A consistent radius of **12px (0.75rem)** is applied to all primary containers and buttons. This "Rounded" approach softens the professional aesthetic, making the enterprise software feel more modern and approachable.

- **Buttons & Inputs:** 12px.
- **Cards:** 12px.
- **Inner Elements (Chips/Badges):** Use a smaller 6px radius or full pill-shape to provide visual contrast against the parent containers.

## Components
- **Buttons:** Primary buttons use the #2563EB background with white text. Secondary buttons use a white background with a subtle #E2E8F0 border and #0F172A text. Height should be a standard 40px for desktop.
- **Status Chips:** These use a "subtle fill" approach: a 10% opacity background of the status color with 100% opacity text of the same color. 12px font size, semibold.
- **Input Fields:** 12px roundedness, 1px border (#E2E8F0). On focus, use a 2px ring of #2563EB with a 20% opacity.
- **Cards:** White background, 12px radius, Level 1 shadow. 24px internal padding.
- **Lists/Tables:** Rows should have a subtle hover state (#F8FAFC). Borders only between rows, not columns, to maintain horizontal flow.
- **Data Visualizations:** Use the status colors for consistency—e.g., an "Orders" chart should use the Blue (#2563EB) assigned to the PLACED status.