import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ReviewCard } from "@/components/ReviewCard";
import { getCategories, getPublishedPosts } from "@/lib/data";
import { getSiteUrl } from "@/lib/seo";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: "Danh mục không tồn tại" };
  const title = `${category.name} — Review Mẹ & Bé`;
  const description =
    category.description ||
    `Tổng hợp bài review sản phẩm ${category.name} thực tế từ Gia Đình Trang Sỹ.`;
  const canonicalUrl = `${getSiteUrl()}/danh-muc/${category.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
    },
  };
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPublishedPosts({ categorySlug: slug }),
  ]);

  const category = categories.find((c) => c.slug === slug);
  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header categories={categories} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="bento-card p-6 sm:p-8 bg-neutral-50/40">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Trang chủ
          </Link>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
            Chuyên mục
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-950 mt-1">
            {category.name}
          </h1>
          {category.description && (
            <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-2xl">
              {category.description}
            </p>
          )}
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {posts.map((post) => (
              <ReviewCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="bento-card p-10 text-center text-sm text-neutral-500">
            Chưa có bài review nào trong chuyên mục này.
          </div>
        )}
      </main>

      <Footer categories={categories} />
    </div>
  );
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-neutral-500">
          Đang tải chuyên mục...
        </div>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}
