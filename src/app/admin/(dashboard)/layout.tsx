import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { LayoutDashboard, PenSquare, FolderOpen, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AdminSignOutButton } from "@/components/admin/AdminSignOutButton";

async function DynamicMarker() {
  await connection();
  return null;
}

async function AdminGuard({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50/40">
      <header className="sticky top-0 z-40 bg-white border-b border-dashed border-neutral-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link
              href="/admin"
              className="font-serif text-lg sm:text-xl font-bold text-neutral-950"
            >
              Admin · Trang Sỹ
            </Link>

            <nav className="hidden md:flex items-center gap-4 text-xs font-medium uppercase tracking-wider text-neutral-600">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 hover:text-neutral-950"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Tổng quan
              </Link>
              <Link
                href="/admin/posts/new"
                className="inline-flex items-center gap-1.5 hover:text-neutral-950"
              >
                <PenSquare className="w-3.5 h-3.5" />
                Viết bài mới
              </Link>
              <Link
                href="/admin/categories"
                className="inline-flex items-center gap-1.5 hover:text-neutral-950"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                Danh mục
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-700"
            >
              Xem web <ExternalLink className="w-3 h-3" />
            </Link>
            <AdminSignOutButton />
          </div>
        </div>

        {/* Mobile Admin Nav */}
        <div className="md:hidden border-t border-dashed border-neutral-200 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-neutral-700">
          <Link href="/admin" className="shrink-0 py-1">
            Tổng quan
          </Link>
          <Link href="/admin/posts/new" className="shrink-0 py-1">
            + Viết bài mới
          </Link>
          <Link href="/admin/categories" className="shrink-0 py-1">
            Danh mục
          </Link>
          <Link href="/" target="_blank" className="shrink-0 py-1">
            Xem web
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <DynamicMarker />
      </Suspense>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center text-sm text-neutral-500">
            Đang kiểm tra quyền truy cập...
          </div>
        }
      >
        <AdminGuard>{children}</AdminGuard>
      </Suspense>
    </>
  );
}
