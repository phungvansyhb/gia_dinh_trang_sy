# Application Architecture & Technical Design (`architecture.md`)

- **Phase**: `INCEPTION`
- **Stage**: `Application Design`

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
  Reader["Độc giả (Mobile / Desktop)"]
  Admin["Admin (Gia Đình Trang Sỹ)"]
  NextApp["Next.js 16 App Router (SSR + API Routes)"]
  SupaAuth["Supabase Auth"]
  SupaDB["Supabase PostgreSQL (categories, posts, affiliate_links)"]
  SupaStore["Supabase Storage (review-images)"]
  FB["Facebook Comments Plugin"]

  Reader --> NextApp
  Reader --> FB
  Admin --> NextApp
  NextApp --> SupaAuth
  NextApp <--> SupaDB
  NextApp <--> SupaStore
```

---

## 2. Component Boundaries & Data Contracts

### 2.1 Module Map
- **Public Pages (`src/app/`)**: `/`, `/review/[slug]`, `/danh-muc/[slug]`, `/tim-kiem`, `/gioi-thieu`, `/lien-he`.
- **Admin CMS (`src/app/admin/`)**: `/admin/login`, `/admin`, `/admin/posts/new`, `/admin/posts/[id]`, `/admin/categories`.
- **Tracking APIs (`src/app/api/`)**: `POST /api/posts/view`, `POST /api/affiliate/click`.
- **Data Layer (`src/lib/`)**: `data.ts` (fetch + fallback), `mock-data.ts`, `supabase/client.ts`, `supabase/server.ts`, `supabase/config.ts`.

### 2.2 Core Data Schemas (`supabase/schema.sql`)
- **`categories`**: `id`, `name`, `slug`, `description`, `sort_order`.
- **`posts`**: `id`, `title`, `slug`, `excerpt`, `content`, `cover_image`, `category_id`, `product_name`, `rating`, `pros` (jsonb), `cons` (jsonb), `is_featured`, `status`, `view_count`, `published_at`.
- **`affiliate_links`**: `id`, `post_id`, `platform`, `label`, `url`, `price_text`, `clicks`, `sort_order`.

### 2.3 Security, Isolation & Failure Modes
- Auth guard tại `src/app/admin/(dashboard)/layout.tsx` kiểm tra `supabase.auth.getUser()` phía server.
- RLS trên Supabase chặn ghi từ anonymous; chỉ cho phép tăng `view_count` và `clicks` qua RPC `SECURITY DEFINER`.
- Fallback sang `MOCK_POSTS` / `MOCK_CATEGORIES` khi chưa cấu hình Supabase env vars.
