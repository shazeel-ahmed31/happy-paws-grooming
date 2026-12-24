# Happy Paws

## Run locally (Node 18+)
    npm install
    npm run dev      # http://localhost:5173
    npm run build
    npm run preview

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New > Project, import the repository.
3. Framework preset Vite, build `npm run build`, output `dist`. Deploy.

## Before launch
- `src/data.ts`: name, year, phone, WhatsApp number, email, address, hours, prices, photos, reviews.
- `src/components/About.tsx`: the statistics are placeholders.
- `src/components/Gallery.tsx`: add real before/after photos.
- `src/components/Footer.tsx`: social links; replace the map box with your Google Maps embed iframe.
- Real bookings: set `VITE_BOOKING_API_URL` (receives a JSON POST) in Vercel.
- Photos load from Unsplash; check each one and swap in your own. A paw graphic shows if one fails.

