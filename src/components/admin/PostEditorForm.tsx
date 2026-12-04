"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Upload, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Category, Post, PostStatus } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import { TiptapEditor } from "@/components/admin/TiptapEditor";

interface AffiliateDraft {
  id?: string;
  platform: string;
  label: string;
  url: string;
  price_text: string;
}

interface PostEditorFormProps {
  categories: Category[];
  initialPost?: Post | null;
}

const PLATFORMS = ["Shopee", "TikTok Shop", "Lazada", "Tiki", "Khác"];

export function PostEditorForm({
  categories,
  initialPost,
}: PostEditorFormProps) {
  const router = useRouter();
  const isEditing = Boolean(initialPost);

  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [slugManual, setSlugManual] = useState(Boolean(initialPost));
  const [categoryId, setCategoryId] = useState(
    initialPost?.category_id || categories[0]?.id || ""
  );
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [coverImage, setCoverImage] = useState(initialPost?.cover_image || "");
  const [productName, setProductName] = useState(
    initialPost?.product_name || ""
  );
  const [rating, setRating] = useState<number>(
    initialPost?.rating ? Number(initialPost.rating) : 4.5
  );
  const [pros, setPros] = useState<string[]>(
    initialPost?.pros && initialPost.pros.length > 0 ? initialPost.pros : [""]
  );
  const [cons, setCons] = useState<string[]>(
    initialPost?.cons && initialPost.cons.length > 0 ? initialPost.cons : [""]
  );
  const [affiliateLinks, setAffiliateLinks] = useState<AffiliateDraft[]>(
    initialPost?.affiliate_links && initialPost.affiliate_links.length > 0
      ? initialPost.affiliate_links.map((l) => ({
          id: l.id,
          platform: l.platform,
          label: l.label,
          url: l.url,
          price_text: l.price_text || "",
        }))
      : [{ platform: "Shopee", label: "", url: "", price_text: "" }]
  );
  const [content, setContent] = useState(initialPost?.content || "");
  const [tiktokUrl, setTiktokUrl] = useState(initialPost?.tiktok_url || "");
  const [facebookUrl, setFacebookUrl] = useState(
    initialPost?.facebook_url || ""
  );
  const [isFeatured, setIsFeatured] = useState(
    initialPost?.is_featured || false
  );
  const [status, setStatus] = useState<PostStatus>(
    initialPost?.status || "published"
  );

  const [uploadingCover, setUploadingCover] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugManual) {
      setSlug(slugify(val));
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const filePath = `covers/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("review-images")
        .upload(filePath, file);
      if (upErr) throw upErr;
      const { data } = supabase.storage
        .from("review-images")
        .getPublicUrl(filePath);
      setCoverImage(data.publicUrl);
    } catch {
      setError("Lỗi tải ảnh bìa. Kiểm tra cấu hình Storage bucket review-images.");
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      setError("Vui lòng nhập tiêu đề và đường dẫn (slug).");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const supabase = createClient();
      const cleanPros = pros.map((p) => p.trim()).filter(Boolean);
      const cleanCons = cons.map((c) => c.trim()).filter(Boolean);

      const postPayload = {
        title: title.trim(),
        slug: slug.trim(),
        excerpt: excerpt.trim() || null,
        content,
        cover_image: coverImage.trim() || null,
        category_id: categoryId || null,
        product_name: productName.trim() || null,
        rating,
        pros: cleanPros,
        cons: cleanCons,
        is_featured: isFeatured,
        status,
        tiktok_url: tiktokUrl.trim() || null,
        facebook_url: facebookUrl.trim() || null,
        published_at:
          status === "published"
            ? initialPost?.published_at || new Date().toISOString()
            : null,
      };

      let postId = initialPost?.id;

      if (isEditing && postId) {
        const { error: updateErr } = await supabase
          .from("posts")
          .update(postPayload)
          .eq("id", postId);
        if (updateErr) throw updateErr;

        // Replace affiliate links cleanly
        await supabase.from("affiliate_links").delete().eq("post_id", postId);
      } else {
        const { data: inserted, error: insertErr } = await supabase
          .from("posts")
          .insert(postPayload)
          .select("id")
          .single();
        if (insertErr || !inserted) throw insertErr;
        postId = inserted.id;
      }

      const validLinks = affiliateLinks
        .filter((l) => l.url.trim() && l.label.trim())
        .map((l, idx) => ({
          post_id: postId,
          platform: l.platform,
          label: l.label.trim(),
          url: l.url.trim(),
          price_text: l.price_text.trim() || null,
          sort_order: idx + 1,
        }));

      if (validLinks.length > 0) {
        const { error: linkErr } = await supabase
          .from("affiliate_links")
          .insert(validLinks);
        if (linkErr) throw linkErr;
      }

      router.push("/admin");
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Không thể lưu bài viết.";
      setError(msg);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Danh sách bài viết
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950">
            {isEditing ? "Chỉnh sửa bài Review" : "Viết bài Review mới"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as PostStatus)}
            className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider border border-dashed border-neutral-400 bg-white focus:border-neutral-950 focus:outline-none"
          >
            <option value="published">Xuất bản ngay</option>
            <option value="draft">Lưu nháp</option>
          </select>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? "Đang lưu..." : "Lưu bài viết"}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 border border-dashed border-neutral-950 bg-neutral-950 text-white text-xs">
          {error}
        </div>
      )}

      {/* Basic Info Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bento-card p-5 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
              Tiêu đề bài Review *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Ví dụ: Review chi tiết bỉm đêm Momo Rabbit sau 3 tháng dùng..."
              className="w-full px-3.5 py-2.5 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
                Đường dẫn (Slug) *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugManual(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="review-bim-dem-momo-rabbit"
                className="w-full px-3.5 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
                Chuyên mục
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-dashed border-neutral-400 bg-white focus:border-neutral-950 focus:outline-none"
              >
                <option value="">-- Chọn chuyên mục --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
              Mô tả ngắn (Excerpt / SEO)
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Tóm tắt ngắn gọn trải nghiệm của mẹ để hiển thị ngoài trang chủ..."
              className="w-full px-3.5 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
                Link Video TikTok (@tiemdomevoi)
              </label>
              <input
                type="url"
                value={tiktokUrl}
                onChange={(e) => setTiktokUrl(e.target.value)}
                placeholder="https://www.tiktok.com/@tiemdomevoi/video/..."
                className="w-full px-3.5 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
                Link Bài viết Facebook (Voi&apos;s Little Corner)
              </label>
              <input
                type="url"
                value={facebookUrl}
                onChange={(e) => setFacebookUrl(e.target.value)}
                placeholder="https://www.facebook.com/meemvoi.9902/posts/..."
                className="w-full px-3.5 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Cover & Featured */}
        <div className="lg:col-span-4 bento-card p-5 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
              Ảnh bìa bài viết
            </label>
            {coverImage && (
              <div className="mb-2 border border-dashed border-neutral-300 overflow-hidden aspect-[16/10] bg-neutral-100">
                <img
                  src={coverImage}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex items-center gap-2">
              <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-dashed border-neutral-400 hover:border-neutral-950 bg-neutral-50">
                <Upload className="w-3.5 h-3.5" />
                {uploadingCover ? "Đang tải..." : "Tải ảnh lên"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>
            </div>
            <input
              type="url"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="Hoặc dán URL ảnh..."
              className="mt-2 w-full px-3 py-1.5 text-xs border border-dashed border-neutral-300 focus:border-neutral-950 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2.5 pt-2 border-t border-dashed border-neutral-200 cursor-pointer">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="w-4 h-4 accent-neutral-950"
            />
            <span className="text-xs font-medium text-neutral-800">
              Ghim làm bài nổi bật (Hero Spotlight)
            </span>
          </label>
        </div>
      </div>

      {/* Product Rating + Pros & Cons */}
      <div className="bento-card p-5 space-y-5">
        <h2 className="font-serif text-lg font-bold text-neutral-950 border-b border-dashed border-neutral-200 pb-2">
          Thông tin sản phẩm &amp; Chấm điểm
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
              Tên sản phẩm
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Ví dụ: Bỉm đêm Momo Rabbit (Hàn Quốc)"
              className="w-full px-3.5 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700 mb-1.5">
              Điểm sao (0 - 5)
            </label>
            <input
              type="number"
              min={0}
              max={5}
              step={0.5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full px-3.5 py-2 text-sm border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Pros */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-wider font-semibold text-neutral-800">
                Ưu điểm
              </label>
              <button
                type="button"
                onClick={() => setPros([...pros, ""])}
                className="text-xs inline-flex items-center gap-1 px-2 py-1 border border-dashed border-neutral-400 hover:border-neutral-950"
              >
                <Plus className="w-3 h-3" /> Thêm
              </button>
            </div>
            {pros.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => {
                    const next = [...pros];
                    next[idx] = e.target.value;
                    setPros(next);
                  }}
                  placeholder={`Ưu điểm ${idx + 1}...`}
                  className="flex-1 px-3 py-2 text-sm border border-dashed border-neutral-300 focus:border-neutral-950 focus:outline-none"
                />
                {pros.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setPros(pros.filter((_, i) => i !== idx))}
                    className="p-2 text-neutral-400 hover:text-neutral-950"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Cons */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-wider font-semibold text-neutral-800">
                Nhược điểm / Lưu ý
              </label>
              <button
                type="button"
                onClick={() => setCons([...cons, ""])}
                className="text-xs inline-flex items-center gap-1 px-2 py-1 border border-dashed border-neutral-400 hover:border-neutral-950"
              >
                <Plus className="w-3 h-3" /> Thêm
              </button>
            </div>
            {cons.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => {
                    const next = [...cons];
                    next[idx] = e.target.value;
                    setCons(next);
                  }}
                  placeholder={`Nhược điểm ${idx + 1}...`}
                  className="flex-1 px-3 py-2 text-sm border border-dashed border-neutral-300 focus:border-neutral-950 focus:outline-none"
                />
                {cons.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setCons(cons.filter((_, i) => i !== idx))}
                    className="p-2 text-neutral-400 hover:text-neutral-950"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Affiliate Links Manager */}
      <div className="bento-card p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-dashed border-neutral-200 pb-2">
          <h2 className="font-serif text-lg font-bold text-neutral-950">
            Link mua hàng Affiliate
          </h2>
          <button
            type="button"
            onClick={() =>
              setAffiliateLinks([
                ...affiliateLinks,
                { platform: "Shopee", label: "", url: "", price_text: "" },
              ])
            }
            className="text-xs inline-flex items-center gap-1 px-3 py-1.5 border border-dashed border-neutral-400 hover:border-neutral-950 font-medium"
          >
            <Plus className="w-3.5 h-3.5" /> Thêm link sàn
          </button>
        </div>

        <div className="space-y-3">
          {affiliateLinks.map((link, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 border border-dashed border-neutral-300 bg-neutral-50/50"
            >
              <select
                value={link.platform}
                onChange={(e) => {
                  const next = [...affiliateLinks];
                  next[idx].platform = e.target.value;
                  setAffiliateLinks(next);
                }}
                className="sm:col-span-2 px-2.5 py-2 text-xs border border-dashed border-neutral-400 bg-white"
              >
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={link.label}
                onChange={(e) => {
                  const next = [...affiliateLinks];
                  next[idx].label = e.target.value;
                  setAffiliateLinks(next);
                }}
                placeholder="Tên gian hàng (VD: Shopee Mall Chính Hãng)"
                className="sm:col-span-4 px-3 py-2 text-xs border border-dashed border-neutral-400 bg-white"
              />

              <input
                type="url"
                value={link.url}
                onChange={(e) => {
                  const next = [...affiliateLinks];
                  next[idx].url = e.target.value;
                  setAffiliateLinks(next);
                }}
                placeholder="https://shopee.vn/..."
                className="sm:col-span-3 px-3 py-2 text-xs border border-dashed border-neutral-400 bg-white"
              />

              <div className="sm:col-span-3 flex items-center gap-2">
                <input
                  type="text"
                  value={link.price_text}
                  onChange={(e) => {
                    const next = [...affiliateLinks];
                    next[idx].price_text = e.target.value;
                    setAffiliateLinks(next);
                  }}
                  placeholder="Giá (VD: 285.000đ)"
                  className="flex-1 px-3 py-2 text-xs border border-dashed border-neutral-400 bg-white"
                />
                {affiliateLinks.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setAffiliateLinks(
                        affiliateLinks.filter((_, i) => i !== idx)
                      )
                    }
                    className="p-2 text-neutral-400 hover:text-neutral-950"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WYSIWYG Content */}
      <div className="space-y-2">
        <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-700">
          Nội dung bài Review (WYSIWYG)
        </label>
        <TiptapEditor value={content} onChange={setContent} />
      </div>
    </form>
  );
}
