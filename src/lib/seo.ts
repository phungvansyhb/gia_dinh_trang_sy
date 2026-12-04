import { Post } from "@/types/database";
import { BRAND, SOCIAL_LINKS } from "@/lib/brand";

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
    name: BRAND.name,
    alternateName: [BRAND.author, BRAND.shortTagline],
    url: siteUrl,
    inLanguage: "vi-VN",
    description: BRAND.description,
    sameAs: [SOCIAL_LINKS.facebook.url, SOCIAL_LINKS.tiktok.url],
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
      name: BRAND.author,
      url: siteUrl,
      sameAs: [SOCIAL_LINKS.facebook.url, SOCIAL_LINKS.tiktok.url],
    },
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      url: siteUrl,
      sameAs: [SOCIAL_LINKS.facebook.url, SOCIAL_LINKS.tiktok.url],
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
