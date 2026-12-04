import { Post } from "@/types/database";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function buildWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Gia Đình Trang Sỹ",
    alternateName: "Review Mẹ & Bé Trung Thực",
    url: siteUrl,
    inLanguage: "vi-VN",
    description:
      "Chia sẻ trải nghiệm thực tế, đánh giá công tâm các sản phẩm mẹ và bé: bỉm tã, sữa, ăn dặm, xe đẩy và đồ dùng cho mẹ sau sinh.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/tim-kiem?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildReviewJsonLd(post: Post) {
  const siteUrl = getSiteUrl();
  const postUrl = `${siteUrl}/review/${post.slug}`;
  const productName = post.product_name || post.title;

  return {
    "@context": "https://schema.org",
    "@type": "Review",
    headline: post.title,
    description: post.excerpt || `Đánh giá chi tiết ${productName}`,
    url: postUrl,
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.published_at || post.created_at,
    inLanguage: "vi-VN",
    image: post.cover_image ? [post.cover_image] : [`${siteUrl}/opengraph-image`],
    author: {
      "@type": "Organization",
      name: "Gia Đình Trang Sỹ",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Gia Đình Trang Sỹ",
      url: siteUrl,
    },
    itemReviewed: {
      "@type": "Product",
      name: productName,
      description: post.excerpt || post.title,
      image: post.cover_image || undefined,
      category: post.category?.name || "Mẹ & Bé",
    },
    ...(typeof post.rating === "number" && post.rating > 0
      ? {
          reviewRating: {
            "@type": "Rating",
            ratingValue: post.rating,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}
