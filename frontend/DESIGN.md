# Design System Strategy: The Architectural Atelier

## 1. Overview & Creative North Star
**Creative North Star: "The Living Blueprint"**

This design system rejects the "app-like" rigidity of modern SaaS in favor of an editorial, tactile experience. It treats the viewport not as a software interface, but as an expansive architectural desk—a place where drafting paper, stone samples, and high-end typography coexist. 

The system moves beyond "standard" UI by embracing **intentional asymmetry** and **tonal depth**. We break the "template" look by using exaggerated whitespace (the "Breathability" principle) and overlapping elements that mimic physical layers on a pinboard. This is a workspace that functions as a tool for creation and a gallery for presentation simultaneously.

---

## 2. Colors & Surface Philosophy
The palette is a collection of "material" colors: `surface` is unbleached paper, `secondary` is sun-baked clay, and `primary` is the weight of a graphite pencil.

### The "No-Line" Rule
**Explicit Instruction:** Traditional 1px solid borders are prohibited for sectioning. Structural boundaries must be defined solely through:
1.  **Background Color Shifts:** A `surface-container-low` section sitting on a `surface` background.
2.  **Tonal Transitions:** Using the `surface-container` tiers (Lowest to Highest) to denote nested importance.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- **Base Layer:** `surface` (#fcf9f5) or a subtle drafting grid texture.
- **Mid-Tier (Working Area):** `surface-container-low` (#f6f3ee) to define a primary workspace.
- **Top-Tier (Floating Tools/Modals):** `surface-container-lowest` (#ffffff) to provide the highest contrast against the warm neutrals.

### Glass & Gradient Rule
To achieve a "Premium" feel, use **Glassmorphism** for floating utility bars or temporary overlays.
- **Token:** `surface-container-low` at 80% opacity with a `20px` backdrop-blur.
- **Signature Gradients:** For high-impact areas (Hero sections or CTAs), use a subtle radial gradient transitioning from `primary` (#5f5e5e) to `primary-dim` (#535252). This adds "soul" and prevents the flat, digital look of standard buttons.

---

## 3. Typography: The Editorial Voice
Our typography establishes an authoritative, calm hierarchy by pairing a sophisticated Serif (`newsreader`) with a functional Sans-Serif (`manrope`).

*   **Display & Headlines (Newsreader):** Use `display-lg` and `headline-md` for project titles and major section headers. The serif reflects architectural history and editorial prestige. Use tight letter-spacing (-0.02em) for a custom, typeset look.
*   **Body & UI (Manrope):** Use `body-lg` for descriptions and `label-md` for functional UI. Manrope provides the precision of a technical drawing but with modern warmth.
*   **Contrast:** Always use `on-surface` (#32332d) for maximum legibility against the stone and paper backgrounds. Avoid pure black; the "Charcoal" tone feels more organic and intentional.

---

## 4. Elevation & Depth: Tonal Layering
We do not use drop shadows to solve poor contrast. We use depth to tell a story of physical stacking.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. The `0.5rem` difference in hex value is enough to create a "soft lift" that feels architectural rather than digital.
*   **Ambient Shadows:** If a floating effect is required (e.g., a project preview), use a "Soft Ambient" shadow:
    *   *Blur:* 40px | *Opacity:* 4-6% | *Color:* Tonal match to `on-surface` (#32332d).
*   **The "Ghost Border" Fallback:** If accessibility requires a container edge, use `outline-variant` (#b3b2ab) at **15% opacity**. Never use 100% opaque lines.
*   **Fillet Geometry:** Adhere strictly to the **XL Radius (3rem)** for main containers and **MD Radius (1.5rem)** for internal cards. This "Soft Fillet" removes the aggression of sharp corners, reinforcing the "Quiet" aesthetic.

---

## 5. Components: The Refined Toolkit

### Buttons: The Tactile Interaction
- **Primary:** Filled with `primary` (#5f5e5e). Use `rounded-full` (9999px) for a "stone" feel.
- **Secondary:** `surface-container-high` background with `on-surface` text. No border.
- **State Change:** On hover, shift background to `primary-dim` or apply a subtle scale (0.98).

### Input Fields & Text Areas
- **Styling:** Use a `surface-variant` background with a `3rem` (XL) corner radius for search/short inputs. 
- **Focus:** No "glow." Simply transition the `outline-variant` to `primary` at 40% opacity.
- **Error:** Use `error` (#9e422c) sparingly as a fine label, never as a large destructive block.

### Lists & Cards: The Presentation Board
- **Rule:** **Strictly forbid divider lines.** 
- **Separation:** Use `spacing-8` (2.75rem) of vertical whitespace or a subtle background shift between items. 
- **Image Cards:** Use `rounded-lg` (2rem) for images. Images should feel like photos pinned to a board.

### Signature Component: The "Drafting Overlay"
A specialized utility for this system: a floating, semi-transparent `surface-container-lowest` panel with a `backdrop-blur` that houses "View Mode" toggles, utilizing `spacing-3` for internal padding and `rounded-xl` geometry.

---

## 6. Do’s and Don’ts

### Do
*   **Do** prioritize whitespace over content density. If in doubt, increase the spacing from `8` to `12`.
*   **Do** use asymmetrical layouts. A text block on the left and a large image offset to the right creates an editorial rhythm.
*   **Do** use the `tertiary` (#8d4f33 - Muted Clay) for very specific "Call to Action" accents, like a "Submit Proposal" button.

### Don't
*   **Don't** use sidebar-heavy navigation. Use a top-anchored, floating navigation bar or a "hamburger" menu that opens into a full-screen "Paper" overlay.
*   **Don't** use pure white backgrounds unless it is for the `surface-container-lowest` "Paper" card.
*   **Don't** use standard "Material Design" shadows. They are too aggressive for this "Quiet" atmosphere.
*   **Don't** use rigid, 12-column bootstrap-style grids. Use a flexible grid that allows for wide margins (15-20% on each side).