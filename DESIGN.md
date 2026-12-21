# KisanSaathi Design Guide

Theme: **"Khet meets Haat"** (farm and village market). It should feel warm and familiar to a farmer, and fresh and trustworthy to a city customer.

## Principles

1. **Big text.** Body text is 18px or more. Short labels (menu, badges, second language) can be 15 to 16px.
2. **Icon and word together.** Never use an icon without a label, or a long text without a visual cue.
3. **High contrast.** Text needs a contrast of at least 4.5:1 with its background.
4. **Fast on cheap phones.** Draw with SVG and CSS, not photos. Add no library for decoration.
5. **Respect reduced motion.** All decorative motion stops under `prefers-reduced-motion`, and nothing becomes unreachable.
6. **Honest.** Sample data always has a visible "sample" label.

## Colours

Defined in `frontend/src/index.css` and used as Tailwind classes such as `bg-leaf`.

| Name | Hex | Use |
|---|---|---|
| `cream` | `#FBF7EE` | Page background, text on soil |
| `leaf` | `#2E7D32` | Main actions, Crop Doctor, farmer gain |
| `turmeric` | `#F2A900` | Highlights, Prices, consumer saving |
| `terracotta` | `#C65D3B` | Borders and decoration only |
| `terracotta-dark` | `#A8482A` | Direct Market, any terracotta area with text |
| `soil` | `#4E342E` | Normal text, footer, price board |
| `indigo` | `#283593` | Small accents: selected language, mic, focus ring |
| `rise` / `fall` | `#7BD88F` / `#FF9E8A` | Price arrows, on soil only |

| Text on background | Contrast |
|---|---|
| Soil on cream | 10.6 |
| Indigo on cream | 9.7 |
| White on terracotta-dark | 5.8 |
| Soil on turmeric | 5.6 |
| White on leaf | 5.1 |
| Leaf on cream | 4.8 |

**Do not use:** turmeric text on cream (1.9), white text on turmeric (2.0), or small white text on plain terracotta (4.2).

## Type

- **Baloo 2** (`font-display`): headings, buttons, labels and all bold text.
- **Mukta 400** (`font-body`): body text. Only this weight is loaded, so don't use bold Mukta.
- Both support Devanagari and are served from our own app, not from Google.

## Motifs

All artwork is original SVG.

- **Toran:** leaf and marigold strip under the header (`toran`).
- **Warli dancers:** strip above the footer (`warli-border`).
- **Field at sunrise:** hero illustration with Warli figures, built from circles, triangles and lines.
- **Jute texture:** two faint CSS gradients on the page background.

## Layout

- Design for 360px first, then desktop. The menu is a fixed bottom bar below 1024px and part of the header above it.
- Tap targets are at least 48 × 48px.
- Use `page-width` for content. Let coloured bands run the full width.

## Language

- All text uses i18n keys in `en`, `hi` and `mr`.
- On key text, the selected language is large with a second language below it: English, or Hindi when English is selected (`useSecondLanguage`).
- Give second-language text its own `lang` attribute.

## Motion

- Animate only `transform` and `opacity`, with CSS.
- Put every decorative animation inside the `prefers-reduced-motion: no-preference` block in `index.css`.
- Entrances take 0.5 to 1.4 seconds and run once. Only the swaying crops and the ticker repeat.
- The ticker can be paused by hover, tap or button. With reduced motion it becomes a row to swipe.
