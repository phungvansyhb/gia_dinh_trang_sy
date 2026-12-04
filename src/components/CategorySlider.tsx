"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Category } from "@/types/database";
import { cn } from "@/lib/utils";

const FALLBACK_CATEGORY_IMAGES: Record<string, string> = {
  "bim-ta":
    "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80",
  "sua-dinh-duong":
    "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=900&q=80",
  "an-dam":
    "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=900&q=80",
  "xe-day-ghe-ngoi":
    "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80",
  "cham-soc-me":
    "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=80",
};

const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80";

interface CategorySliderProps {
  categories: Category[];
  postCounts?: Record<string, number>;
}

export function CategorySlider({
  categories,
  postCounts = {},
}: CategorySliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);

    // Estimate active slide index from scroll progress
    const maxScroll = Math.max(1, scrollWidth - clientWidth);
    const ratio = Math.min(1, Math.max(0, scrollLeft / maxScroll));
    const idx = Math.round(ratio * Math.max(0, categories.length - 1));
    setActiveIndex(idx);
  }, [categories.length]);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [updateScrollState]);

  const scrollBySlide = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-slide-card]");
    const step = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-slide-card]");
    const target = cards[index];
    if (!target) return;
    el.scrollTo({
      left: target.offsetLeft,
      behavior: "smooth",
    });
  };

  if (categories.length === 0) return null;

  return (
    <section aria-label="Khám phá theo chuyên mục">
      {/* Header & Controls */}
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
            Chuyên mục
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950 mt-0.5">
            Khám phá theo chủ đề
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBySlide("prev")}
            disabled={!canScrollLeft}
            aria-label="Chuyên mục trước"
            className={cn(
              "p-2 border border-dashed transition-colors bg-white",
              canScrollLeft
                ? "border-neutral-400 hover:border-neutral-950 text-neutral-950 cursor-pointer"
                : "border-neutral-200 text-neutral-300 cursor-not-allowed"
            )}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollBySlide("next")}
            disabled={!canScrollRight}
            aria-label="Chuyên mục tiếp theo"
            className={cn(
              "p-2 border border-dashed transition-colors bg-white",
              canScrollRight
                ? "border-neutral-400 hover:border-neutral-950 text-neutral-950 cursor-pointer"
                : "border-neutral-200 text-neutral-300 cursor-not-allowed"
            )}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Slider Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar pb-2"
      >
        {categories.map((cat, idx) => {
          const imageSrc =
            cat.image_url ||
            FALLBACK_CATEGORY_IMAGES[cat.slug] ||
            DEFAULT_FALLBACK_IMAGE;
          const count = postCounts[cat.id] ?? 0;

          return (
            <Link
              key={cat.id}
              href={`/danh-muc/${cat.slug}`}
              data-slide-card
              className="bento-card shrink-0 w-[78%] sm:w-[46%] lg:w-[31%] snap-start flex flex-col overflow-hidden group"
            >
              {/* Illustrative Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200 border-b border-dashed border-neutral-300">
                <img
                  src={imageSrc}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[12%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute top-2.5 left-2.5 bg-white/95 border border-dashed border-neutral-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-950">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                {count > 0 && (
                  <div className="absolute bottom-2.5 right-2.5 bg-neutral-950/90 text-white px-2.5 py-0.5 text-[11px] font-medium">
                    {count} bài review
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-4 flex flex-col flex-1 justify-between gap-3 bg-white">
                <div>
                  <h3 className="font-serif text-lg font-bold text-neutral-950 group-hover:underline decoration-dashed underline-offset-4">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                    {cat.description || "Xem tất cả bài review trong chuyên mục này."}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-dashed border-neutral-200 flex items-center justify-between text-xs font-semibold text-neutral-900">
                  <span>Xem chuyên mục</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pagination Dots */}
      {categories.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Chuyển tới ${cat.name}`}
              className={cn(
                "h-1.5 transition-all cursor-pointer",
                activeIndex === idx
                  ? "w-6 bg-neutral-950"
                  : "w-1.5 bg-neutral-300 hover:bg-neutral-500"
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
