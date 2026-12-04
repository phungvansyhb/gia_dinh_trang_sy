# Gia Đình Trang Sỹ — Website Review Sản Phẩm Mẹ & Bé

Website blog review sản phẩm mẹ và bé theo phong cách **Bento Layout**, tông màu **trắng - đen tối giản**, viền **dashed border**, font chữ **Playfair Display** (tiêu đề) & **Be Vietnam Pro** (nội dung), ưu tiên **mobile-first**.

## Tech Stack
- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **Backend / CMS**: Supabase (PostgreSQL, Auth, Storage)
- **WYSIWYG Editor**: Tiptap (hỗ trợ tải ảnh & bảng so sánh sản phẩm)
- **Comments**: Facebook Comments Plugin

## Hướng dẫn cài đặt & chạy dự án

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Cấu hình Supabase
1. Tạo project mới trên [Supabase](https://supabase.com).
2. Mở **SQL Editor** và chạy toàn bộ nội dung file `supabase/schema.sql` để tạo bảng `categories`, `posts`, `affiliate_links`, chính sách RLS, bucket `review-images` và các hàm thống kê.
3. Vào **Authentication > Users** trên Supabase để tạo tài khoản Admin (email + mật khẩu).
4. Sao chép `.env.example` thành `.env.local` và điền thông tin:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_FACEBOOK_APP_ID=... # Tùy chọn, để bật Facebook Comments
   ```

> **Lưu ý:** Nếu chưa cấu hình `.env.local`, website vẫn chạy ở chế độ **Demo** với dữ liệu mẫu để bạn xem trước toàn bộ giao diện.

### 3. Chạy môi trường phát triển
```bash
npm run dev
```
Truy cập `http://localhost:3000` (trang chủ) hoặc `http://localhost:3000/admin` (trang quản trị).
