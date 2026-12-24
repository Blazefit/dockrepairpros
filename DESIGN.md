# Dock Repair Pros: Design

The current look is the standard. Do not restyle it unless asked. Styles live in `src/css/style.css`. The `colors` in `site.config.json` override its `:root` values, so change brand colors there.

## Current look

- **Color:** white pages, pale green-gray sections (`#f3f7f5`), deep blue-green ink (`#123845`) and dark bands (`#0c2834`). Dock green (`#1f5c4a`) is the accent for links, icons and call buttons.
- **Gold (`#ffca53`):** a reserved signal for search, Get featured and paid placement. Do not use it as general decoration.
- **Type:** self-hosted DM Sans, 400 and 700 only. Large, tight headings and 1rem body text at 1.6 line height.
- **Shape:** 1rem panels, 1.125rem cards, .625rem buttons, thin borders and light shadows.
- **Imagery:** a real dock photo behind the home hero, a faint contour-line pattern, and drawn service illustrations.
- **Icons:** the line icons in `src/_includes/icons.njk`.
- **Layout:** 74rem maximum width. On phones, a bottom bar holds the main actions and hides while the matching control is on screen.

## UI rules

- Build from proven library components (shadcn/ui, BE UI, Rare UI, or their plain HTML ports) and re-skin every default token to the style above. This site has no React, so use the HTML ports. Reuse existing classes and macros first.
- Never ship the generic AI look. Banned by default: more than one accent color, grids of identical cards, a hero with two side-by-side buttons, purple-to-blue gradients, emoji as icons, "New" sparkle pills.
- The home hero has one job: search. Keep it to one search box.
- Keep visible focus rings, 2.75rem minimum button height, labels on every field, and reduced-motion support.
- Check at 390px first. Nothing may scroll the page sideways.
- Pages must be readable without JavaScript.

## Copy rules

- Plain, short and specific. Sentence case for headings and buttons. No hype or filler.
- Never use an em dash, or an en dash as a dash. Use a comma, colon, parentheses or two sentences.
- Use the name Dock Repair Pros. No Blaze branding.
- Say what the data shows: "lists dock repair", not "expert in dock repair".
- License wording is exact: "FL license verified", with type, number and check date on the listing page.
- Label examples as previews. Take counts from the build, never from memory.
