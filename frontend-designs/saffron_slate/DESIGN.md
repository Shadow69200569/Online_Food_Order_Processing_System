---
name: Saffron & Slate
colors:
  surface: '#fbf8ff'
  surface-dim: '#d6d8f6'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f2ff'
  surface-container: '#edecff'
  surface-container-high: '#e6e6ff'
  surface-container-highest: '#dfe0ff'
  on-surface: '#171a30'
  on-surface-variant: '#594138'
  inverse-surface: '#2c2f46'
  inverse-on-surface: '#f0efff'
  outline: '#8d7166'
  outline-variant: '#e1bfb2'
  surface-tint: '#a43d00'
  primary: '#a03b00'
  on-primary: '#ffffff'
  primary-container: '#c94c00'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb597'
  secondary: '#006c53'
  on-secondary: '#ffffff'
  secondary-container: '#91f6d3'
  on-secondary-container: '#007259'
  tertiary: '#755700'
  on-tertiary: '#ffffff'
  tertiary-container: '#936f00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcd'
  primary-fixed-dim: '#ffb597'
  on-primary-fixed: '#360f00'
  on-primary-fixed-variant: '#7d2d00'
  secondary-fixed: '#91f6d3'
  secondary-fixed-dim: '#74d9b7'
  on-secondary-fixed: '#002117'
  on-secondary-fixed-variant: '#00513e'
  tertiary-fixed: '#ffdf9c'
  tertiary-fixed-dim: '#f1c048'
  on-tertiary-fixed: '#251a00'
  on-tertiary-fixed-variant: '#5b4300'
  background: '#fbf8ff'
  on-background: '#171a30'
  surface-variant: '#dfe0ff'
typography:
  display-lg:
    fontFamily: Epilogue
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Epilogue
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Epilogue
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Epilogue
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
The design system transitions from a cold, purely technical aesthetic to a "Professional Culinary Tech" personality. It targets high-performance teams and individuals who value precision but crave warmth and energy. The goal is to evoke the feeling of a high-end, bustling open kitchen: organized, efficient, yet sensory and inviting.

The style is **Corporate Modern with a Tactile edge**. It retains the structural integrity of a technical platform—clean lines, systematic grids—but overlays it with a rich, appetizing color story and soft, glass-like surfaces to reduce cognitive friction and encourage engagement.

## Colors
The palette shifts from sterile slates to a warm, food-inspired foundation.
- **Primary (Saffron Orange):** Used for critical calls-to-action and primary brand moments. It is energetic and triggers appetite and urgency.
- **Secondary (Basil Green):** Used for "Success" states, "Open" statuses, and secondary actions. It provides a fresh, organic contrast to the orange.
- **Tertiary (Golden Yolk):** Used for highlights, warnings, and accents that require attention without the urgency of red.
- **Neutral (Charcoal Umami):** Replaces cold navy with a deep, warm-toned dark grey for text and structural borders, maintaining a professional "Technical" weight.
- **Surface (Cream):** The background is a soft off-white (#FFFBF7) to prevent eye strain and feel more "organic" than pure digital white.

## Typography
Typography creates a balance between editorial flair and technical precision.
- **Headlines (Epilogue):** Chosen for its geometric but distinctive personality. The heavy weights feel bold and appetizing.
- **Body (Hanken Grotesk):** Provides a clean, sharp, and contemporary reading experience. It maintains the "Technical" feel of the system.
- **Labels & Data (JetBrains Mono):** Injects a "developer-centric" monospaced touch for status badges, prices, and technical metadata, ensuring the system feels professional and precise.

## Layout & Spacing
The system utilizes a **12-column fluid grid** with generous internal padding to reflect a premium experience.
- **Desktop:** 12 columns, 24px gutters, 48px side margins.
- **Tablet:** 8 columns, 16px gutters, 24px side margins.
- **Mobile:** 4 columns, 16px gutters, 16px side margins.

Spacing follows a strict 4px/8px base unit. Vertical rhythm is emphasized to create a clear "menu-like" hierarchy, allowing content to breathe and appear high-end.

## Elevation & Depth
The design system uses **Tonal Layers** combined with **Ambient Shadows** to create a sense of organized stacking.
- **Level 0 (Base):** The Cream background (#FFFBF7).
- **Level 1 (Cards):** White surfaces with a very soft, diffused shadow (10% opacity Charcoal Umami) and a subtle 1px border (#2D3047 at 5% opacity).
- **Level 2 (Overlays/Modals):** Glassmorphism effect. Backdrop blur (12px) with a semi-transparent white fill (80% opacity) to maintain the vibrant background colors while focusing the user.
- **Depth Cues:** Rather than heavy shadows, depth is often indicated by slight shifts in saturation—interactive elements become "richer" in color when hovered.

## Shapes
Shapes are intentionally friendly but structured. 
- **Buttons and Inputs:** Use the standard `rounded` (0.5rem) setting to feel modern and accessible.
- **Status Badges:** Utilize `rounded-xl` to create a "pill" effect, making them easily distinguishable from actionable buttons.
- **Imagery:** Large product or food photography should use `rounded-lg` (1rem) to soften the technical layout.

## Components
- **Buttons:** Primary buttons use the Saffron Orange with white text. They feature a subtle "press" animation that reduces elevation. Secondary buttons use a Charcoal Umami outline.
- **Status Badges:** Use JetBrains Mono for text. High-contrast fills (Basil Green for "Ready", Golden Yolk for "Pending") with dark text to ensure maximum readability.
- **Input Fields:** Use a 1px Charcoal Umami border at 20% opacity. Upon focus, the border transitions to Saffron Orange with a soft outer glow.
- **Cards:** White background, 16px rounded corners, and a 24px padding. Cards should feel like "plates" of information—distinct, clean, and beautifully presented.
- **Progress Bars:** Use a "Basil Green" fill against a "Cream" track to indicate completion in a way that feels rewarding and fresh.