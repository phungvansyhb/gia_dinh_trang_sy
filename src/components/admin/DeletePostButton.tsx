"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function DeletePostButton({
  postId,
  postTitle,
}: {
  postId: string;
  postTitle: string;
}) {
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!window.confirm(`Bạn chắc chắn muốn xóa bài "${postTitle}"?`)) return;
    setDeleting(true);
    const supabase = createClient();
    await supabase.from("posts").delete().eq("id", postId);
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={deleting}
      title="Xóa bài viết"
      className="p-1.5 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-500 hover:text-neutral-950 disabled:opacity-40"
    >
      <Trash2 className="w-3.5 h-3.5" />
    </button>
  );
}
