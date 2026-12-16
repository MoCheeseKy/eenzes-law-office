# Eenzes Law Office — website

One-page company website for **Eenzes Law Office** (Medan, Indonesia).
Built with React 19, Vite, Tailwind CSS v4, shadcn/ui and GSAP.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve dist/ locally
npm run lint
```

Add `-- --host` to `npm run dev` to open it from a phone on the same Wi-Fi.

## Where things live

| What | File |
|---|---|
| All text, contact details, clients, team bios | `src/lib/site-content.js` |
| Sections (Hero, About, Expertise, Clients, Team, Contact…) | `src/components/site/` |
| Section order, hidden sections (Insights) | `src/App.jsx` |
| Colours, fonts, shared styles | `src/index.css` |
| Animations, smooth in-page scrolling | `src/lib/motion.js` |
| Photos, logos, favicon, link-preview image | `public/` |
| Site address used in link previews | `index.html` (the `og:` and `canonical` tags) |

## How things work

- **Contact form** has no server: it turns the request into a WhatsApp message
  to the office number in `site-content.js`. Nothing is sent until the visitor
  presses Send in WhatsApp.
- **Team spotlight** moves to the next lawyer every 10 seconds and pauses while
  the visitor hovers, uses the keyboard there, or has a profile open.
- **Insights** is hidden until the firm has real articles. Re-add `<Insights />`
  in `App.jsx` and set the Contact index back to `"06"` in `site-content.js`.
- Visitors with "reduce motion" switched on get plain fades instead of movement.

## Before going live

1. Live domain: **eenzeslaw.com** (registered at Rumahweb, renews every December).
   If it ever changes, update the `og:` and `canonical` tags in `index.html`.
2. Deploy `dist/` (for example Cloudflare Pages: build command `npm run build`,
   output folder `dist`).
3. Share the link in WhatsApp once to check the preview card shows.
