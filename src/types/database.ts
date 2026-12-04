export type PostStatus = "draft" | "published";

export type AffiliatePlatform =
  | "Shopee"
  | "TikTok Shop"
  | "Lazada"
  | "Tiki"
  | "Khác";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url?: string | null;
  sort_order: number;
  created_at: string;
}

export interface AffiliateLink {
  id: string;
  post_id: string;
  platform: string;
  label: string;
  url: string;
  price_text: string | null;
  clicks: number;
  sort_order: number;
  created_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category_id: string | null;
  product_name: string | null;
  rating: number;
  pros: string[];
  cons: string[];
  is_featured: boolean;
  status: PostStatus;
  tiktok_url?: string | null;
  facebook_url?: string | null;
  view_count: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: Category | null;
  affiliate_links?: AffiliateLink[];
}
