import Link from "next/link";
import { Eye, MousePointerClick, FileText, PenSquare, Pencil, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { Post } from "@/types/database";
import { DeletePostButton } from "@/components/admin/DeletePostButton";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const { data: postsData } = await supabase
    .from("posts")
    .select("*, category:categories(*), affiliate_links(*)")
    .order("created_at", { ascending: false });

  const posts = (postsData || []) as Post[];

  const totalViews = posts.reduce((acc, p) => acc + (p.view_count || 0), 0);
  const totalClicks = posts.reduce(
    (acc, p) =>
      acc +
      (p.affiliate_links?.reduce((s, l) => s + (l.clicks || 0), 0) || 0),
    0
  );
  const publishedCount = posts.filter((p) => p.status === "published").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
            Bảng điều khiển
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 mt-0.5">
            Tổng quan &amp; Thống kê
          </h1>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800"
        >
          <PenSquare className="w-4 h-4" />
          Viết bài review mới
        </Link>
      </div>

      {/* Bento Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bento-card p-5">
          <div className="flex items-center justify-between text-neutral-500 text-xs uppercase tracking-wider font-semibold">
            <span>Tổng bài viết</span>
            <FileText className="w-4 h-4" />
          </div>
          <p className="font-serif text-3xl font-bold text-neutral-950 mt-3">
            {posts.length}
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            {publishedCount} đã xuất bản · {posts.length - publishedCount} bản nháp
          </p>
        </div>

        <div className="bento-card p-5">
          <div className="flex items-center justify-between text-neutral-500 text-xs uppercase tracking-wider font-semibold">
            <span>Tổng lượt xem</span>
            <Eye className="w-4 h-4" />
          </div>
          <p className="font-serif text-3xl font-bold text-neutral-950 mt-3">
            {totalViews.toLocaleString("vi-VN")}
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            Lượt đọc bài review trên toàn trang
          </p>
        </div>

        <div className="bento-card p-5">
          <div className="flex items-center justify-between text-neutral-500 text-xs uppercase tracking-wider font-semibold">
            <span>Lượt click Affiliate</span>
            <MousePointerClick className="w-4 h-4" />
          </div>
          <p className="font-serif text-3xl font-bold text-neutral-950 mt-3">
            {totalClicks.toLocaleString("vi-VN")}
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            Tổng lượt bấm sang Shopee / TikTok / Lazada
          </p>
        </div>
      </div>

      {/* Posts List */}
      <div className="bento-card overflow-hidden">
        <div className="px-5 py-4 border-b border-dashed border-neutral-300 flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold text-neutral-950">
            Danh sách bài viết
          </h2>
        </div>

        {posts.length === 0 ? (
          <div className="p-10 text-center text-sm text-neutral-500">
            Chưa có bài viết nào. Hãy bấm &ldquo;Viết bài review mới&rdquo; để bắt đầu!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-dashed border-neutral-300 bg-neutral-50 text-[11px] uppercase tracking-wider text-neutral-500">
                  <th className="py-3 px-4 font-semibold">Bài viết</th>
                  <th className="py-3 px-4 font-semibold">Danh mục</th>
                  <th className="py-3 px-4 font-semibold">Trạng thái</th>
                  <th className="py-3 px-4 font-semibold text-right">Lượt xem</th>
                  <th className="py-3 px-4 font-semibold text-right">Click Aff</th>
                  <th className="py-3 px-4 font-semibold text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashed divide-neutral-200">
                {posts.map((post) => {
                  const postClicks =
                    post.affiliate_links?.reduce(
                      (sum, l) => sum + (l.clicks || 0),
                      0
                    ) || 0;
                  return (
                    <tr key={post.id} className="hover:bg-neutral-50/70">
                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="font-medium text-neutral-950 line-clamp-1">
                          {post.title}
                        </p>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          {formatDate(post.created_at)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-neutral-600">
                        {post.category?.name || "—"}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 border border-dashed ${
                            post.status === "published"
                              ? "border-neutral-950 bg-neutral-950 text-white"
                              : "border-neutral-400 text-neutral-600 bg-white"
                          }`}
                        >
                          {post.status === "published" ? "Đã đăng" : "Nháp"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-medium text-neutral-800">
                        {post.view_count.toLocaleString("vi-VN")}
                      </td>
                      <td className="py-3.5 px-4 text-right font-medium text-neutral-800">
                        {postClicks.toLocaleString("vi-VN")}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          {post.status === "published" && (
                            <Link
                              href={`/review/${post.slug}`}
                              target="_blank"
                              title="Xem bài viết"
                              className="p-1.5 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-600 hover:text-neutral-950"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                          )}
                          <Link
                            href={`/admin/posts/${post.id}`}
                            title="Chỉnh sửa"
                            className="p-1.5 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-600 hover:text-neutral-950"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Link>
                          <DeletePostButton
                            postId={post.id}
                            postTitle={post.title}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
