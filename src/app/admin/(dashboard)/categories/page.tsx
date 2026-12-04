"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Category } from "@/types/database";
import { slugify } from "@/lib/utils";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadCategories = async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });
    setCategories((data || []) as Category[]);
    setLoading(false);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from("categories").insert({
      name: name.trim(),
      slug: slugify(name.trim()),
      description: description.trim() || null,
      sort_order: categories.length + 1,
    });
    setName("");
    setDescription("");
    setSaving(false);
    loadCategories();
  };

  const handleDelete = async (id: string, catName: string) => {
    if (!window.confirm(`Xóa chuyên mục "${catName}"?`)) return;
    const supabase = createClient();
    await supabase.from("categories").delete().eq("id", id);
    loadCategories();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
          Cấu trúc nội dung
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 mt-0.5">
          Quản lý chuyên mục
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Add Category Form */}
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 bento-card p-5 space-y-4 h-fit"
        >
          <h2 className="font-serif text-lg font-bold text-neutral-950">
            Thêm chuyên mục mới
          </h2>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1">
              Tên chuyên mục *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Đồ chơi giáo dục"
              className="w-full px-3 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1">
              Mô tả ngắn
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả nội dung chuyên mục..."
              className="w-full px-3 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            {saving ? "Đang thêm..." : "Thêm chuyên mục"}
          </button>
        </form>

        {/* Categories List */}
        <div className="lg:col-span-8 bento-card overflow-hidden">
          <div className="px-5 py-4 border-b border-dashed border-neutral-300">
            <h2 className="font-serif text-lg font-bold text-neutral-950">
              Danh sách chuyên mục ({categories.length})
            </h2>
          </div>

          {loading ? (
            <div className="p-8 text-center text-xs text-neutral-500">
              Đang tải...
            </div>
          ) : categories.length === 0 ? (
            <div className="p-8 text-center text-xs text-neutral-500">
              Chưa có chuyên mục nào.
            </div>
          ) : (
            <ul className="divide-y divide-dashed divide-neutral-200">
              {categories.map((cat) => (
                <li
                  key={cat.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-neutral-50"
                >
                  <div>
                    <p className="font-medium text-neutral-950">{cat.name}</p>
                    <p className="text-xs text-neutral-500">/{cat.slug}</p>
                    {cat.description && (
                      <p className="text-xs text-neutral-600 mt-1">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(cat.id, cat.name)}
                    className="p-2 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-500 hover:text-neutral-950 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
