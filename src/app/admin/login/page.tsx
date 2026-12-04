"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) {
      setError(
        "Chưa cấu hình NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY trong .env.local."
      );
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError("Email hoặc mật khẩu không chính xác.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Có lỗi xảy ra khi đăng nhập.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Quay lại trang chủ
        </Link>

        <div className="bento-card p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-500 font-semibold">
            <Lock className="w-3.5 h-3.5" />
            Quản trị viên
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 mt-2">
            Gia Đình Trang Sỹ
          </h1>
          <p className="text-sm text-neutral-600 mt-1">
            Đăng nhập để viết bài review và quản lý link Affiliate.
          </p>

          {!configured && (
            <div className="mt-4 p-3.5 border border-dashed border-neutral-900 bg-neutral-50 text-xs text-neutral-700 leading-relaxed">
              <strong>Lưu ý:</strong> Bạn chưa cấu hình Supabase trong{" "}
              <code>.env.local</code>. Hãy tạo project Supabase, chạy file{" "}
              <code>supabase/schema.sql</code> và điền biến môi trường để sử
              dụng trang Admin.
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 border border-dashed border-neutral-950 bg-neutral-950 text-white text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@giadinhtrangsy.vn"
                className="w-full px-3.5 py-2.5 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
                Mật khẩu
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 text-xs font-semibold uppercase tracking-widest bg-neutral-950 text-white hover:bg-neutral-800 disabled:opacity-50 transition-colors"
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập Admin"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
