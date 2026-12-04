# Requirements Analysis (`requirements.md`)

- **Phase**: `INCEPTION`
- **Stage**: `Requirements Analysis`
- **Analysis Depth**: `Comprehensive`
- **Status**: `Baseline Captured from /grill-me — Pending Final Gate 1 Review`

---

## 1. Functional Requirements (`FR-*`)

| ID | Title | Description | Priority |
| :--- | :--- | :--- | :--- |
| **`FR-01`** | **Blog Review Cá Nhân / Gia Đình** | Chỉ Admin viết bài review sản phẩm mẹ & bé; độc giả đọc bài, lọc theo chuyên mục và tìm kiếm theo từ khóa. | Must Have |
| **`FR-02`** | **Cấu trúc bài Review chuyên sâu** | Mỗi bài viết có điểm đánh giá sao (0–5), khối Ưu điểm / Nhược điểm (Pros & Cons), nội dung WYSIWYG và bảng so sánh sản phẩm cùng loại. | Must Have |
| **`FR-03`** | **Hộp Link Affiliate & Đếm Click** | Hiển thị danh sách link mua hàng (Shopee, TikTok Shop, Lazada, Tiki...) kèm giá tham khảo và ghi nhận lượt click qua Supabase RPC. | Must Have |
| **`FR-04`** | **Bình luận Facebook** | Tích hợp Facebook Comments Plugin dưới mỗi bài review để độc giả hỏi đáp bằng tài khoản Facebook. | Must Have |
| **`FR-05`** | **Trang Admin CMS & Thống kê** | Đăng nhập Supabase Auth tại `/admin`; Dashboard thống kê tổng bài viết, lượt xem, lượt click Affiliate; trình soạn thảo WYSIWYG (Tiptap) upload ảnh lên Supabase Storage. | Must Have |
| **`FR-06`** | **Trang Giới thiệu & Liên hệ** | Cung cấp trang `/gioi-thieu` (*Về Gia Đình Trang Sỹ*) và `/lien-he` (Chính sách minh bạch Affiliate & liên hệ hợp tác). | Should Have |

---

## 2. Non-Functional Requirements (`NFR-*`)

- **`NFR-01` (Mobile-First & Performance)**: Giao diện ưu tiên hiển thị mượt trên di động, tối ưu SSR/Metadata cho SEO bài viết review.
- **`NFR-02` (Security & RLS)**: Bật Row Level Security (RLS) trên Supabase; chỉ tài khoản `authenticated` mới có quyền thêm/sửa/xóa bài viết, chuyên mục và upload ảnh; public chỉ đọc bài `published` và tăng view/click qua RPC `SECURITY DEFINER`.
- **`NFR-03` (Graceful Fallback)**: Khi chưa cấu hình `.env.local` (Supabase), website tự động dùng dữ liệu mẫu (`mock-data.ts`) để xem trước giao diện không lỗi.

---

## 3. Technical Constraints (`CON-*`) & Prerequisites (`PRE-*`)

- **`CON-01`**: Next.js 16.5.0 (App Router) với `cacheComponents: true` — mọi truy cập `params`, `searchParams`, `cookies()` phải nằm trong `<Suspense>`.
- **`CON-02`**: Giao diện tuân thủ tông trắng - đen tối giản, Bento layout, `border-dashed`, font `Playfair Display` (tiêu đề) & `Be Vietnam Pro` (nội dung).
- **`PRE-01`**: Cần project Supabase (chạy `supabase/schema.sql`) và biến môi trường trong `.env.local` cho môi trường production.

---

## 4. Exclusions (`EX-*`) & Success Criteria (`SC-*`)

- **`EX-01`**: Không có giỏ hàng/thanh toán trực tiếp; không cho phép người dùng ngoài đăng ký tài khoản viết bài.
- **`SC-01`**: `npm run build` và `npm run lint` pass không lỗi; luồng đọc bài, tìm kiếm, đếm view/click và quản trị `/admin` hoạt động ổn định.

---

## 5. Clarified Decisions Log

| Question / Topic | Selected Option | Impacted Requirements |
| :--- | :--- | :--- |
| Mô hình hoạt động | Blog cá nhân/gia đình + link Affiliate | `FR-01`, `FR-03`, `EX-01` |
| Quản lý nội dung | Admin CMS trực quan trên web (Supabase) | `FR-05`, `NFR-02` |
| Bình luận độc giả | Facebook Comments Plugin | `FR-04` |
| Phong cách thiết kế | Trắng - Đen tối giản, Bento, dashed border, Be Vietnam Pro + Playfair Display, Mobile-first | `CON-02`, `NFR-01` |
