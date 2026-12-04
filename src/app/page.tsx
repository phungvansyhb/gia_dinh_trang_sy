import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ReviewCard } from "@/components/ReviewCard";
import { CategorySlider } from "@/components/CategorySlider";
import { SocialShowcase } from "@/components/SocialShowcase";
import { getCategories, getPublishedPosts } from "@/lib/data";
import { buildWebsiteJsonLd } from "@/lib/seo";
import { BRAND } from "@/lib/brand";

async function HomeContent() {
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPublishedPosts(),
  ]);

  const featuredPost = posts.find((p) => p.is_featured) ?? posts[0] ?? null;
  const otherPosts = featuredPost
    ? posts.filter((p) => p.id !== featuredPost.id)
    : posts;

  const postCounts = posts.reduce<Record<string, number>>((acc, post) => {
    if (post.category_id) {
      acc[post.category_id] = (acc[post.category_id] ?? 0) + 1;
    }
    return acc;
  }, {});

  const websiteJsonLd = buildWebsiteJsonLd();

  return (
    <div className="min-h-screen flex flex-col bg-neutral-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Header categories={categories} />

      <main className="flex-1 w-full">
        {/* Top Bento Hero Section (on secondary gray background) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8 sm:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* Brand Manifesto Bento Tile */}
            <div className="lg:col-span-5 bento-card p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold px-2.5 py-1 border border-dashed border-neutral-900 bg-neutral-100">
                  <Sparkles className="w-3 h-3" />
                  {BRAND.name} · {BRAND.author}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-950 leading-tight mt-4">
                  Review đồ mẹ &amp; bé từ trải nghiệm thật.
                </h1>
                <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Không quảng cáo sáo rỗng. {BRAND.name} ({BRAND.author}) chia sẻ
                  góc nhìn công tâm, ưu &amp; nhược điểm rõ ràng sau thời gian
                  sử dụng thực tế cùng bé Voi.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-dashed border-neutral-300 flex flex-wrap items-center gap-3">
                <Link
                  href="/gioi-thieu"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                >
                  Tiêu chí đánh giá <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-xs text-neutral-500">
                  {posts.length} bài review đã xuất bản
                </span>
              </div>
            </div>

            {/* Featured Spotlight Bento Tile */}
            <div className="lg:col-span-7">
              {featuredPost ? (
                <ReviewCard post={featuredPost} featured className="h-full" />
              ) : (
                <div className="bento-card h-full p-8 flex items-center justify-center text-sm text-neutral-500">
                  Chưa có bài viết nổi bật.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Category Slider Band (White surface with dashed borders for visual rhythm) */}
        <div className="bg-white border-y border-dashed border-neutral-300 py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <CategorySlider categories={categories} postCounts={postCounts} />
          </div>
        </div>

        {/* Latest Reviews Bento Grid (on secondary gray background) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex items-end justify-between pb-3 mb-5 border-b border-dashed border-neutral-300">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
                Mới nhất
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 mt-0.5">
                Bài viết Review gần đây
              </h2>
            </div>
          </div>

          {otherPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {otherPosts.map((post, idx) => (
                <ReviewCard
                  key={post.id}
                  post={post}
                  className={idx === 0 && otherPosts.length >= 3 ? "md:col-span-2 lg:col-span-1" : ""}
                />
              ))}
            </div>
          ) : (
            <div className="bento-card p-8 text-center text-sm text-neutral-500">
              Hiện chưa có thêm bài viết nào.
            </div>
          )}
        </section>

        {/* Social Showcase Bento Section */}
        <SocialShowcase />
      </main>

      <Footer categories={categories} />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-neutral-500">
          Đang tải nội dung...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
