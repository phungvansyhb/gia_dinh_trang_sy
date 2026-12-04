# Operations Phase: Release & Packaging (`release-and-packaging.md`)

- **Phase**: `OPERATIONS`
- **Target Environments / Platforms**: `Web (Mobile-first & Desktop) — Vercel / Node.js + Supabase`

---

## 1. Build & Verification Pipeline
```bash
npm run lint && npm run build
```
Outputs production artifacts into `.next/`.

## 2. Release & Deployment Matrix

| Target / Environment | Artifact / Config | Verification & Release Steps |
| :--- | :--- | :--- |
| **Supabase (Database & Auth)** | `supabase/schema.sql` | Chạy SQL trong Supabase SQL Editor; tạo Admin user trong Authentication > Users; kiểm tra bucket `review-images`. |
| **Vercel / Production Web** | `.next/` + `.env.local` | Cấu hình `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FACEBOOK_APP_ID` trên Vercel; deploy và smoke-test `/`, `/review/[slug]`, `/admin`. |
