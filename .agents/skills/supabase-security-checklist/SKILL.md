---
name: supabase-security-checklist
description: Security, RLS, rate-limiting, and secret-hygiene checklist for VITANEX Supabase migrations and Edge Functions.
---

# VITANEX Supabase Security Checklist

1. **Environment Separation**:
   - Frontend uses ONLY `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   - `SUPABASE_SERVICE_ROLE_KEY` and email API credentials exist ONLY in Supabase Edge Function secrets.
2. **Row Level Security (RLS)**:
   - `products`: RLS enabled; public `SELECT` allowed ONLY where `is_active = true`; public `INSERT/UPDATE/DELETE` denied.
   - `enquiries`: RLS enabled; public `SELECT/UPDATE/DELETE` denied; inserts go through the `submit-enquiry` Edge Function using validated payloads.
   - `business_settings`: RLS enabled; public `SELECT` allowed for non-sensitive public fields only; public writes denied.
3. **Edge Function (`submit-enquiry`)**:
   - Validate all fields server-side with Zod.
   - Enforce IP/window rate limiting and honeypot check before inserting or sending email.
   - Send notification email to `vitanex@gmail.com` via configured email provider secret.
