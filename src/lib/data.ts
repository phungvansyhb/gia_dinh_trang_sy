import { Category, Post } from "@/types/database";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { MOCK_CATEGORIES, MOCK_POSTS } from "@/lib/mock-data";

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) {
    return MOCK_CATEGORIES;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data) return MOCK_CATEGORIES;
    return data as Category[];
  } catch {
    return MOCK_CATEGORIES;
  }
}

export async function getPublishedPosts(options?: {
  categorySlug?: string;
  search?: string;
  limit?: number;
}): Promise<Post[]> {
  if (!isSupabaseConfigured()) {
    let posts = [...MOCK_POSTS];
    if (options?.categorySlug) {
      posts = posts.filter((p) => p.category?.slug === options.categorySlug);
    }
    if (options?.search) {
      const q = options.search.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.excerpt && p.excerpt.toLowerCase().includes(q)) ||
          (p.product_name && p.product_name.toLowerCase().includes(q))
      );
    }
    if (options?.limit) {
      posts = posts.slice(0, options.limit);
    }
    return posts;
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("posts")
      .select("*, category:categories(*), affiliate_links(*)")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (options?.categorySlug) {
      const { data: cat } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", options.categorySlug)
        .single();
      if (cat) {
        query = query.eq("category_id", cat.id);
      } else {
        return [];
      }
    }

    if (options?.search) {
      query = query.or(
        `title.ilike.%${options.search}%,excerpt.ilike.%${options.search}%,product_name.ilike.%${options.search}%`
      );
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;
    if (error || !data) return [];
    return data as Post[];
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!isSupabaseConfigured()) {
    return MOCK_POSTS.find((p) => p.slug === slug) ?? null;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*, category:categories(*), affiliate_links(*)")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (error || !data) return null;
    return data as Post;
  } catch {
    return null;
  }
}

export async function getRelatedPosts(
  currentPostId: string,
  categoryId: string | null,
  limit = 3
): Promise<Post[]> {
  if (!isSupabaseConfigured()) {
    return MOCK_POSTS.filter((p) => p.id !== currentPostId).slice(0, limit);
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("posts")
      .select("*, category:categories(*)")
      .eq("status", "published")
      .neq("id", currentPostId)
      .order("published_at", { ascending: false })
      .limit(limit);

    if (categoryId) {
      query = query.eq("category_id", categoryId);
    }

    const { data, error } = await query;
    if (error || !data) return [];
    return data as Post[];
  } catch {
    return [];
  }
}
