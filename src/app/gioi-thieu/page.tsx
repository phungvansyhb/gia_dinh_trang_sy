import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getCategories } from "@/lib/data";
import { BRAND, SOCIAL_LINKS } from "@/lib/brand";
import { FacebookIcon, TikTokIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Về Voi's Little Corner",
  description:
    "Câu chuyện và tiêu chí đánh giá sản phẩm mẹ & bé trung thực của Voi's Little Corner (Gia Đình Trang Sỹ).",
};

async function AboutContent() {
  const categories = await getCategories();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header categories={categories} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <div className="bento-card p-6 sm:p-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
            Câu chuyện của chúng mình · {BRAND.author}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-950 mt-2">
            Về {BRAND.name}
          </h1>
          <div className="mt-6 space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
            <p>
              Xin chào các ba mẹ! <strong>{BRAND.name}</strong> (được xây dựng
              bởi <strong>{BRAND.author}</strong>) ra đời từ chính những đêm
              thức trắng tìm hiểu xem loại bỉm nào không tràn, chiếc máy hút sữa
              nào êm ái, hay ghế ăn dặm nào vừa bền vừa gọn cho căn nhà nhỏ.
            </p>
            <p>
              Từ những video unbox &amp; chia sẻ nhanh trên kênh{" "}
              <strong>TikTok {SOCIAL_LINKS.tiktok.handle}</strong> và fanpage{" "}
              <strong>Facebook {BRAND.name}</strong>, chúng mình lập thêm
              website này để lưu trữ bài review chi tiết, bảng so sánh ưu/nhược
              điểm rõ ràng sau khi đã trực tiếp mua và dùng cùng bé Voi.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-dashed border-neutral-200 flex flex-wrap gap-3">
            <a
              href={SOCIAL_LINKS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
            >
              <TikTokIcon className="w-3.5 h-3.5" />
              TikTok {SOCIAL_LINKS.tiktok.handle}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-dashed border-neutral-900 text-neutral-950 hover:bg-neutral-100 transition-colors"
            >
              <FacebookIcon className="w-3.5 h-3.5" />
              Facebook {BRAND.name}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bento-card p-5">
            <p className="font-serif text-lg font-bold text-neutral-950">
              01. Trải nghiệm thật
            </p>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              Chỉ review những sản phẩm gia đình trực tiếp sử dụng ít nhất 2-4
              tuần để có đánh giá chính xác nhất.
            </p>
          </div>
          <div className="bento-card p-5">
            <p className="font-serif text-lg font-bold text-neutral-950">
              02. Rõ ưu &amp; nhược
            </p>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              Không có sản phẩm nào hoàn hảo 100%. Mọi bài viết đều chỉ rõ
              nhược điểm để ba mẹ cân nhắc trước khi mua.
            </p>
          </div>
          <div className="bento-card p-5">
            <p className="font-serif text-lg font-bold text-neutral-950">
              03. Minh bạch Affiliate
            </p>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              Chỉ gắn link từ các gian hàng Mall / Chính hãng uy tín để ba mẹ
              tránh mua phải hàng giả cho bé.
            </p>
          </div>
        </div>
      </main>

      <Footer categories={categories} />
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <AboutContent />
    </Suspense>
  );
}
