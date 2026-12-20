# Local Font Setup

The VITANEX Healthcare website is configured to load the locally hosted **Cabinet Grotesk** variable font with zero external CDN requests.

## Active Font

- **Cabinet Grotesk** (`public/fonts/CabinetGrotesk-Variable.woff2`)
  - Source: `CabinetGrotesk_Complete/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2` (Fontshare / Indian Type Foundry)
  - Weights: `100 900` variable range
  - Used as the primary font across headings, body text, navigation, buttons, cards, and UI elements.
  - Fallback: locally bundled `@fontsource/inter`, followed by system sans-serif fonts.
