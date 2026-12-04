-- ==========================================
-- Gia Đình Trang Sỹ - Supabase Schema
-- Run this in Supabase SQL Editor
-- ==========================================

-- 1. Categories Table
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  image_url text,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 2. Posts (Review Articles) Table
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null default '',
  cover_image text,
  category_id uuid references public.categories(id) on delete set null,
  product_name text,
  rating numeric(2,1) default 5.0 check (rating >= 0 and rating <= 5),
  pros jsonb not null default '[]'::jsonb,
  cons jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  tiktok_url text,
  facebook_url text,
  view_count integer not null default 0,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Safe migration for existing databases
alter table public.posts add column if not exists tiktok_url text;
alter table public.posts add column if not exists facebook_url text;

-- 3. Affiliate Links Table
create table if not exists public.affiliate_links (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts(id) on delete cascade not null,
  platform text not null default 'Shopee',
  label text not null,
  url text not null,
  price_text text,
  clicks integer not null default 0,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- Indexes for performance
create index if not exists idx_posts_slug on public.posts(slug);
create index if not exists idx_posts_status_published on public.posts(status, published_at desc);
create index if not exists idx_posts_category on public.posts(category_id);
create index if not exists idx_affiliate_links_post on public.affiliate_links(post_id);

-- Updated_at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists on_posts_updated on public.posts;
create trigger on_posts_updated
  before update on public.posts
  for each row execute function public.handle_updated_at();

-- 4. Row Level Security (RLS)
alter table public.categories enable row level security;
alter table public.posts enable row level security;
alter table public.affiliate_links enable row level security;

-- Public read policies
create policy "Public can view categories"
  on public.categories for select
  using (true);

create policy "Public can view published posts"
  on public.posts for select
  using (status = 'published');

create policy "Public can view affiliate links of published posts"
  on public.affiliate_links for select
  using (
    exists (
      select 1 from public.posts
      where posts.id = affiliate_links.post_id
      and posts.status = 'published'
    )
  );

-- Authenticated (Admin) full access policies
create policy "Authenticated users can manage categories"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage posts"
  on public.posts for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage affiliate links"
  on public.affiliate_links for all
  to authenticated
  using (true)
  with check (true);

-- 5. Safe RPCs for view & click tracking
create or replace function public.increment_post_view(post_slug text)
returns void as $$
begin
  update public.posts
  set view_count = view_count + 1
  where slug = post_slug and status = 'published';
end;
$$ language plpgsql security definer;

create or replace function public.increment_affiliate_click(link_id uuid)
returns void as $$
begin
  update public.affiliate_links
  set clicks = clicks + 1
  where id = link_id;
end;
$$ language plpgsql security definer;

-- 6. Storage Bucket for Review Images
insert into storage.buckets (id, name, public)
values ('review-images', 'review-images', true)
on conflict (id) do nothing;

create policy "Public can view review images"
  on storage.objects for select
  using (bucket_id = 'review-images');

create policy "Authenticated users can upload review images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'review-images');

create policy "Authenticated users can delete review images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'review-images');

-- 7. Seed Default Categories
insert into public.categories (name, slug, description, sort_order) values
  ('Bỉm & Tã', 'bim-ta', 'Đánh giá các dòng bỉm dán, bỉm quần, tã vải cho bé theo độ thấm hút và giá thành.', 1),
  ('Sữa & Dinh dưỡng', 'sua-dinh-duong', 'Review sữa công thức, vitamin D3K2, men vi sinh và thực phẩm bổ sung.', 2),
  ('Ăn dặm', 'an-dam', 'Ghế ăn dặm, nồi nấu cháo chậm, máy xay và dụng cụ ăn dặm cho bé.', 3),
  ('Xe đẩy & Ghế ngồi', 'xe-day-ghe-ngoi', 'Xe đẩy gấp gọn, địu trợ lực và ghế ngồi ô tô an toàn.', 4),
  ('Chăm sóc mẹ', 'cham-soc-me', 'Máy hút sữa, kem trị rạn, vitamin bầu và đồ dùng sau sinh.', 5),
  ('Đồ chơi & Giáo dục', 'do-choi-giao-duc', 'Đồ chơi phát triển trí tuệ, sách vải và học liệu cho bé.', 6)
on conflict (slug) do nothing;
