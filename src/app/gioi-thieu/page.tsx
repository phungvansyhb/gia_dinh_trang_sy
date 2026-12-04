import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Về Gia Đình Trang Sỹ",
  description:
    "Câu chuyện và tiêu chí đánh giá sản phẩm mẹ & bé trung thực của Gia Đình Trang Sỹ.",
};

async function AboutContent() {
  const categories = await getCategories();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header categories={categories} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <div className="bento-card p-6 sm:p-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
            Câu chuyện của chúng mình
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-950 mt-2">
            Về Gia Đình Trang Sỹ
          </h1>
          <div className="mt-6 space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
            <p>
              Xin chào các ba mẹ! <strong>Gia Đình Trang Sỹ</strong> ra đời từ
              chính những đêm thức trắng tìm hiểu xem loại bỉm nào không tràn,
              chiếc máy hút sữa nào êm ái, hay ghế ăn dặm nào vừa bền vừa gọn
              cho căn nhà nhỏ.
            </p>
            <p>
              Trên mạng có quá nhiều bài quảng cáo khen ngợi một chiều. Vì vậy,
              chúng mình lập blog này để ghi lại trải nghiệm{" "}
              <strong>thật sự sau khi đã mua và dùng</strong> cùng con — nói rõ
              cả điểm thích lẫn điểm chưa hài lòng.
            </p>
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
