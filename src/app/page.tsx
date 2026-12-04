import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ReviewCard } from "@/components/ReviewCard";
import { getCategories, getPublishedPosts } from "@/lib/data";

async function HomeContent() {
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPublishedPosts(),
  ]);

  const featuredPost = posts.find((p) => p.is_featured) ?? posts[0] ?? null;
  const otherPosts = featuredPost
    ? posts.filter((p) => p.id !== featuredPost.id)
    : posts;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header categories={categories} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 sm:space-y-10">
        {/* Top Bento Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Brand Manifesto Bento Tile */}
          <div className="lg:col-span-5 bento-card p-6 sm:p-8 flex flex-col justify-between bg-neutral-50/40">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold px-2.5 py-1 border border-dashed border-neutral-900 bg-white">
                <Sparkles className="w-3 h-3" />
                Nhật ký mẹ &amp; bé
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-950 leading-tight mt-4">
                Review đồ mẹ &amp; bé từ trải nghiệm thật.
              </h1>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                Không quảng cáo sáo rỗng. Gia Đình Trang Sỹ chia sẻ góc nhìn
                công tâm, ưu &amp; nhược điểm rõ ràng sau thời gian sử dụng
                thực tế cùng con.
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
        </section>

        {/* Category Bento Strip (Mobile Horizontal Scroll) */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-500">
              Khám phá theo chuyên mục
            </h2>
          </div>
          <div className="flex overflow-x-auto pb-2 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-3 snap-x">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/danh-muc/${cat.slug}`}
                className="bento-card p-4 min-w-[170px] sm:min-w-0 snap-start flex flex-col justify-between gap-2 group"
              >
                <span className="font-serif text-base font-bold text-neutral-950 group-hover:underline decoration-dashed underline-offset-4">
                  {cat.name}
                </span>
                <span className="text-xs text-neutral-500 line-clamp-2">
                  {cat.description || "Xem tất cả bài review"}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest Reviews Bento Grid */}
        <section>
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
