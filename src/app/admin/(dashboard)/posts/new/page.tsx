import { createClient } from "@/lib/supabase/server";
import { Category } from "@/types/database";
import { PostEditorForm } from "@/components/admin/PostEditorForm";

export default async function NewPostPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  const categories = (data || []) as Category[];

  return <PostEditorForm categories={categories} />;
}
