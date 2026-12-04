import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Category, Post } from "@/types/database";
import { PostEditorForm } from "@/components/admin/PostEditorForm";

export const metadata: Metadata = {
  title: "Chỉnh sửa bài viết",
  robots: {
    index: false,
    follow: false,
  },
};

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

async function EditPostContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: categoriesData }, { data: postData }] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("posts")
      .select("*, affiliate_links(*)")
      .eq("id", id)
      .single(),
  ]);

  if (!postData) {
    notFound();
  }

  return (
    <PostEditorForm
      categories={(categoriesData || []) as Category[]}
      initialPost={postData as Post}
    />
  );
}

export default function EditPostPage({ params }: EditPostPageProps) {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-neutral-500">
          Đang tải nội dung bài viết...
        </div>
      }
    >
      <EditPostContent params={params} />
    </Suspense>
  );
}
