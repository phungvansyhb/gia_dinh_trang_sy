import { ViewTransition } from "react";
import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import { Post } from "@/types/database";
import { formatDate, cn } from "@/lib/utils";

interface ReviewCardProps {
  post: Post;
  featured?: boolean;
  className?: string;
}

export function ReviewCard({
  post,
  featured = false,
  className,
}: ReviewCardProps) {
  return (
    <article
      className={cn(
        "bento-card flex flex-col justify-between overflow-hidden group",
        className
      )}
    >
      <Link href={`/review/${post.slug}`} className="flex flex-col h-full">
        {/* Cover Image */}
        <ViewTransition name={`review-cover-${post.slug}`} share="morph" default="none">
          <div
            className={cn(
              "relative w-full overflow-hidden bg-neutral-100 border-b border-dashed border-neutral-300",
              featured ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[16/10]"
            )}
          >
            {post.cover_image ? (
              <img
                src={post.cover_image}
                alt={post.title}
                className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400 uppercase tracking-widest">
                Gia Đình Trang Sỹ
              </div>
            )}

            {/* Rating Badge */}
            <div className="absolute top-3 right-3 bg-white/95 border border-dashed border-neutral-900 px-2.5 py-1 flex items-center gap-1 text-xs font-semibold text-neutral-950">
              <Star className="w-3.5 h-3.5 fill-neutral-950 text-neutral-950" />
              <span>{Number(post.rating).toFixed(1)}</span>
            </div>
          </div>
        </ViewTransition>

        {/* Content */}
        <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              {post.category ? (
                <span className="text-[11px] font-medium uppercase tracking-wider px-2 py-0.5 border border-dashed border-neutral-400 text-neutral-700">
                  {post.category.name}
                </span>
              ) : (
                <span className="text-[11px] uppercase tracking-wider text-neutral-400">
                  Review
                </span>
              )}
              <span className="text-xs text-neutral-500">
                {formatDate(post.published_at || post.created_at)}
              </span>
            </div>

            <ViewTransition name={`review-title-${post.slug}`} share="morph" default="none">
              <h3
                className={cn(
                  "font-serif font-bold text-neutral-950 leading-snug group-hover:underline decoration-dashed underline-offset-4",
                  featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                )}
              >
                {post.title}
              </h3>
            </ViewTransition>

            {post.excerpt && (
              <p className="mt-2 text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                {post.excerpt}
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-dashed border-neutral-200 flex items-center justify-between text-xs font-medium text-neutral-900">
            <span className="truncate max-w-[75%] text-neutral-600">
              {post.product_name || "Đánh giá chi tiết"}
            </span>
            <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Đọc ngay <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
