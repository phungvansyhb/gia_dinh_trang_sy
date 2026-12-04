# User Stories (`user-stories.md`)

- **Phase**: `INCEPTION`
- **Stage**: `User Stories`
- **Traceability**: Mapped to [`requirements.md`](../requirements/requirements.md)

---

## `US-01`: Đọc bài review và xem ưu/nhược điểm trên điện thoại (`FR-01`, `FR-02`, `NFR-01`)
**As a** mẹ bỉm sữa dùng điện thoại,
**I want** lướt xem các bài review theo bố cục Bento gọn gàng và đọc nhanh điểm sao + ưu/nhược điểm,
**So that** mình dễ dàng quyết định sản phẩm có phù hợp với bé hay không.

### Acceptance Criteria
- **Given** người dùng truy cập trang chủ `/` trên màn hình mobile,
- **When** chọn một bài review bất kỳ,
- **Then** trang chi tiết `/review/[slug]` hiển thị rõ tiêu đề Playfair Display, khối điểm sao, 2 cột Ưu điểm / Nhược điểm, bảng so sánh (nếu có),
- **And** lượt xem bài viết được tăng tự động qua `/api/posts/view`.

---

## `US-02`: Mua sản phẩm chính hãng qua link Affiliate (`FR-03`)
**As a** độc giả sau khi đọc xong bài review,
**I want** bấm vào link gian hàng chính hãng (Shopee, TikTok Shop, Lazada...) kèm giá tham khảo,
**So that** mình mua đúng sản phẩm uy tín.

### Acceptance Criteria
- **Given** bài viết có gắn ít nhất 1 link Affiliate,
- **When** người dùng bấm nút "Xem giá ngay",
- **Then** hệ thống gửi yêu cầu đếm click tới `/api/affiliate/click` và mở trang sàn TMĐT trong tab mới.

---

## `US-03`: Quản trị viên đăng & sửa bài review (`FR-05`)
**As an** Admin (Gia Đình Trang Sỹ),
**I want** đăng nhập `/admin`, soạn bài bằng trình soạn thảo WYSIWYG, tải ảnh, tạo bảng so sánh và gắn link Affiliate,
**So that** mình xuất bản bài mới nhanh chóng mà không cần sửa code.

### Acceptance Criteria
- **Given** Admin đăng nhập thành công tại `/admin/login`,
- **When** điền thông tin bài viết và nhấn "Lưu bài viết",
- **Then** bài viết và các link Affiliate được lưu vào Supabase,
- **And** hiển thị ngay trên trang chủ nếu trạng thái là `published`.
