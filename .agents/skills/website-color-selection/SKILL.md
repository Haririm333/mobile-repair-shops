---
name: website-color-selection
description: Choose and apply a colour palette that suits a website's business type, audience and mood, with contrast checks and CSS tokens. Use when starting or restyling any website or demo, or when the user mentions colours, palette, theme, branding, dark mode or readability, even if they do not ask for a palette.
---

# Website colour selection

## 1. Gather
Find the business type, audience, mood (calm, bold, premium, playful) and existing brand or logo colours. Infer from the request; ask one question only if the business type is unknown.

## 2. Choose
- **Brand colours exist:** keep them. Derive the missing dark, accent and light roles from them.
- **No brand:** read `references/palettes.md`, find the business type and pick by mood.
- Offer one recommendation and one alternative, each with a one-line reason.
- Colour meaning depends on culture and market, so treat mood labels as a starting point.
- For several demos, vary the palettes so they do not look like one template.

## 3. Assign roles
| Token | Light theme | Dark theme |
|---|---|---|
| Page background | light | dark |
| Main text | dark | light |
| Primary button | dark fill, light text | accent fill, dark text |
| Highlight, icons, badges | accent (large areas only) | accent |

Use roughly 60% main, 30% second, 10% accent: in a light theme that is light, dark, accent. In a dark theme it is dark, light, accent.

## 4. Extend
Three colours are not enough. Add:
- surface: mix light with 5% dark
- border (decorative): mix light with 15% dark
- muted text: mix light with 70% dark, then check contrast
- input border and focus ring: dark on light, accent or light on dark
- hover: mix the button fill with 12% of its text colour
- separate success, warning and error colours, always paired with an icon or words

## 5. Check contrast
Run `node scripts/contrast.mjs "#dark" "#accent" "#light"`.
- Body text: at least 4.5:1
- Large text (24 px, or 18.66 px bold) and needed icons or control borders: at least 3:1
- Below 3:1: decoration only

If a pair fails, adjust lightness, not hue, and run the check again. Test muted text, hover states and text over images or 3D scenes too.

## 6. Apply
Define tokens once and use only tokens in components.

```css
:root {
  --dark: #2C1A12;
  --accent: #D99B5F;
  --light: #F7EBDD;
  --bg: var(--light);
  --text: var(--dark);
  --surface: color-mix(in srgb, var(--light) 95%, var(--dark));
  --border: color-mix(in srgb, var(--light) 85%, var(--dark));
  --muted: color-mix(in srgb, var(--light) 30%, var(--dark));
}
```

Tailwind 4:

```css
@theme inline {
  --color-bg: var(--bg);
  --color-text: var(--text);
  --color-accent: var(--accent);
  --color-surface: var(--surface);
}
```

In Three.js or React Three Fiber, use the accent for a rim light, material detail or particles. Keep the main light near white so product colours stay true.

## 7. Report
State the palette name, the three hex codes, where each is used, the contrast results and anything that failed.
