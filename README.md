# Whiskey Luxury Hotel

A front-end-only luxury boutique hotel concept built with React, Vite, Tailwind CSS, Framer Motion, React Router, and local royalty-free photography.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4173/` when using the included validation command, or use the URL printed by Vite.

Production check:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

- `src/components/` - reusable navigation, menu, footer, accessibility, room, gallery, animation, and CTA components.
- `src/pages/` - all requested route-level pages.
- `src/data/content.js` - room, offer, highlight, gallery, and contact placeholder content.
- `src/styles.css` - the full design system, exact CSS-variable palette, responsive layouts, and reduced-motion rules.
- `public/images/` - local placeholder photography; replace these files while retaining names, or update paths in `content.js`.
- `output/playwright/` - generated browser-validation helpers and artifacts.

## Palette

The user-selected prompt palette lives at the top of `src/styles.css`:

- Cream: `#F7F4EE`
- Charcoal: `#1E1C1A`
- Accent gold: `#E8C13B`
- Olive: `#5C6B4A`
- Muted brown: `#8A7D6C`

Changing those five variables updates the complete theme. The footer tone is derived only from cream and muted brown with `color-mix()`.

## Replace before publishing

Search for square-bracket placeholders such as `[FAMILY / OWNERSHIP NAME]`, `[STREET ADDRESS]`, `[DESTINATION]`, and `[VAT / REGISTRATION NUMBER]`. All current room rates, packages, contact details, property descriptions, and amenities are fictional examples and must be replaced with verified hotel information.

The enquiry and newsletter forms deliberately do not send or store data. The booking buttons lead to the honest demonstration enquiry screen. Connect a real form service and booking engine, add production privacy text, and configure the host with an SPA fallback before publishing.

## Photography

The project contains locally downloaded Unsplash placeholder images so layouts work without fragile remote image URLs. Replace them with licensed property photography before launch. Source photo pages include:

- https://unsplash.com/photos/1506744038136-46273834b3fb
- https://unsplash.com/photos/1566073771259-6a8506099945
- https://unsplash.com/photos/1414235077428-338989a2e8c0
- https://unsplash.com/photos/1470770841072-f978cf4d019e
- https://unsplash.com/photos/1416879595882-3373a0480b5b
- https://unsplash.com/photos/1600210492486-724fe5c67fb0
- https://unsplash.com/photos/1550966871-3ed3cdb5ed0c
- https://unsplash.com/photos/1540555700478-4be289fbecef
- https://unsplash.com/photos/1551632811-561732d1e306
- https://unsplash.com/photos/1618773928121-c32242e63f39
- https://unsplash.com/photos/1582719478250-c89cae4dc85b
- https://unsplash.com/photos/1590490360182-c33d57733427
- https://unsplash.com/photos/1578683010236-d716f9a3f461
- https://unsplash.com/photos/1611892440504-42a792e24d32
- https://unsplash.com/photos/1564501049412-61c2a3083791
- https://unsplash.com/photos/1566665797739-1674de7a421a
- https://unsplash.com/photos/1631049307264-da0ec9d70304
- https://unsplash.com/photos/1510812431401-41d2bd2722f3
- https://unsplash.com/photos/1547592180-85f173990554
- https://unsplash.com/photos/1573843981267-be1999ff37cd
- https://unsplash.com/photos/1596178060810-72f53ce9a65c
- https://unsplash.com/photos/1500530855697-b586d89ba3ee
- https://unsplash.com/photos/1529156069898-49953e39b3ac
- https://unsplash.com/photos/1497250681960-ef046c08a56e
- https://unsplash.com/photos/1542314831-068cd1dbfeeb
- https://unsplash.com/photos/1445019980597-93fa8acb246c
- https://unsplash.com/photos/1591088398332-8a7791972843
- https://unsplash.com/photos/1559339352-11d035aa65de
- https://unsplash.com/photos/1549465220-1a8b9238cd48

Review the current Unsplash License and attribution guidance before commercial publication.

## Routes

`/`, `/rooms`, `/rooms/:slug`, `/offers`, `/highlights/:slug`, `/pictures`, `/contact`, `/vouchers`, `/imprint`, `/privacy`, `/sitemap`, and `/accessibility`.
