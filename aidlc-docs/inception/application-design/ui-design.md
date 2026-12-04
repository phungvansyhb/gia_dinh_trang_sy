# UI/UX Design Specification (`ui-design.md`)

- **Phase**: `INCEPTION`
- **Stage**: `Stage 1.4 — Application & UI Design`
- **Design System**: `Monochrome Bento Dashed (Mobile-First)`
- **Status**: `Validated via /grill-me`

---

## 1. Clarified UI Design Decisions

| Dimension | Selection | Specification Summary |
| :--- | :--- | :--- |
| **Target UI Surfaces** | Public Blog + Admin CMS | Trang chủ Bento, Chi tiết Review, Danh mục, Tìm kiếm, Giới thiệu, Liên hệ, Admin CMS |
| **Visual Aesthetic** | Trắng - Đen tối giản + Nền phụ xám | Nền chính `#FFFFFF`, nền phụ xám `#F4F4F5` (`--surface-secondary`), chữ chính `#0A0A0A`, chữ phụ `#525252`, viền `1px dashed #A3A3A3` (hover `#0A0A0A`) |
| **Typography & Layout** | Playfair Display + Be Vietnam Pro | Tiêu đề dùng `Playfair Display` (serif), nội dung dùng `Be Vietnam Pro` (sans); ưu tiên Mobile-first |

---

## 2. Design Tokens

```css
:root {
  --background: #ffffff;
  --surface-secondary: #f4f4f5;
  --foreground: #0a0a0a;
  --muted: #525252;
  --border-dashed: #a3a3a3;
  --font-sans: var(--font-be-vietnam-pro), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-playfair-display), ui-serif, Georgia, serif;
}
```

---

## 3. Surface-by-Surface Component Specs
1. **Bento Cards (`.bento-card`)**: Nền trắng `#ffffff` nổi bật trên nền phụ xám `#f4f4f5`, viền `1px dashed #a3a3a3`, chuyển sang `#0a0a0a` khi hover, không bo tròn quá mức để giữ nét tạp chí tối giản.
2. **Category Slider (`CategorySlider`)**: Dạng slide trượt ngang (snap scroll + nút Prev/Next + chấm phân trang), mỗi chuyên mục có ảnh minh họa `16:10`, số thứ tự, số lượng bài review, mô tả ngắn và nút điều hướng.
3. **Review Card**: Ảnh bìa 16:10, huy hiệu điểm sao góc trên phải, tag chuyên mục dashed, tiêu đề Playfair Display, nút đọc ngay.
4. **Rating & Pros/Cons Box**: Hiển thị sao đánh giá + điểm số `X.X/5` và 2 cột Ưu điểm / Điểm cần lưu ý.
5. **Comparison Table (`.review-prose table`)**: Header nền đen chữ trắng, ô viền dashed, cuộn ngang mượt trên màn hình nhỏ.
6. **Affiliate Box**: Danh sách nút bấm nổi bật theo sàn (Shopee, TikTok Shop, Lazada) kèm giá tham khảo.
