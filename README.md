# Gadgor Lighting & Decor — React + Express (No Database)

A modular React + Vite frontend and Node.js + Express API. No MongoDB or other database is used. Each homepage section has its own folder with JSX and CSS, so individual sections can be replaced independently.

## Structure

```text
client/src/sections/
  Navbar/       index.jsx + style.css
  Hero/         index.jsx + style.css
  About/        index.jsx + style.css
  Services/     index.jsx + style.css
  Owners/       index.jsx + style.css
  Portfolio/    index.jsx + style.css
  Process/      index.jsx + style.css
  ServiceArea/  index.jsx + style.css
  Contact/      index.jsx + style.css
  Footer/       index.jsx + style.css
client/src/components/WhatsAppFloat.jsx + whatsapp.css
client/src/lib/site.js              # contact details, address, social links
client/src/lib/api.js               # Express API client
server/src/routes/inquiry.routes.js # validates enquiry and returns WhatsApp URL
server/src/app.js
server/src/server.js
```

## Setup

Requirements: Node.js 18+

1. Extract the ZIP.
2. From project root run `npm run install:all`.
3. Copy `server/.env.example` to `server/.env`.
4. Terminal 1: `npm run dev:server`
5. Terminal 2: `npm run dev:client`
6. Open http://localhost:5173

## Production build

Run `npm run build`, then `npm start`. Express serves the Vite `client/dist` build and `/api` routes from the same Node application.

## Editing a section later

Replace only that section folder's `index.jsx` and `style.css`. Example: `client/src/sections/Hero/`. The global styles are in `client/src/styles.css`; avoid changing them for section-specific work.

## Important content to update

- Owner portrait images in `client/src/sections/Owners/index.jsx` are demo images. Replace `image` URLs with Asim Nazir and Irfan Ahmed's real photos.
- Social URLs in `client/src/lib/site.js` are demo placeholders. Update when social accounts exist.
- Hero slide content and images/videos are in `client/src/sections/Hero/index.jsx`. Current video is `client/public/videos/hero-bg-video.mp4`.
- Business phone, WhatsApp, email, service area and map location are in `client/src/lib/site.js`.
- Gallery demo imagery is configured in `client/src/sections/Portfolio/index.jsx`. Replace with actual portfolio images.

## Enquiry handling

The React enquiry form sends the form payload to Express `POST /api/inquiries`. Express validates it and creates a WhatsApp click-to-chat URL. No data is stored and no database is configured. If the API is unavailable, the frontend falls back to opening WhatsApp directly.

## SEO

Basic title, description, canonical, Open Graph and LocalBusiness JSON-LD are included in `client/index.html`. Update the canonical URL if the production domain changes.
