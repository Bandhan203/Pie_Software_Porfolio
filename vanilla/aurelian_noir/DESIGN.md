# Design System Strategy: Luxury Editorial & Cinematic Utility

## 1. Overview & Creative North Star: "The Digital Estate"
This design system is built to evoke the quiet authority of a high-end real estate monograph. Our Creative North Star is **"The Digital Estate"**—a philosophy that treats every screen as a curated architectural space rather than a software interface. 

To break the "template" look, we move away from standard centered containers and rigid symmetry. Instead, we utilize **intentional asymmetry**: large, sprawling serif headlines paired with compact, utilitarian labels. We use "Full-Bleed Cinematics," where high-contrast imagery is layered behind sharp-edged UI elements to create a sense of depth and physical presence. The experience must feel cinematic, slow-paced, and deliberate.

---

## 2. Colors & Materiality
The palette is rooted in deep, matte tones that prioritize eye comfort and a "midnight" luxury feel. We avoid pure whites to maintain a warm, candlelit ambiance.

- **Primary & Secondary:** `primary` (#E6C487) and `primary_container` (#C9A96E) act as our "Champagne" metalwork, used for highlights and critical calls to action.
- **Surface Hierarchy:** The foundation is `surface` (#131313). 
- **The "No-Line" Rule:** While the brand allows for subtle 1px separators in specific editorial contexts, sectioning must primarily be achieved through **Tonal Shifts**. To separate the Hero from a Features section, shift the background from `surface` (#131313) to `surface_container_lowest` (#0E0E0E).
- **Surface Hierarchy & Nesting:** Treat the UI as stacked sheets of fine cardstock.
    - **Layer 0 (Base):** `surface`
    - **Layer 1 (Inset/Content):** `surface_container_low`
    - **Layer 2 (Elevated/Modals):** `surface_container_high`
- **Signature Textures:** For high-impact areas (Hero sections or CTA cards), use a subtle radial gradient from `primary_container` to `surface_container_highest` at 5% opacity to create a "sheen" effect on the matte background.

---

## 3. Typography: The Editorial Scale
We contrast the classicism of **Noto Serif** (as our editorial serif) with the Swiss-style precision of **Inter**.

- **Display & Headline (Noto Serif):** Use `display-lg` and `display-md` for high-impact statements. **Instruction:** Frequently use *Italics* for single words within a headline to emphasize the "Editorial" look. 
- **Body (Inter):** `body-lg` is our workhorse. Keep line heights generous (1.6–1.8) to ensure the text feels "expensive."
- **Labels (Inter Uppercase):** `label-md` and `label-sm` must always be set in all-caps with **0.2em letter spacing**. These act as "architectural markers" for navigation and small metadata.
- **Hierarchy Role:** The serif conveys the "Dream" (Vision, Value), while the sans-serif conveys the "Detail" (Specs, Features, Data).

---

## 4. Elevation & Depth: Tonal Layering
We reject the standard drop-shadow. Depth in this system is atmospheric, not structural.

- **The Layering Principle:** Instead of shadows, use `surface_container_lowest` for recessed areas and `surface_bright` for items that should feel "under the spotlight."
- **Ambient Shadows:** When a floating element (like a dropdown menu) is required, use a shadow with a 60px blur, 0px offset, and 4% opacity using a color derived from `on_surface`.
- **The "Ghost Border" Fallback:** For containment, use the `outline_variant` token at 20% opacity. This creates a "hairline" effect that is felt rather than seen.
- **Glassmorphism:** For navigation bars or overlays, use `surface` at 80% opacity with a 20px backdrop-blur. This ensures the cinematic imagery behind the UI maintains its presence without sacrificing legibility.

---

## 5. Components

### Buttons: The Precision Tool
- **Primary:** Sharp corners (`0px` radius). `on_primary_container` background with `on_primary` text. No shadow.
- **Secondary (Outlined):** 1px border using `outline`. Text in `primary`. Sharp corners.
- **Tertiary:** Text-only, `label-md` style (uppercase, wide tracking) with a 1px `primary` underline that expands on hover.

### Input Fields: Minimalist Frames
- **Styling:** Remove the background entirely. Use a 1px bottom border (`outline_variant`). 
- **States:** On focus, the border transitions to `primary` (#E6C487). Labels use `label-sm` and sit above the field, never as placeholders.

### Cards & Lists: The Negative Space Rule
- **Cards:** Forbid divider lines within cards. Use `spacing-xl` (48px+) between elements to create separation.
- **Separators:** When a separator is required for an editorial list, use `outline_variant` at 0.5pt thickness, spanning only 80% of the container width to feel "hand-aligned."

### Cinematic Image Wrappers
- **Full-Bleed:** Images should touch the edges of the viewport.
- **Overlay:** Every image must have a 20-40% `surface` tint overlay to ensure the `on_surface` (Cream) text remains the focal point.

---

## 6. Do’s and Don’ts

### Do:
- **Embrace the Void:** Use massive margins (120px–200px) between sections. White space is a luxury.
- **Use Asymmetry:** Place a `display-lg` heading on the left and a small `body-md` paragraph on the far right, leaving the center empty.
- **Stick to Sharp Corners:** Keep all `roundedness` tokens at `0px` to maintain a rigid, architectural precision.

### Don’t:
- **No Pill Buttons:** Never use rounded corners or "capsule" shapes. They break the high-end editorial tone.
- **No Vibrant Gradients:** Avoid "web 2.0" or "tech-blue" gradients. All gradients must be subtle, tonal, and monochromatic.
- **No Clutter:** If an element doesn't serve a clear narrative or functional purpose, remove it. Avoid "feature-rich" density in favor of "experience-rich" clarity.
- **No Pure White:** Never use #FFFFFF. It is too harsh for this matte, premium environment. Stick to `on_surface` (#E5E2E1).

---

## 7. Spacing Scale
We use a geometric spacing scale that favors breathing room:
- **Compact:** 12px (Labels, small groupings)
- **Standard:** 24px (Body text to headings)
- **Editorial:** 64px (Component to component)
- **Estate:** 120px - 200px (Section to section)