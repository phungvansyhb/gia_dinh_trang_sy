"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-100 px-4 py-12">
      <div className="bento-card w-full max-w-md bg-white p-8 sm:p-10 text-center">
        <p className="font-serif text-6xl sm:text-7xl font-bold tracking-tight text-neutral-950">
          500
        </p>
        <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
          Đã có sự cố xảy ra từ hệ thống. Vui lòng thử lại sau.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
          >
            Quay về trang chủ
          </Link>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border border-dashed border-neutral-400 text-neutral-900 hover:border-neutral-950 transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    </main>
  );
}
