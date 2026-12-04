import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Chính sách & Liên hệ hợp tác",
  description:
    "Thông tin liên hệ hợp tác review sản phẩm mẹ & bé và chính sách minh bạch Affiliate tại Gia Đình Trang Sỹ.",
};

async function ContactContent() {
  const categories = await getCategories();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header categories={categories} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <div className="bento-card p-6 sm:p-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
            Kết nối &amp; Minh bạch
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-950 mt-2">
            Chính sách &amp; Liên hệ hợp tác
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
            Gia Đình Trang Sỹ luôn sẵn sàng lắng nghe góp ý từ các ba mẹ hoặc
            trao đổi hợp tác trải nghiệm sản phẩm mới cùng các nhãn hàng mẹ &amp;
            bé uy tín.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bento-card p-6 space-y-3">
            <div className="flex items-center gap-2 font-serif text-xl font-bold text-neutral-950">
              <Mail className="w-5 h-5" />
              Liên hệ trực tiếp
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Mọi câu hỏi về sản phẩm hoặc đề xuất hợp tác, vui lòng gửi email
              hoặc nhắn tin qua fanpage của gia đình:
            </p>
            <div className="pt-2 space-y-1.5 text-sm font-medium text-neutral-950">
              <p>Email: lienhe@giadinhtrangsy.vn</p>
              <p>Facebook: Gia Đình Trang Sỹ</p>
            </div>
          </div>

          <div className="bento-card p-6 space-y-3">
            <div className="flex items-center gap-2 font-serif text-xl font-bold text-neutral-950">
              <ShieldCheck className="w-5 h-5" />
              Chính sách Affiliate &amp; Nội dung
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Một số liên kết mua hàng trên website là liên kết tiếp thị liên
              kết (Shopee, TikTok Shop, Lazada). Khi bạn mua qua link, gia đình
              nhận được khoản hoa hồng nhỏ để duy trì website mà không làm tăng
              giá sản phẩm.
            </p>
            <p className="text-xs text-neutral-500">
              * Chúng mình cam kết không nhận viết bài sai sự thật về chất lượng
              sản phẩm.
            </p>
          </div>
        </div>
      </main>

      <Footer categories={categories} />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ContactContent />
    </Suspense>
  );
}
