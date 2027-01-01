# Microbits Solutions — Next.js redesign

A responsive corporate website redesign based on the publicly visible content of https://microbits.in/.

## Stack
- Next.js 16.5.3 App Router
- React 19
- TypeScript
- Custom responsive CSS, CSS motion and IntersectionObserver reveals
- Nodemailer-powered contact API (SMTP configuration required)

## Run locally
```bash
npm install
copy .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Contact form setup
Set the SMTP variables in `.env.local` using credentials from your mail provider:
- `SMTP_HOST`
- `SMTP_PORT` (usually 587)
- `SMTP_SECURE` (`true` for implicit TLS, otherwise `false`)
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO` (default destination: `info@microbits.in`)
- `CONTACT_FROM` (a sender address permitted by your SMTP provider)

The form validates input in the browser and API route. Without SMTP configuration, the API responds with a clear setup message and the page shows the direct email/phone details. Do not commit `.env.local`.

## Production
```bash
npm run build
npm start
```
Deploy to a Node.js hosting environment that supports Next.js App Router and Route Handlers. This project is not a static export because the contact form uses a server API route.

## Important content note
The redesign keeps the services, business positioning, phone and email visible on the source website. It does not invent partner logos, certifications, client names, awards, testimonials, office addresses or performance statistics. Add verified partner brand names/logos and any additional company details only after confirmation from Microbits.
