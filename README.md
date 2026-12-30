# PixelForge

Responsive creative agency portfolio built with React 19, TypeScript, Vite, Tailwind CSS 4 and a Vercel serverless contact API.

## Features
- Responsive desktop, tablet and mobile layouts
- Persistent dark/light themes
- Dynamic project filtering
- Contact form with client/server validation and optional webhook delivery
- Lazy-loaded local SVG portfolio illustrations (fictional sample projects)
- Keyboard-accessible navigation, skip link, focus states, reduced-motion support
- Responsive images, local assets, lightweight UI and performance-conscious styling

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite. The dev server provides a demo contact endpoint; it does not send email.

## Build and test
```bash
npm run build
npm test
npm run preview
```

## Deploy to Vercel
1. Push the project to GitHub.
2. Import the repository into Vercel (Vite is auto-detected).
3. Optionally set `CONTACT_WEBHOOK_URL` in Vercel environment variables to a trusted HTTPS webhook that accepts JSON `{name,email,message}`.
4. Deploy. Without a webhook, the contact API returns an explicit demo response and does not send mail.

## Quality checks
Run Lighthouse against the deployed URL and record results. Manually verify Chrome, Firefox, Safari and Edge, keyboard navigation, responsive breakpoints, and contact delivery. These checks are not claimed as completed unless separately run. Project cards use original illustrative SVG placeholders, not client work.
