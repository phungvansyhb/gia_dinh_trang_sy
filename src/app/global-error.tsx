"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen flex items-center justify-center bg-[#f4f4f5] text-[#0a0a0a] px-4 py-12 font-sans antialiased">
        <div className="w-full max-w-md bg-white border border-dashed border-[#a3a3a3] p-8 sm:p-10 text-center">
          <p className="font-serif text-6xl sm:text-7xl font-bold tracking-tight text-[#0a0a0a]">
            500
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#525252] leading-relaxed">
            Hệ thống đang gặp sự cố. Vui lòng tải lại hoặc quay về trang chủ.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#0a0a0a] text-white"
            >
              Quay về trang chủ
            </a>
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border border-dashed border-[#a3a3a3] text-[#0a0a0a]"
            >
              Thử lại
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
