import { ArrowUpRight } from "lucide-react";
import { BRAND, SOCIAL_LINKS } from "@/lib/brand";
import { FacebookIcon, TikTokIcon } from "@/components/SocialIcons";

export function SocialShowcase() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 sm:pb-12">
      <div className="flex items-end justify-between pb-3 mb-5 border-b border-dashed border-neutral-300">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
            Hệ sinh thái kênh
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 mt-0.5">
            Theo dõi {BRAND.name}
          </h2>
        </div>
        <span className="hidden sm:inline-block text-xs text-neutral-500">
          Video ngắn &amp; nhật ký cùng {BRAND.author}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* TikTok Card */}
        <a
          href={SOCIAL_LINKS.tiktok.url}
          target="_blank"
          rel="noopener noreferrer"
          className="bento-card p-6 sm:p-7 bg-white flex flex-col justify-between gap-5 group"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold px-2.5 py-1 border border-dashed border-neutral-900 bg-neutral-100 text-neutral-950">
                <TikTokIcon className="w-3.5 h-3.5" />
                TikTok · {SOCIAL_LINKS.tiktok.handle}
              </span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950">
              Video Unbox &amp; Test Thực Tế 60s
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Xem nhanh clip bóc hộp, thử độ thấm hút bỉm tã, test xe đẩy và
              những khoảnh khắc chăm bé Voi hằng ngày trên kênh TikTok chính thức.
            </p>
          </div>

          <div className="pt-4 border-t border-dashed border-neutral-200 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-950">
            <span>Xem kênh TikTok</span>
            <span className="px-2.5 py-1 bg-neutral-950 text-white group-hover:bg-neutral-800 transition-colors">
              Follow {SOCIAL_LINKS.tiktok.handle}
            </span>
          </div>
        </a>

        {/* Facebook Card */}
        <a
          href={SOCIAL_LINKS.facebook.url}
          target="_blank"
          rel="noopener noreferrer"
          className="bento-card p-6 sm:p-7 bg-white flex flex-col justify-between gap-5 group"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold px-2.5 py-1 border border-dashed border-neutral-900 bg-neutral-100 text-neutral-950">
                <FacebookIcon className="w-3.5 h-3.5" />
                Facebook · {SOCIAL_LINKS.facebook.handle}
              </span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950">
              Nhật Ký Gia Đình &amp; Hỏi Đáp Mẹ Bé
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Cập nhật bài viết chia sẻ kinh nghiệm nuôi con, trao đổi trực tiếp
              cùng {BRAND.author} và tổng hợp link mua hàng Mall chính hãng.
            </p>
          </div>

          <div className="pt-4 border-t border-dashed border-neutral-200 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-950">
            <span>Ghé thăm Fanpage</span>
            <span className="px-2.5 py-1 border border-dashed border-neutral-950 text-neutral-950 group-hover:bg-neutral-950 group-hover:text-white transition-colors">
              Like {BRAND.name}
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
