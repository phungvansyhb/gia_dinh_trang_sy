import { Category, Post } from "@/types/database";

export const MOCK_CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Bỉm & Tã",
    slug: "bim-ta",
    description:
      "Đánh giá thực tế các dòng bỉm dán, bỉm quần cho bé theo độ thấm hút, chống tràn và độ mỏng nhẹ.",
    image_url:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80",
    sort_order: 1,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "cat-2",
    name: "Sữa & Dinh dưỡng",
    slug: "sua-dinh-duong",
    description:
      "Review sữa công thức, vitamin D3K2, men vi sinh và thực phẩm bổ sung cho mẹ và bé.",
    image_url:
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=900&q=80",
    sort_order: 2,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "cat-3",
    name: "Ăn dặm",
    slug: "an-dam",
    description:
      "Ghế ăn dặm, nồi nấu cháo chậm, máy xay và dụng cụ ăn dặm đồng hành cùng con.",
    image_url:
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=900&q=80",
    sort_order: 3,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "cat-4",
    name: "Xe đẩy & Ghế ngồi",
    slug: "xe-day-ghe-ngoi",
    description:
      "Xe đẩy gấp gọn, địu trợ lực và ghế ngồi ô tô an toàn cho những chuyến đi.",
    image_url:
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80",
    sort_order: 4,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "cat-5",
    name: "Chăm sóc mẹ",
    slug: "cham-soc-me",
    description:
      "Máy hút sữa không dây, kem trị rạn và đồ dùng thiết yếu cho mẹ bầu & sau sinh.",
    image_url:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=80",
    sort_order: 5,
    created_at: "2026-01-01T00:00:00Z",
  },
];

