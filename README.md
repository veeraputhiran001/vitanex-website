# VITANEX Healthcare Website

Corporate B2B healthcare products distribution website for **VITANEX Healthcare** (*"Delivering Care. Building on Trust."*).

## Tech Stack
- **Frontend:** React 19, Vite, TypeScript (strict), Tailwind CSS v4, React Router, Lucide React
- **Forms & Validation:** React Hook Form + Zod
- **Backend & Database:** Supabase (PostgreSQL, RLS, Edge Functions)
- **Email Notifications:** Resend API called strictly from the `submit-enquiry` Supabase Edge Function
- **Deployment:** Vercel (`vercel.json`) or Netlify (`netlify.toml`)

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (publishable key only — **never** put `SUPABASE_SERVICE_ROLE_KEY` or email API keys in `.env`).
3. Run development server:
   ```bash
   npm run dev
   ```

## Supabase Backend & Edge Function Secrets

Live project: `vitanex-healthcare` (`endztnpffgewecglutka`, region `ap-south-1`).

To activate live email notifications to `vitanex@gmail.com`, set Edge Function secrets (never in frontend `.env` files):

```bash
npx supabase secrets set \
  RESEND_API_KEY="re_your_resend_api_key" \
  ENQUIRY_EMAIL_FROM="enquiries@yourdomain.com" \
  ENQUIRY_NOTIFICATION_EMAIL="vitanex@gmail.com" \
  ALLOWED_ORIGINS="https://yourdomain.com,http://localhost:5173" \
  RATE_LIMIT_SALT="replace-with-a-long-random-string" \
  --project-ref endztnpffgewecglutka
```

## Deployment

### Vercel
1. Import the repository into Vercel (auto-detects Vite and reads `vercel.json`).
2. Add environment variables in Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SITE_URL` (your production domain, e.g. `https://vitanex-healthcare.vercel.app`)
3. Deploy. SPA rewrites and security headers are preconfigured in [vercel.json](./vercel.json).

### Netlify
1. Import the repository into Netlify (reads `netlify.toml`).
2. Add the same three `VITE_*` environment variables in Site Configuration.
3. Deploy. SPA fallback redirects and security headers are preconfigured in [netlify.toml](./netlify.toml).

## Quality Checks
```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Pre-Launch Checklist
- Replace temporary placeholder logos (`public/logo/`) and photography (`public/images/`, `public/products/`) with verified brand assets.
- Confirm final phone/WhatsApp number in `src/config/business.ts` and `public.business_settings`.
- Update domain URL in `public/robots.txt`, `public/sitemap.xml`, and `VITE_SITE_URL` if different from `https://vitanex-healthcare.vercel.app`.
- Have legal counsel review `PrivacyPolicy.tsx` and `Terms.tsx`.
- Configure Resend secrets above and run a test enquiry submission end-to-end.
