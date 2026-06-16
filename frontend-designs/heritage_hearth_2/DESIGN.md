---
name: Heritage Hearth
colors:
  surface: '#fff8f6'
  surface-dim: '#dfd9d7'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f2f0'
  surface-container: '#f3ecea'
  surface-container-high: '#ede7e5'
  surface-container-highest: '#e8e1df'
  on-surface: '#1d1b1a'
  on-surface-variant: '#5a403c'
  inverse-surface: '#33302f'
  inverse-on-surface: '#f6efed'
  outline: '#8f706b'
  outline-variant: '#e3beb8'
  surface-tint: '#b52617'
  primary: '#ae2012'
  on-primary: '#ffffff'
  primary-container: '#d13a28'
  on-primary-container: '#fff6f5'
  inverse-primary: '#ffb4a7'
  secondary: '#705a49'
  on-secondary: '#ffffff'
  secondary-container: '#f8dac5'
  on-secondary-container: '#755e4d'
  tertiary: '#5a5a53'
  on-tertiary: '#ffffff'
  tertiary-container: '#73726b'
  on-tertiary-container: '#fbf8ef'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a7'
  on-primary-fixed: '#410100'
  on-primary-fixed-variant: '#920601'
  secondary-fixed: '#fbddc7'
  secondary-fixed-dim: '#dec1ac'
  on-secondary-fixed: '#28180b'
  on-secondary-fixed-variant: '#574333'
  tertiary-fixed: '#e5e2d9'
  tertiary-fixed-dim: '#c9c6be'
  on-tertiary-fixed: '#1c1c17'
  on-tertiary-fixed-variant: '#484741'
  background: '#fff8f6'
  on-background: '#1d1b1a'
  surface-variant: '#e8e1df'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is engineered for the high-stakes environment of professional enterprise food service. It balances the warmth of hospitality with the rigorous precision of an operational tool. The brand personality is grounded, reliable, and "warmly professional"—moving away from cold industrial aesthetics toward a "Modern Heritage" feel.

The visual style blends **Corporate Modern** efficiency with **Tactile** warmth. It utilizes generous whitespace and a clean, structured layout to prioritize "Workflow Visibility," ensuring that kitchen staff and management can assess station status and order flow at a glance. High contrast is mandatory to ensure readability in high-glare kitchen environments and for users with varying levels of digital literacy.

**Core Principle: Workflow Visibility**
Every design decision serves the objective of making the current state of operations undeniable. Critical paths are highlighted through color density, while secondary tasks recede into the neutral cream background.

## Colors

The palette is anchored by a warm, inviting **Heritage Cream (#FFF8F6)** background, which reduces eye strain compared to pure white while maintaining a sense of cleanliness. The **Terracotta Red (#D13A28)** acts as the primary action color, used for critical CTAs and brand moments.

**Status Tokens (Food-Service Aligned):**
- **Success (Garden Green):** Used for "Ready to Serve," "Payment Complete," or "Inventory In-Stock."
- **Warning (Oven Amber):** Used for "Expiring Soon," "Low Stock," or "Approaching Goal Time."
- **Error (Heat Red):** Reserved for "Overdue Orders," "Kitchen Alerts," or "System Failures."
- **Info (Cool Steel):** Used for "Drafts," "Notes," or "General Reference."

All text must maintain a minimum 4.5:1 contrast ratio against the cream background. Secondary elements use a deep **Espresso Brown (#4A3728)** for text to keep the interface feeling warmer than a standard black-on-white palette.

## Typography

The typography system uses **Plus Jakarta Sans** exclusively to maintain a contemporary, geometric clarity that is highly legible on tablets and POS terminals. 

- **Display & Headlines:** Use tighter letter spacing and bold weights to create a strong information hierarchy.
- **Body Text:** Set at a generous 16px default (Body-MD) to ensure staff can read instructions at arm's length.
- **Labels:** Utilize semi-bold and uppercase styles for technical data like timestamps, SKU numbers, or table IDs to distinguish them from editorial content.
- **Numerical Data:** Given the enterprise nature, tabular figures should be used for price points and quantities to ensure vertical alignment in lists and reports.

## Layout & Spacing

The layout utilizes a **Fluid Grid** system with fixed-width constraints for readability on ultra-wide desktop monitors.

- **Grid:** A 12-column system for desktop, 6-column for tablet, and 2-column for mobile.
- **Rhythm:** An 8px base unit governs all dimensions. Elements like "Ticket Cards" in the kitchen view use 24px (MD) spacing to prevent accidental taps and visual clutter.
- **Workflow Zones:** Interfaces are split into "Fixed Global Navigation" (Left), "Dynamic Task Area" (Center), and "Contextual Inspector" (Right). This layout ensures that critical navigation never moves, supporting muscle memory for power users.

## Elevation & Depth

This design system avoids heavy drop shadows in favor of **Tonal Layers** and **Structured Outlines** to maintain a "clean kitchen" aesthetic.

- **Level 0 (Base):** The Heritage Cream (#FFF8F6) surface.
- **Level 1 (Cards/Containers):** Flat surfaces with a 1px solid border (#E6E0D5). No shadow.
- **Level 2 (Interactive/Floating):** Used for active tickets or dropdowns. A subtle, low-opacity terracotta-tinted shadow (Offset 0, 4, 12; Color: #4A3728 with 8% opacity).
- **Active State:** Elements being dragged or high-priority alerts use a 2px Terracotta Red border to signify focus.

## Shapes

The shape language is "Softly Industrial." We use **Rounded (0.5rem)** as the default for all primary containers and buttons. This provides a modern, friendly feel while remaining structured enough for an enterprise application.

- **Standard Buttons & Cards:** 0.5rem (8px) corner radius.
- **Input Fields:** 0.5rem (8px) corner radius.
- **Status Badges & Chips:** 1.5rem (24px) for a "Pill" shape to distinguish them from clickable buttons.

## Components

**Buttons:** 
Primary buttons are solid Terracotta Red with white text. Secondary buttons use a transparent background with a 1px Espresso Brown border. Target areas must be at least 44px in height for touch-compatibility.

**Status Badges:** 
Badges use high-contrast fills for the background (e.g., Garden Green) with white text. They should include a leading icon (e.g., a checkmark for "Ready") to assist colorblind users and reinforce workflow status quickly.

**Kitchen Tickets (Cards):** 
The primary component for Workflow Visibility. Tickets use a white background to pop against the cream page. The header of the ticket changes color based on the time elapsed (Warning/Error states) to alert staff to lagging orders.

**Input Fields:** 
Fields use a subtle #F0EDE4 fill to differentiate from the background. On focus, the border transitions to a 2px Terracotta Red.

**Data Lists:** 
Rows in inventory or order history use zebra-striping with #F9F4F0 for increased scanability. "Action" columns are always pinned to the right side of the screen.