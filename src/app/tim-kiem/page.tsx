import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Search } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ReviewCard } from "@/components/ReviewCard";
import { getCategories, getPublishedPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tìm kiếm bài review",
};

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() || "";
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPublishedPosts({ search: query }),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header categories={categories} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="bento-card p-6 sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Trang chủ
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 flex items-center gap-2.5">
            <Search className="w-6 h-6" />
            Kết quả tìm kiếm
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            {query ? (
              <>
                Tìm thấy <strong>{posts.length}</strong> bài viết cho từ khóa{" "}
                <span className="px-2 py-0.5 border border-dashed border-neutral-400 font-medium text-neutral-950">
                  {query}
                </span>
              </>
            ) : (
              "Nhập từ khóa trên thanh tìm kiếm để tìm sản phẩm bạn quan tâm."
            )}
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {posts.map((post) => (
              <ReviewCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="bento-card p-10 text-center text-sm text-neutral-500">
            Không tìm thấy bài review nào phù hợp. Thử tìm với từ khóa ngắn hơn
            như &ldquo;bỉm&rdquo;, &ldquo;máy hút sữa&rdquo;, &ldquo;xe đẩy&rdquo;.
          </div>
        )}
      </main>

      <Footer categories={categories} />
    </div>
  );
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-neutral-500">
          Đang tìm kiếm...
        </div>
      }
    >
      <SearchContent searchParams={searchParams} />
    </Suspense>
  );
}
