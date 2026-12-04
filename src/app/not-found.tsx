import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Không tìm thấy trang",
  description: "Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-100 px-4 py-12">
      <div className="bento-card w-full max-w-md bg-white p-8 sm:p-10 text-center">
        <p className="font-serif text-6xl sm:text-7xl font-bold tracking-tight text-neutral-950">
          404
        </p>
        <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
          Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển.
        </p>
        <div className="mt-7">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
          >
            Quay về trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}