export const MOCK_POSTS: Post[] = [
  {
    id: "post-1",
    title:
      "Review chi tiết bỉm đêm Momo Rabbit 2026: Có thực sự chống tràn suốt 12 tiếng?",
    slug: "review-chi-tiet-bim-dem-momo-rabbit",
    excerpt:
      "Trải nghiệm thực tế sau 3 bịch bỉm đêm cho bé 9 tháng tuổi ngủ xuyên đêm, so sánh trực tiếp với Merries và Moony.",
    cover_image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
    category_id: "cat-1",
    category: MOCK_CATEGORIES[0],
    product_name: "Bỉm đêm Momo Rabbit (Hàn Quốc)",
    rating: 4.5,
    pros: [
      "Lõi thấm hút dày dặn hơn bản thường, bé tè 3-4 lần qua đêm vẫn khô ráo.",
      "Đai chun bụng mềm, co giãn tốt, không để lại vết hằn đỏ trên đùi bé.",
      "Thiết kế tối giản, có vạch báo đầy và băng dính cuộn bỉm tiện lợi.",
    ],
    cons: [
      "Giá thành nhỉnh hơn các dòng bỉm nội địa Trung hoặc bỉm thường.",
      "Form hơi ôm, bé mũm mĩm nên cân nhắc tăng 1 size.",
    ],
    is_featured: true,
    status: "published",
    view_count: 1420,
    published_at: "2026-11-28T09:00:00Z",
    created_at: "2026-11-28T09:00:00Z",
    updated_at: "2026-11-28T09:00:00Z",
    content: `
      <h2>1. Vì sao nhà Trang Sỹ quyết định đổi sang bỉm đêm chuyên dụng?</h2>
      <p>Khi bé bước vào giai đoạn 8-9 tháng, lượng sữa cữ tối tăng lên khiến bỉm ban ngày thường xuyên bị tràn lưng vào khoảng 4-5 giờ sáng. Sau khi thử qua nhiều loại, gia đình mình đã dùng liên tiếp 3 bịch <strong>Momo Rabbit bản đêm</strong> để kiểm chứng.</p>
      <h2>2. Đánh giá độ thấm hút và bề mặt tiếp xúc</h2>
      <p>Điểm ấn tượng nhất là bề mặt 3D không dệt rất mịn. Sáng dậy sờ tay vào mặt trong vẫn khô ráo, không bị vón cục hay xệ đáy dù bỉm nặng trĩu.</p>
      <h2>3. Bảng so sánh nhanh 3 dòng bỉm đêm phổ biến</h2>
      <table>
        <thead>
          <tr>
            <th>Tiêu chí</th>
            <th>Momo Rabbit Đêm</th>
            <th>Merries First Premium</th>
            <th>Moony Natural</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Độ mỏng</td>
            <td>Trung bình (chuyên đêm)</td>
            <td>Mỏng nhẹ</td>
            <td>Mềm, hơi dày</td>
          </tr>
          <tr>
            <td>Chống tràn 10-12h</td>
            <td>9.5/10</td>
            <td>8.5/10</td>
            <td>9/10</td>
          </tr>
          <tr>
            <td>Giá tham khảo / miếng</td>
            <td>~7.500đ</td>
            <td>~9.000đ</td>
            <td>~8.500đ</td>
          </tr>
        </tbody>
      </table>
      <h2>4. Kết luận: Có nên mua không?</h2>
      <p>Nếu mẹ đang tìm một chiếc bỉm đêm ổn định, chun mềm và không bị tràn vách khi bé lật sấp lúc ngủ thì Momo Rabbit bản đêm rất đáng đầu tư.</p>
    `,
    affiliate_links: [
      {
        id: "aff-1",
        post_id: "post-1",
        platform: "Shopee",
        label: "Shopee Mall - Momo Rabbit Official",
        url: "https://shopee.vn",
        price_text: "285.000đ / bịch",
        clicks: 184,
        sort_order: 1,
        created_at: "2026-11-28T09:00:00Z",
      },
      {
        id: "aff-2",
        post_id: "post-1",
        platform: "TikTok Shop",
        label: "TikTok Shop Chính Hãng (Hay có voucher)",
        url: "https://www.tiktok.com",
        price_text: "269.000đ / bịch",
        clicks: 92,
        sort_order: 2,
        created_at: "2026-11-28T09:00:00Z",
      },
    ],
  },
  {
    id: "post-2",
    title:
      "Máy hút sữa rảnh tay Momcozy M5: Trợ thủ đắc lực cho mẹ bỉm vừa chăm con vừa làm việc",
    slug: "review-may-hut-sua-ranh-tay-momcozy-m5",
    excerpt:
      "Review công tâm sau 4 tháng kích sữa và duy trì sữa mẹ bằng Momcozy M5: độ ồn, lực hút và cách vệ sinh.",
    cover_image:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1200&q=80",
    category_id: "cat-5",
    category: MOCK_CATEGORIES[4],
    product_name: "Máy hút sữa không dây Momcozy M5",
    rating: 5.0,
    pros: [
      "Thiết kế giọt nước gọn nhẹ, nhét vừa áo ngực cho con bú, đi lại thoải mái.",
      "Phễu silicone mềm góc 105 độ, hút êm không bị đau đầu ti.",
      "Độ ồn thấp (~45dB), hút ban đêm không làm bé thức giấc.",
    ],
    cons: [
      "Nhiều chi tiết nhỏ cần tiệt trùng kỹ sau mỗi cữ hút.",
      "Không phù hợp nếu mẹ cần kích sữa cường độ cao như máy bệnh viện.",
    ],
    is_featured: false,
    status: "published",
    view_count: 980,
    published_at: "2026-11-20T09:00:00Z",
    created_at: "2026-11-20T09:00:00Z",
    updated_at: "2026-11-20T09:00:00Z",
    content: `
      <h2>1. Giải phóng đôi tay cho mẹ sau sinh</h2>
      <p>Trước đây mỗi lần ngồi ôm máy hút sữa có dây mất 30 phút khiến mình rất đau lưng. Chuyển sang <strong>Momcozy M5</strong> là quyết định sáng suốt nhất trong hành trình nuôi con bằng sữa mẹ.</p>
      <h2>2. Lực hút và thời lượng pin</h2>
      <p>Máy có 3 chế độ (kích thích, hút sâu, kết hợp) với 9 mức độ. Một lần sạc đầy dùng được khoảng 4-5 cữ hút (mỗi cữ 20 phút).</p>
    `,
    affiliate_links: [
      {
        id: "aff-3",
        post_id: "post-2",
        platform: "Shopee",
        label: "Shopee Mall - Momcozy Việt Nam",
        url: "https://shopee.vn",
        price_text: "3.290.000đ / máy đôi",
        clicks: 112,
        sort_order: 1,
        created_at: "2026-11-20T09:00:00Z",
      },
    ],
  },
  {
    id: "post-3",
    title:
      "Ghế ăn dặm Hanbei vs Joie Multiply: Chọn loại nào tiết kiệm mà dùng bền tới 3 tuổi?",
    slug: "so-sanh-ghe-an-dam-hanbei-va-joie",
    excerpt:
      "Đặt lên bàn cân chiếc ghế quốc dân giá rẻ và dòng ghế cao cấp đa năng để mẹ dễ chọn theo không gian nhà.",
    cover_image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80",
    category_id: "cat-3",
    category: MOCK_CATEGORIES[2],
    product_name: "Ghế ăn dặm Hanbei & Joie Multiply 6in1",
    rating: 4.5,
    pros: [
      "Hanbei: Giá cực tốt, nhẹ, dễ tháo lắp mang về quê hoặc đi du lịch.",
      "Joie: Chắc chắn tuyệt đối, đệm êm, điều chỉnh được 5 mức độ cao.",
    ],
    cons: [
      "Hanbei: Đệm da mỏng, bé ngồi lâu mùa hè dễ ra mồ hôi lưng.",
      "Joie: Chiếm diện tích hơn và giá cao gấp 5 lần.",
    ],
    is_featured: false,
    status: "published",
    view_count: 745,
    published_at: "2026-11-12T09:00:00Z",
    created_at: "2026-11-12T09:00:00Z",
    updated_at: "2026-11-12T09:00:00Z",
    content: `
      <h2>Chọn ghế ăn dặm theo nhu cầu thực tế</h2>
      <p>Nếu nhà chung cư nhỏ hoặc hay di chuyển, <strong>Hanbei</strong> đáp ứng tốt 85% nhu cầu ăn dặm cơ bản. Ngược lại, nếu mẹ muốn bé ngồi chung bàn ăn gia đình an toàn tuyệt đối đến 3-4 tuổi, <strong>Joie</strong> là khoản đầu tư xứng đáng.</p>
    `,
    affiliate_links: [
      {
        id: "aff-4",
        post_id: "post-3",
        platform: "Lazada",
        label: "Lazada Mall - Ghế ăn dặm Joie",
        url: "https://www.lazada.vn",
        price_text: "2.450.000đ",
        clicks: 64,
        sort_order: 1,
        created_at: "2026-11-12T09:00:00Z",
      },
      {
        id: "aff-5",
        post_id: "post-3",
        platform: "Shopee",
        label: "Shopee - Ghế ăn dặm Hanbei chính hãng",
        url: "https://shopee.vn",
        price_text: "395.000đ",
        clicks: 141,
        sort_order: 2,
        created_at: "2026-11-12T09:00:00Z",
      },
    ],
  },
  {
    id: "post-4",
    title:
      "Xe đẩy gấp gọn Baobaohao V18: Có mang lên khoang hành lý máy bay được không?",
    slug: "review-xe-day-gap-gon-baobaohao-v18",
    excerpt:
      "Trải nghiệm thực tế đưa xe đẩy đi du lịch Đà Nẵng cùng bé 11 tháng: trọng lượng, độ êm bánh xe và khả năng ngả lưng.",
    cover_image:
      "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=80",
    category_id: "cat-4",
    category: MOCK_CATEGORIES[3],
    product_name: "Xe đẩy du lịch Baobaohao V18",
    rating: 4.0,
    pros: [
      "Gấp gọn chỉ bằng 1 tay, nặng ~6.5kg vừa cabin máy bay.",
      "Đảo chiều 2 hướng tiện quan sát bé nhỏ.",
    ],
    cons: [
      "Giỏ đựng đồ phía dưới hơi nhỏ.",
      "Đi đường gồ ghề giảm xóc ở mức trung bình.",
    ],
    is_featured: false,
    status: "published",
    view_count: 512,
    published_at: "2026-11-05T09:00:00Z",
    created_at: "2026-11-05T09:00:00Z",
    updated_at: "2026-11-05T09:00:00Z",
    content: `
      <h2>Trải nghiệm thực tế tại sân bay</h2>
      <p>Với tầm giá dưới 2 triệu, <strong>Baobaohao V18</strong> là lựa chọn rất hợp lý cho các gia đình thích du lịch gọn nhẹ. Bánh xe xoay 360 độ mượt trên nền gạch sân bay và trung tâm thương mại.</p>
    `,
    affiliate_links: [
      {
        id: "aff-6",
        post_id: "post-4",
        platform: "Shopee",
        label: "Shopee - Baobaohao Official Store",
        url: "https://shopee.vn",
        price_text: "1.650.000đ",
        clicks: 49,
        sort_order: 1,
        created_at: "2026-11-05T09:00:00Z",
      },
    ],
  },
];
