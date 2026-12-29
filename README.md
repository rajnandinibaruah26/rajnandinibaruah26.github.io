# Rajnandini Baruah — Interactive Portfolio (Next.js + Tailwind + Resend)

Modern modular portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **React Hook Form + Zod**, **Lucide React**, **Chart.js**, and **Resend**.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your Resend API key from [resend.com/api-keys](https://resend.com/api-keys):
   ```env
   RESEND_API_KEY=re_your_api_key_here
   CONTACT_TO_EMAIL=rajnandinibaruah26@gmail.com
   RESEND_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

## Deployment (Vercel)

Because the contact form uses a server-side Next.js API route (`/api/contact`) with **Resend**, deploy this repository on **Vercel** (GitHub Pages only serves static HTML and cannot run server-side API routes or store secret keys).
