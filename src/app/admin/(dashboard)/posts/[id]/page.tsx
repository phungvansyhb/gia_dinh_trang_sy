import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Category, Post } from "@/types/database";
import { PostEditorForm } from "@/components/admin/PostEditorForm";

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: EditPostPageProps) {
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
