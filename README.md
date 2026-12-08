# Flyamor Travel Solutions

A premium, English-language travel and visa assistance website for the Indian market.

## Stack
- Next.js App Router
- React and TypeScript
- Custom responsive CSS
- Lucide icons

## Run locally
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before production launch
- Add verified business phone, email, address and WhatsApp details.
- Connect the enquiry form to a verified endpoint or Supabase.
- Add an authenticated admin dashboard and database policies.
- Verify visa information, package availability, prices and all business claims.
- Replace illustrative destination imagery with licensed brand assets.
- Configure the production domain and deploy on Vercel.

The current enquiry form is intentionally disabled until a real, verified submission endpoint is configured. No customer data is currently collected or stored.

## Vercel
This repository is a Next.js App Router project. Set the Vercel framework preset to **Next.js** and leave the output directory on automatic detection (do not set it to `public`).