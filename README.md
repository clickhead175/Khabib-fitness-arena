# Khabib's Fitness Arena

A responsive static fitness equipment storefront for Khabib's Fitness Arena, built with HTML, CSS and vanilla JavaScript.

## Run locally

```powershell
python -m http.server 4173
```

Open `http://localhost:4173`.

## Features

- Product search and category filters
- Product detail dialog
- Persistent local cart
- Quantity controls and WhatsApp order enquiries
- Responsive desktop and mobile navigation
- Contact form that opens a prepared WhatsApp message
- Local optimized product and brand assets

## Deploy to Vercel

Import this repository into Vercel and use the following settings:

- Framework preset: `Other`
- Build command: none
- Output directory: `public`

The included `vercel.json` serves the static HTML, CSS and JavaScript directly.

## Project files

- `index.html` - Page structure and metadata
- `styles.css` - Design system and responsive styles
- `app.js` - Catalogue, cart and interaction logic
- `Logo.png` - Official business mascot
- `public/images/products/` - Required JPG product image assets
- `vercel.json` - Vercel static deployment configuration
