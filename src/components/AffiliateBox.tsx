"use client";

import { ExternalLink, ShoppingBag } from "lucide-react";
import { AffiliateLink } from "@/types/database";

interface AffiliateBoxProps {
  links: AffiliateLink[];
  productName?: string | null;
}

export function AffiliateBox({ links, productName }: AffiliateBoxProps) {
  if (!links || links.length === 0) return null;

  const sortedLinks = [...links].sort((a, b) => a.sort_order - b.sort_order);

  const handleTrackClick = (linkId: string) => {
    // Fire and forget click tracking
    fetch("/api/affiliate/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId }),
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <section className="bento-card p-5 sm:p-6 my-8 bg-neutral-50/50">
      <div className="flex items-start sm:items-center justify-between gap-3 pb-4 border-b border-dashed border-neutral-300">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-semibold flex items-center gap-1.5">
            <ShoppingBag className="w-3.5 h-3.5" />
            Gợi ý nơi mua uy tín
          </p>
          <h2 className="font-serif text-xl font-bold text-neutral-950 mt-1">
            {productName
              ? `Mua ${productName} chính hãng`
              : "Link mua hàng chính hãng"}
          </h2>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {sortedLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() => handleTrackClick(link.id)}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white border border-dashed border-neutral-400 hover:border-neutral-950 transition-colors group"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider font-semibold px-2 py-0.5 bg-neutral-950 text-white">
                  {link.platform}
                </span>
                {link.price_text && (
                  <span className="text-sm font-semibold text-neutral-900">
                    {link.price_text}
                  </span>
                )}
              </div>
              <p className="text-sm text-neutral-700 font-medium mt-0.5">
                {link.label}
              </p>
            </div>

            <span className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-neutral-950 bg-white text-neutral-950 group-hover:bg-neutral-950 group-hover:text-white transition-colors shrink-0">
              Xem giá ngay
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        ))}
      </div>

      <p className="mt-4 text-[11px] text-neutral-500 leading-relaxed">
        * Giá tham khảo tại thời điểm viết bài. Ba mẹ nhớ áp thêm mã giảm giá
        của sàn trước khi thanh toán nhé.
      </p>
    </section>
  );
}
