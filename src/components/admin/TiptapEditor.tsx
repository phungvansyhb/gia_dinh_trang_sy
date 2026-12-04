"use client";

import { useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  ImagePlus,
  Link2,
  Table as TableIcon,
  Plus,
  Trash2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface TiptapEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export function TiptapEditor({ value, onChange }: TiptapEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Image.configure({
        HTMLAttributes: {
          class: "w-full h-auto border border-dashed border-neutral-300 my-4",
        },
      }),
      Link.configure({
        openOnClick: false,
      }),
      Table.configure({
        resizable: false,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({
        placeholder:
          "Viết nội dung bài review chi tiết tại đây... Bạn có thể chèn ảnh thực tế và bảng so sánh sản phẩm.",
      }),
    ],
    content: value,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "review-prose min-h-[360px] p-4 sm:p-5 focus:outline-none bg-white",
      },
    },
  });

  if (!editor) {
    return (
      <div className="border border-dashed border-neutral-400 p-6 text-xs text-neutral-500">
        Đang khởi tạo trình soạn thảo...
      </div>
    );
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop() || "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
      const filePath = `articles/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("review-images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("review-images")
        .getPublicUrl(filePath);

      editor.chain().focus().setImage({ src: data.publicUrl }).run();
    } catch {
      alert("Không thể tải ảnh lên. Vui lòng kiểm tra bucket review-images trên Supabase.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSetLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Nhập đường dẫn URL:", previousUrl || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const ToolbarBtn = ({
    active,
    onClick,
    title,
    children,
  }: {
    active?: boolean;
    onClick: () => void;
    title: string;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`p-2 text-xs border transition-colors ${
        active
          ? "bg-neutral-950 text-white border-neutral-950"
          : "bg-white text-neutral-700 border-dashed border-neutral-300 hover:border-neutral-950"
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="border border-dashed border-neutral-400 bg-white">
      {/* Toolbar */}
      <div className="p-2.5 border-b border-dashed border-neutral-300 bg-neutral-50 flex flex-wrap items-center gap-1.5 sticky top-16 z-20">
        <ToolbarBtn
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          title="Tiêu đề lớn (H2)"
        >
          <Heading2 className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          active={editor.isActive("heading", { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          title="Tiêu đề nhỏ (H3)"
        >
          <Heading3 className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
          title="In đậm"
        >
          <Bold className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          title="In nghiêng"
        >
          <Italic className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          title="Danh sách chấm"
        >
          <List className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          title="Danh sách số"
        >
          <ListOrdered className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          title="Trích dẫn nổi bật"
        >
          <Quote className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          active={editor.isActive("link")}
          onClick={handleSetLink}
          title="Chèn liên kết"
        >
          <Link2 className="w-4 h-4" />
        </ToolbarBtn>

        {/* Image Upload */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
        <ToolbarBtn
          onClick={() => fileInputRef.current?.click()}
          title="Tải ảnh vào bài viết"
        >
          <span className="inline-flex items-center gap-1">
            <ImagePlus className="w-4 h-4" />
            <span className="hidden sm:inline">
              {uploading ? "Đang tải..." : "Ảnh"}
            </span>
          </span>
        </ToolbarBtn>

        {/* Comparison Table Controls */}
        <div className="h-5 w-px bg-neutral-300 mx-1" />
        <ToolbarBtn
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
          title="Chèn bảng so sánh sản phẩm"
        >
          <span className="inline-flex items-center gap-1">
            <TableIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Bảng so sánh</span>
          </span>
        </ToolbarBtn>

        {editor.isActive("table") && (
          <>
            <ToolbarBtn
              onClick={() => editor.chain().focus().addRowAfter().run()}
              title="Thêm hàng"
            >
              <span className="inline-flex items-center gap-0.5 text-[11px]">
                <Plus className="w-3 h-3" /> Hàng
              </span>
            </ToolbarBtn>
            <ToolbarBtn
              onClick={() => editor.chain().focus().addColumnAfter().run()}
              title="Thêm cột"
            >
              <span className="inline-flex items-center gap-0.5 text-[11px]">
                <Plus className="w-3 h-3" /> Cột
              </span>
            </ToolbarBtn>
            <ToolbarBtn
              onClick={() => editor.chain().focus().deleteTable().run()}
              title="Xóa bảng"
            >
              <Trash2 className="w-4 h-4 text-neutral-900" />
            </ToolbarBtn>
          </>
        )}
      </div>

      {/* Editor Area */}
      <EditorContent editor={editor} />
    </div>
  );
}
