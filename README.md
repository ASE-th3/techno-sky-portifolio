# Techno Sky Solutions website

Next.js (App Router), TypeScript, Tailwind CSS 4, GSAP, Motion and Lenis.

    npm install
    npm run dev      # http://localhost:3000 (Arabic), /en (English)
    npm run build && npm start

Before deploying, set `NEXT_PUBLIC_SITE_URL` (see `.env.example`).

## Where to change things

- Company name, phone, email, WhatsApp: `src/data/company.ts`
- Page text in both languages: `src/data/content.ts`
- Services, contract options and reasons: `src/data/services.ts`, `src/data/highlights.ts`
- Colours and fonts: `src/app/globals.css`, `src/lib/fonts.ts`
- Photos: `public/images`

## Contact form

No mail backend is connected. The form validates the message, then opens it in
WhatsApp or the visitor's mail app, and says so. To send directly, post the values
to an API route from `onSubmit` in `src/components/sections/ContactForm.tsx`.
