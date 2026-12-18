# Raul's Tuckpointing and Masonry — Website Package

Standalone 4-page bilingual (EN | ES) static website built for **Raul's Tuckpointing and Masonry** (Greater St. Louis, MO). Zero external dependencies, zero build steps, and ready for **Cloudflare Pages Direct Upload**.

## Files Included (at Zip Root)
- `index.html` — Home (architectural hero, proof bar, 5 services, 4 Before & After pairs, 4-step process, homeowner guarantees, CTA band)
- `services.html` — All 5 services with real project photography (Tuckpointing, Chimney Repair & Rebuild with no-sweeps note, Masonry/Brick/Patio/Stone Veneer, Acid Wash & Power Washing, Waterproofing Add-On)
- `about.html` — Story, Raul & Jessica, Mission, Vision, 6 Core Values, Job-Site Standards, Why Homeowners Choose Us
- `contact.html` — Direct click-to-call Office `(314) 556-0613`, Mobile `(314) 556-0361`, Email `raulstuckpointing@gmail.com`, Hours, Service Area, validated Quote Form, 8-question FAQ
- `css/styles.css` — 60-30-10 editorial theme (Deep Navy `#1B2A4A`, White/Light Gray `#FFFFFF` / `#F4F5F7`, Muted Brick Red `#A62B2B`)
- `js/i18n.js` — All English & Spanish copy
- `js/main.js` — Language toggle (`localStorage`), mobile navigation, FAQ accordion, form validation
- `images/` — 16 web-optimized JPEG project photos (all under 300 KB each, well within Cloudflare Pages' 25 MiB per-file limit)

## Preview Locally
1. Unzip `rauls-tuckpointing-website.zip` into a folder and double-click `index.html`, **or**
2. Run `python3 -m http.server 8000` inside the folder and open `http://localhost:8000`.

## Deploying to Cloudflare Pages (Direct Upload)
`index.html` and all asset folders (`css/`, `js/`, `images/`) are placed **directly at the root of the zip**:
1. Go to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Upload `rauls-tuckpointing-website.zip` directly (or drag and drop the unzipped folder).
3. No build command or output directory configuration is needed.

## Before Going Live
- **Connect the Quote Form:** The form on `contact.html` currently validates inputs and displays a local preview confirmation. Connect it to Formspree, Web3Forms, or a Cloudflare Pages Function to forward leads to `raulstuckpointing@gmail.com`.
- **Swap Final Logo (Optional):** Replace the inline `<svg class="logo-mark">` in each HTML file's header/footer once the final logo file is selected.
