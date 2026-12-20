# Local Fontshare Fonts Setup

The VITANEX Healthcare website is configured to load locally hosted Fontshare variable fonts with zero external CDN requests.

Download these two free font families from Fontshare and place the `.woff2` files into this folder (`public/fonts/`):

1. **Clash Grotesk** (Display & Headings)
   - Official page: https://www.fontshare.com/fonts/clash-grotesk
   - Copy the variable font file here as:
     `public/fonts/ClashGrotesk-Variable.woff2`

2. **Satoshi** (Body Copy & UI)
   - Official page: https://www.fontshare.com/fonts/satoshi
   - Copy the variable font file here as:
     `public/fonts/Satoshi-Variable.woff2`

Once added, the site will automatically render **Clash Grotesk** for all headings/display text and **Satoshi** for all body/UI copy. Until those files are added, the app gracefully falls back to locally bundled `@fontsource/inter`.
