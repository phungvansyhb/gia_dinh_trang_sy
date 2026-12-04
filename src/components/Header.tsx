"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { Category } from "@/types/database";
import { BRAND, SOCIAL_LINKS } from "@/lib/brand";
import { FacebookIcon, TikTokIcon } from "@/components/SocialIcons";

interface HeaderProps {
  categories?: Category[];
}

export function Header({ categories = [] }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/tim-kiem?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-dashed border-neutral-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="flex flex-col leading-none group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-neutral-950">
              {BRAND.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500 mt-1">
              by {BRAND.author}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-700">
            <Link
              href="/"
              className="hover:text-neutral-950 transition-colors"
            >
              Trang chủ
            </Link>
            <Link
              href="/gioi-thieu"
              className="hover:text-neutral-950 transition-colors"
            >
              Giới thiệu
            </Link>
            <Link
              href="/lien-he"
              className="hover:text-neutral-950 transition-colors"
            >
              Liên hệ
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={SOCIAL_LINKS.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={SOCIAL_LINKS.facebook.label}
              title={`Facebook: ${SOCIAL_LINKS.facebook.handle}`}
              className="hidden sm:inline-flex p-2 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-800 transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_LINKS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={SOCIAL_LINKS.tiktok.label}
              title={`TikTok: ${SOCIAL_LINKS.tiktok.handle}`}
              className="hidden sm:inline-flex p-2 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-800 transition-colors"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Tìm kiếm bài review"
              className="p-2 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-800 transition-colors"
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Mở menu"
              className="md:hidden p-2 border border-dashed border-neutral-300 hover:border-neutral-950 text-neutral-800 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form
            onSubmit={handleSearch}
            className="pb-4 pt-1 flex items-center gap-2"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên bỉm, sữa, xe đẩy, máy hút sữa..."
              autoFocus
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-dashed border-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 shrink-0 transition-colors"
            >
              Tìm kiếm
            </button>
          </form>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-dashed border-neutral-300 bg-white px-4 py-4 space-y-4">
          <div className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-dashed border-neutral-200"
            >
              Trang chủ
            </Link>
            <Link
              href="/gioi-thieu"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-dashed border-neutral-200"
            >
              Về {BRAND.name}
            </Link>
            <Link
              href="/lien-he"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-dashed border-neutral-200"
            >
              Chính sách &amp; Liên hệ
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SOCIAL_LINKS.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold border border-dashed border-neutral-400 hover:border-neutral-950"
            >
              <FacebookIcon className="w-3.5 h-3.5" />
              Facebook
            </a>
            <a
              href={SOCIAL_LINKS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold border border-dashed border-neutral-400 hover:border-neutral-950"
            >
              <TikTokIcon className="w-3.5 h-3.5" />
              TikTok {SOCIAL_LINKS.tiktok.handle}
            </a>
          </div>

          {categories.length > 0 && (
            <div>
              <p className="text-[11px] uppercase tracking-wider text-neutral-500 mb-2">
                Danh mục sản phẩm
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/danh-muc/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 text-xs border border-dashed border-neutral-400 hover:border-neutral-950"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
