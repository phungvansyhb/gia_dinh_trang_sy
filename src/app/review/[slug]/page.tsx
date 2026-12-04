import { Suspense, ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Eye, Calendar } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RatingProsCons } from "@/components/RatingProsCons";
import { AffiliateBox } from "@/components/AffiliateBox";
import { FacebookComments } from "@/components/FacebookComments";
import { PostViewTracker } from "@/components/PostViewTracker";
import { ReviewCard } from "@/components/ReviewCard";
import { SocialVideoEmbed } from "@/components/SocialVideoEmbed";
import { BRAND } from "@/lib/brand";
import {
  getCategories,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { buildReviewJsonLd, getSiteUrl } from "@/lib/seo";

type ReviewPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ReviewPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Không tìm thấy bài viết" };
  }
  const description =
    post.excerpt || `Đánh giá chi tiết ${post.product_name || post.title}`;
  const canonicalUrl = `${getSiteUrl()}/review/${post.slug}`;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: canonicalUrl,
      publishedTime: post.published_at || post.created_at,
      modifiedTime: post.updated_at || post.published_at || post.created_at,
      images: post.cover_image ? [post.cover_image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: post.cover_image ? [post.cover_image] : undefined,
    },
  };
}

async function ReviewDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, categories] = await Promise.all([
    getPostBySlug(slug),
    getCategories(),
  ]);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.id, post.category_id, 3);
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/review/${post.slug}`;
  const reviewJsonLd = buildReviewJsonLd(post);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewJsonLd) }}
      />
      <PostViewTracker slug={post.slug} />
      <Header categories={categories} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-3 mb-6 text-xs text-neutral-500">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-neutral-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Quay lại trang chủ
          </Link>
          {post.category && (
            <Link
              href={`/danh-muc/${post.category.slug}`}
              className="px-2.5 py-1 border border-dashed border-neutral-400 text-neutral-800 hover:border-neutral-950 uppercase tracking-wider font-medium"
            >
              {post.category.name}
            </Link>
          )}
        </div>

        {/* Article Header */}
        <article>
          <header className="bento-card p-5 sm:p-8">
            <ViewTransition name={`review-title-${post.slug}`} share="morph" default="none">
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-neutral-950 leading-tight">
                {post.title}
              </h1>
            </ViewTransition>

            {post.excerpt && (
              <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            <div className="mt-5 pt-4 border-t border-dashed border-neutral-200 flex flex-wrap items-center gap-4 text-xs text-neutral-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(post.published_at || post.created_at)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                {post.view_count.toLocaleString("vi-VN")} lượt xem
              </span>
              <span>
                Bởi {BRAND.name} ({BRAND.author})
              </span>
            </div>
          </header>

          {/* Cover Image */}
          {post.cover_image && (
            <ViewTransition name={`review-cover-${post.slug}`} share="morph" default="none">
              <div className="my-6 border border-dashed border-neutral-400 overflow-hidden bg-neutral-100">
                <img
                  src={post.cover_image}
                  alt={post.title}
                  className="w-full max-h-[480px] object-cover"
                />
              </div>
            </ViewTransition>
          )}

          {/* Structured Rating & Pros/Cons */}
          <RatingProsCons
            productName={post.product_name}
            rating={Number(post.rating)}
            pros={Array.isArray(post.pros) ? post.pros : []}
            cons={Array.isArray(post.cons) ? post.cons : []}
          />

          {/* Main WYSIWYG Review Content */}
          <div
            className="review-prose bento-card p-5 sm:p-8"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* TikTok Video & Facebook Post Embed */}
          <SocialVideoEmbed
            tiktokUrl={post.tiktok_url}
            facebookUrl={post.facebook_url}
            productName={post.product_name}
          />

          {/* Affiliate Links Box */}
          <AffiliateBox
            links={post.affiliate_links || []}
            productName={post.product_name}
          />

          {/* Facebook Comments */}
          <FacebookComments url={canonicalUrl} />
        </article>

        {/* Related Reviews */}
        {relatedPosts.length > 0 && (
          <section className="mt-12 pt-8 border-t border-dashed border-neutral-300">
            <h2 className="font-serif text-2xl font-bold text-neutral-950 mb-5">
              Bài review liên quan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPosts.map((rel) => (
                <ReviewCard key={rel.id} post={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer categories={categories} />
    </div>
  );
}

export default function ReviewPage({ params }: ReviewPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-neutral-500">
          Đang tải bài review...
        </div>
      }
    >
      <ReviewDetailContent params={params} />
    </Suspense>
  );
}
