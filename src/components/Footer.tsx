import Link from "next/link";
import { Category } from "@/types/database";

interface FooterProps {
  categories?: Category[];
}

export function Footer({ categories = [] }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-dashed border-neutral-300 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Brand */}
          <div className="md:col-span-5 bento-card p-5">
            <p className="font-serif text-xl font-bold text-neutral-950">
              Gia Đình Trang Sỹ
            </p>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              Nhật ký trải nghiệm và đánh giá thực tế các sản phẩm mẹ &amp; bé.
              Mọi bài viết đều dựa trên quá trình sử dụng thật của gia đình,
              giúp ba mẹ chọn đúng đồ tốt, tránh lãng phí.
            </p>
          </div>

          {/* Categories */}
          <div className="md:col-span-4 bento-card p-5">
            <p className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-3">
              Chuyên mục Review
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/danh-muc/${cat.slug}`}
                    className="text-neutral-700 hover:text-neutral-950 hover:underline decoration-dashed underline-offset-4"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info & Admin */}
          <div className="md:col-span-3 bento-card p-5 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-3">
                Thông tin
              </p>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>
                  <Link
                    href="/gioi-thieu"
                    className="hover:text-neutral-950 hover:underline decoration-dashed underline-offset-4"
                  >
                    Về chúng tôi
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lien-he"
                    className="hover:text-neutral-950 hover:underline decoration-dashed underline-offset-4"
                  >
                    Chính sách &amp; Hợp tác
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="hover:text-neutral-950 hover:underline decoration-dashed underline-offset-4"
                  >
                    Quản trị viên (Admin)
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-dashed border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © 2026 Gia Đình Trang Sỹ. All rights reserved.
          </p>
          <p>
            * Một số liên kết mua hàng là Affiliate link — gia đình có thể nhận
            hoa hồng nhỏ mà không làm tăng giá sản phẩm của bạn.
          </p>
        </div>
      </div>
    </footer>
  );
}
