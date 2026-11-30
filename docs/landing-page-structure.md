# Định hướng Landing Page VinFast VF 3

## Loại landing page và mục tiêu

Đây là landing page giới thiệu sản phẩm kết hợp thu thập khách hàng tiềm năng. Trang giúp người đang tìm hiểu xe điện VinFast VF 3 nắm thông tin theo thứ tự, đi tới nội dung chi tiết khi cần và gửi yêu cầu tư vấn ở các điểm phù hợp.

**Mục tiêu chính:** nhận đăng ký tư vấn VF 3 qua biểu mẫu.

**Mục tiêu hỗ trợ:** dẫn người xem tới thông tin mẫu xe, giá và ưu đãi, trạm sạc, bảo dưỡng và bài viết kinh nghiệm.

## Nền tảng và lý do chọn

- **Giao diện:** React + Vite. Chia giao diện thành các component và trang riêng để nội dung, CTA và biểu mẫu nhất quán; Vite tạo bản build tĩnh gọn trong `dist`.
- **Xuất bản:** Netlify. Nền tảng nhận build Vite với lệnh `npm run build` và thư mục `dist`, đồng thời hỗ trợ gắn domain/subdomain. Cấu hình triển khai nằm trong `netlify.toml`.
- **Backend gửi form:** Netlify Function xử lý `POST /api/leads` và gọi Gmail SMTP. Trình duyệt chỉ gửi dữ liệu form; mật khẩu ứng dụng nằm trong biến môi trường phía Function.
- **Lý do theo UX:** giao diện responsive dùng chung trên máy tính, tablet và điện thoại; CTA dẫn thẳng tới form; người gửi chỉ thấy trang cảm ơn sau khi server nhận yêu cầu thành công; trang cảm ơn có thể đặt ở host subdomain riêng.

Ở môi trường local, `server.js` cung cấp API gửi thư để phát triển. Trên Netlify, API chạy bằng `netlify/functions/leads.mjs`.

## Sơ đồ nội dung từ trên xuống dưới

```mermaid
flowchart TD
    A[Header: logo, điều hướng, tìm kiếm, CTA] --> B[Hero: VinFast VF 3, giá trị chính, đăng ký tư vấn]
    B --> C[Dải tóm tắt: xe điện, 4 chỗ, sạc, hỗ trợ]
    C --> D[Lợi ích và các chủ đề cần tìm hiểu]
    D --> E[Thông tin mẫu xe: thiết kế, thông số, màu sắc]
    E --> F[Giá và ưu đãi tham khảo]
    F --> G[Hướng dẫn sạc và tra cứu trạm]
    G --> H[Bài viết: kinh nghiệm và kiến thức xe điện]
    H --> I[FAQ: giải đáp câu hỏi trước khi đăng ký]
    I --> J[CTA cuối: biểu mẫu nhận tư vấn]
    J --> K[Footer: liên kết, hỗ trợ, đăng ký nhận tin]
```

## Ý tưởng nội dung theo section

| Thứ tự | Section | Nội dung và vai trò |
| --- | --- | --- |
| 1 | Header | Điều hướng tới VF 3, trạm sạc, kinh nghiệm, bảo dưỡng và ưu đãi; có tìm kiếm và nút tư vấn. |
| 2 | Hero | Nêu rõ sản phẩm và lợi ích trong một màn hình đầu; CTA chính mở form tư vấn, CTA phụ tới giá và ưu đãi. |
| 3 | Dải tóm tắt | Giúp quét nhanh các điểm người mua thường cân nhắc: loại xe, chỗ ngồi, sạc và hỗ trợ. |
| 4 | Lợi ích | Điều hướng nội dung theo nhu cầu: thiết kế, thông số, màu, sạc, bảo dưỡng và chi phí. |
| 5 | Thông tin mẫu xe | Tóm tắt điểm nổi bật, dẫn sang trang thông số và hình ảnh chi tiết. |
| 6 | Giá và ưu đãi | Dẫn tới thông tin tham khảo; nhắc người xem xác nhận giá và điều kiện mới nhất. |
| 7 | Sạc và sử dụng | Giới thiệu cách tìm hiểu sạc và dẫn sang trang tra cứu trạm. |
| 8 | Bài viết | Cung cấp nội dung hữu ích, tăng liên kết nội bộ và hỗ trợ người dùng đang tìm hiểu. |
| 9 | FAQ | Trả lời câu hỏi về thông tin xe, ưu đãi, sạc và bảo dưỡng trước khi chuyển đổi. |
| 10 | CTA cuối | Nhắc lại lợi ích tư vấn và đưa người xem tới biểu mẫu. |
| 11 | Footer | Cung cấp liên kết phụ, thông tin hỗ trợ và đăng ký nhận tin. |

## Tối ưu SEO trên Landing Page

- **Từ khóa chính:** VinFast VF 3, xe điện VinFast VF 3.
- **Từ khóa hỗ trợ:** thông số VinFast VF 3, giá VinFast VF 3, màu xe VF 3, trạm sạc xe điện, bảo dưỡng VF 3.
- **Title:** `VinFast VF 3: Thông số, giá & tư vấn xe điện | VinFast GO`.
- **Meta description:** mô tả thiết kế, thông số, màu sắc, cách sạc, chi phí sử dụng và đường dẫn đăng ký tư vấn trong một đoạn ngắn.
- Dùng một **H1** có tên sản phẩm; chia nội dung bằng các H2 mô tả section và H3 cho từng thẻ nội dung.
- Dùng HTML ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `footer`), văn bản liên kết có ý nghĩa và liên kết nội bộ tới trang liên quan.
- Viết `alt` mô tả nội dung ảnh xe; tải ưu tiên ảnh hero và tải ảnh ngoài màn hình khi cần.
- Thiết lập `lang="vi"`, robots index/follow, Open Graph và Twitter metadata để hiển thị tốt khi chia sẻ.
- Nội dung về giá, ưu đãi, thông số và tuyên bố an toàn cần được đối chiếu nguồn chính thức, cập nhật theo thời điểm và ghi chú khi chỉ là thông tin tham khảo.

## Cấu hình Netlify và trang cảm ơn

1. Tạo hai Netlify site từ cùng repository: một site landing page và một site cảm ơn. Mỗi site có hostname mặc định riêng dạng `<site-name>.netlify.app`.
2. `netlify.toml` đặt sẵn lệnh build, thư mục publish, thư mục Function và fallback cho URL của React Router.
3. Đặt `VITE_THANK_YOU_URL=https://<site-cam-on>.netlify.app/` và `VITE_MAIN_SITE_URL=https://landingpagevf3.netlify.app/` trong biến **Build** của cả hai site rồi deploy lại. Site cảm ơn nhận loại yêu cầu qua query string, hiện riêng trang cảm ơn tại `/`, và các nút điều hướng quay về site chính.
4. Ở site landing page, đặt `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_TO` và `MAIL_FROM_NAME` để Function gửi thư. Chỉ nhập các giá trị này trong phần môi trường phía server, không lưu trong repository.
5. Netlify không tự đọc `.env` khi build trên cloud. Nhập `VITE_*` ở scope Build và `MAIL_*` ở scope Functions trong Dashboard.

Hostname Netlify cụ thể được chọn khi tạo site. Khi chưa đặt `VITE_THANK_YOU_URL`, form dùng route dự phòng `/cam-on` trên cùng hostname. Nếu sau này có domain riêng, có thể gắn thêm hostname tùy chỉnh trong phần quản lý domain của Netlify.

