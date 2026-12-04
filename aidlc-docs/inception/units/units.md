# Implementation Units (`units.md`)

- **Phase**: `INCEPTION`
- **Stage**: `Units Generation`

The implementation is decomposed into cohesive, independently verifiable **Units (Bolts)** executed in dependency order.

---

## `UNIT-01`: Core Website & Admin CMS Baseline *(Completed)*
- **Scope**:
  - Khởi tạo Next.js 16 + Tailwind CSS v4 + Supabase schema (`supabase/schema.sql`).
  - Giao diện Bento trắng-đen tối giản, dashed border, Playfair Display & Be Vietnam Pro.
  - Các trang Public (`/`, `/review/[slug]`, `/danh-muc/[slug]`, `/tim-kiem`, `/gioi-thieu`, `/lien-he`).
  - Admin CMS (`/admin`, WYSIWYG Tiptap, Affiliate manager, thống kê view/click).
- **Target Files**:
  - `src/app/**`, `src/components/**`, `src/lib/**`, `supabase/schema.sql`
- **Dependencies**: None (Foundation Unit).
- **Verification Criteria**: `npm run build` exits with code `0`.

---

## `UNIT-02`: Future Enhancements *(Placeholder — Scope at Gate 1)*
- **Scope**:
  - Các tính năng bổ sung theo nhu cầu thực tế (VD: Sitemap XML tự động, OpenGraph image động, bộ lọc độ tuổi bé, tối ưu SEO nâng cao).
- **Dependencies**: `UNIT-01`.
- **Verification Criteria**: `npm run lint && npm run build`.
