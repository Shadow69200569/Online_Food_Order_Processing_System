---
name: Heritage Hearth
colors:
  surface: '#fff8f6'
  surface-dim: '#e1d8d6'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2ef'
  surface-container: '#f5ecea'
  surface-container-high: '#efe6e4'
  surface-container-highest: '#eae1de'
  on-surface: '#1f1b1a'
  on-surface-variant: '#5a403c'
  inverse-surface: '#342f2e'
  inverse-on-surface: '#f8efed'
  outline: '#8f706b'
  outline-variant: '#e3beb8'
  surface-tint: '#b52617'
  primary: '#ae2012'
  on-primary: '#ffffff'
  primary-container: '#d13a28'
  on-primary-container: '#fff6f5'
  inverse-primary: '#ffb4a7'
  secondary: '#605e5b'
  on-secondary: '#ffffff'
  secondary-container: '#e6e2dd'
  on-secondary-container: '#666460'
  tertiary: '#74504e'
  on-tertiary: '#ffffff'
  tertiary-container: '#8e6865'
  on-tertiary-container: '#fff6f5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a7'
  on-primary-fixed: '#410100'
  on-primary-fixed-variant: '#920601'
  secondary-fixed: '#e6e2dd'
  secondary-fixed-dim: '#c9c6c1'
  on-secondary-fixed: '#1c1c19'
  on-secondary-fixed-variant: '#484743'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#eabcb8'
  on-tertiary-fixed: '#2e1413'
  on-tertiary-fixed-variant: '#5f3e3c'
  background: '#fff8f6'
  on-background: '#1f1b1a'
  surface-variant: '#eae1de'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.03em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin: 24px
  gutter: 16px
  section-gap: 48px
  item-gap: 12px
---

## Brand & Style

This design system is built around a "Delicious & Warm" narrative, moving away from sterile utility toward a high-end, consumer-centric culinary experience. The target audience is the modern epicurean who values quality and comfort. 

The aesthetic blends **Minimalism** with **Tactile** warmth. It avoids the coldness of SaaS platforms by using organic tones and generous whitespace. The UI should evoke the feeling of a printed menu at a boutique bistro—clean, sophisticated, yet deeply inviting. Every interaction should feel "appetizing," utilizing high-contrast accents and soft, layered surfaces to create a sense of physical presence and quality.

## Colors

The palette is anchored by **Deep Terracotta** (#D13A28), a primary color chosen to stimulate appetite and convey craft. This is supported by a **Warm Cream** (#F9F5F0) background, which replaces standard whites to provide a softer, more premium parchment-like feel.

- **Primary:** Deep Terracotta. Used for primary actions, price points, and brand highlights.
- **Secondary (Background):** Warm Cream. The base for all screens, providing a welcoming, low-fatigue environment.
- **Tertiary (Accents):** Cacao Brown (#4A2C2A). Used for icons and secondary text to maintain warmth without the harshness of true black.
- **Neutral:** Charcoal Ember (#211D1C). Reserved for high-contrast headlines to ensure maximum legibility.
- **Success:** Pesto Green (#4C7031). A natural, muted green that fits the food theme.

## Typography

The typography strategy pairs **Plus Jakarta Sans** for headlines with **Be Vietnam Pro** for body text. 

Plus Jakarta Sans provides a soft, rounded geometry that feels approachable and modern, perfect for naming dishes and restaurants. Be Vietnam Pro is used for descriptive text and UI labels, offering a contemporary, slightly warm humanist touch that maintains high readability at smaller scales. Headlines should use tighter letter spacing and heavier weights to create a "bold" editorial look similar to high-end lifestyle magazines.

## Layout & Spacing

This design system utilizes a **Fluid Grid** model centered on an 8px base unit. 

- **Mobile:** 4-column layout with 24px side margins. High density is avoided; use generous vertical padding to let food photography breathe.
- **Desktop:** 12-column centered layout with a max-width of 1280px. 
- **Spacing Rhythm:** Use "Section Gaps" (48px+) to clearly separate different categories (e.g., "Featured" vs "All Restaurants"). Horizontal scrolling "shelves" should be used for item carousels to maintain a focused, browse-heavy experience rather than a vertical list-style dashboard.

## Elevation & Depth

To avoid a "flat" or "utility" feel, the design system employs **Tonal Layers** and **Ambient Shadows**.

Depth is created by stacking elements. The main background is the Warm Cream base. Cards and interactive elements use a pure white background to "pop" forward, supported by very soft, diffused shadows tinted with the primary terracotta color (e.g., 4% opacity of #D13A28). This creates a glowing, warm lift rather than a gray, dusty shadow. Surfaces should feel soft and touchable, like physical menus or ceramic plates.

## Shapes

The shape language is **Rounded**, moving away from sharp edges to reinforce the "soft and approachable" brand pillars. 

- Standard components (buttons, input fields) use a 0.5rem (8px) radius.
- Imagery and major containers (product cards) use a `rounded-xl` (1.5rem/24px) radius to create a friendly, "bubbly" aesthetic that feels premium.
- Circular shapes are reserved for profile pictures and status badges (e.g., calorie counts or price tiers) to provide visual variety.

## Components

- **Buttons:** Primary buttons use the Deep Terracotta background with White text. They should have a subtle 2px bottom "border-shadow" in a darker shade to feel tactile and pressable.
- **Cards:** Food cards are the hero. Use the `rounded-xl` shape. The image should occupy the top 60% of the card, with a slight "overhang" or bleed effect. Information is presented in the bottom 40% using the Warm Cream background.
- **Chips:** Used for food categories (e.g., "Vegan," "Spicy"). These should use the Tertiary Cacao Brown at low opacity (10%) with dark text to remain subtle.
- **Lists:** Never use dividers. Instead, use vertical spacing and subtle shifts in background tone to separate items.
- **Input Fields:** Search bars should be prominent, with a 1px border in a light clay color and a soft interior shadow to look "inset."
- **Add-to-Cart:** Floating action buttons (FABs) or persistent bottom bars should use high-contrast Terracotta to remain the primary focal point of the viewport.