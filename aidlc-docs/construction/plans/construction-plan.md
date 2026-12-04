# Construction Phase Plan (`construction-plan.md`)

- **Phase**: `CONSTRUCTION`
- **Cadence**: `Per-Unit (Bolt) Execution`

---

## Unit Checklist & Functional Specifications

### [x] `UNIT-01`: Core Website & Admin CMS Baseline
- **Files**: `src/app/**`, `src/components/**`, `src/lib/**`, `src/types/database.ts`, `supabase/schema.sql`
- **Key Interfaces / Contracts**:
  - `getCategories()`, `getPublishedPosts()`, `getPostBySlug()`, `getRelatedPosts()` in `src/lib/data.ts`
  - `POST /api/posts/view` and `POST /api/affiliate/click`
- **Verification Gate**: `npm run build` (Passed)

### [ ] `UNIT-02`: Next Feature / Enhancement Unit
- **Files**: `<TBD after Gate 1>`
- **Verification Gate**: `npm run lint && npm run build`
