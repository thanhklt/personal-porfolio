# Kế hoạch thực thi portfolio Thanh Nguyen

**Thư mục dự án** `D:\workspace\personal-porfolio`  
**Công nghệ** React, JavaScript (ES modules và JSX), Vite, React Router và CSS.

## Mục tiêu

Thay portfolio HTML cũ bằng website React gồm năm trang, bám bố cục và phong cách của năm ảnh tham chiếu. Dùng nền tối với điểm nhấn cyan, tím và xanh lục, nội dung tiếng Anh và ảnh minh họa tự tạo cho phần còn thiếu. Mỗi lần mở trực tiếp hoặc tải lại trang, các con trỏ sẽ lần lượt dựng giao diện.

## 1. Khởi tạo và thay tệp cũ

- [ ] Dựng và kiểm tra bản mới trong thư mục tạm trước khi ghi vào repo đích.
- [ ] Tạo cấu hình Vite với mẫu React JavaScript. Dùng `.js` cho dữ liệu và `.jsx` cho component. Tạo `package.json`, tệp khóa dependencies và `.gitignore`.
- [ ] Khi bản mới đạt kiểm tra, thay `index.html` và `README.md`. Xóa `contact.html`, `hobbies.html`, `uploads/manofmathematics.jpg` và `uploads/sgu.jpg`. Giữ `.git`, lịch sử commit và đưa `plan.md` vào repo.
- [ ] Tiêu chí nghiệm thu: `npm ci` và `npm run build` chạy từ thư mục dự án. Các tệp cũ đã được thay hoặc xóa đúng danh sách.

## 2. Dựng cấu trúc và giao diện chung

| Vị trí | Trách nhiệm |
| --- | --- |
| `src/main.jsx`, `src/App.jsx` | Khởi động ứng dụng, định tuyến, layout chung và trang 404. |
| `src/pages/` | Các trang Home, About, Projects, Articles, Contact và trang chi tiết. |
| `src/components/` | Thanh điều hướng, nút đổi giao diện, thẻ, bộ lọc và cursor swarm. |
| `src/data/` | Hồ sơ, kỹ năng, học vấn, dự án, bài viết và thông tin liên hệ. |
| `src/styles/`, `public/images/` | CSS dùng chung và ảnh minh họa do dự án tự lưu trữ. |

- [ ] Dựng thanh điều hướng có mục đang hoạt động, menu cho điện thoại và nút chuyển sáng/tối. Lưu lựa chọn giao diện qua lần tải lại.
- [ ] Kiểm tra bố cục ở màn hình hẹp và rộng, độ tương phản, điều hướng bằng bàn phím và trạng thái focus.

## 3. Dựng năm trang và nội dung

| Trang | Đường dẫn | Hạng mục |
| --- | --- | --- |
| Home | `/` | Giới thiệu Thanh Nguyen, ảnh chân dung minh họa, tech stack, ba dự án nổi bật và nút đến Projects hoặc Contact. |
| About | `/about` | Tiểu sử, bốn nhóm kỹ năng và học vấn. GPA `3.73/4.0` theo ảnh tham chiếu là dữ liệu mẫu chờ xác nhận. |
| Projects | `/projects`, `/projects/:slug` | Sáu dự án mẫu có hình bìa và nội dung chi tiết. Bộ lọc All, Backend, Data, Web App và Tool. |
| Articles | `/articles`, `/articles/:slug` | Một bài nổi bật, sáu bài mẫu có nội dung đọc được và bộ lọc theo chủ đề. |
| Contact | `/contact` | Thông tin liên hệ và form kiểm tra tên, email, tiêu đề và nội dung. Bản demo hiện phản hồi thử nghiệm. Khi có địa chỉ thật, thao tác gửi mở bản nháp trong ứng dụng email. |

- [ ] Tạo chân dung minh họa, ảnh bìa dự án và ảnh bìa bài viết còn thiếu. Dùng ảnh nén phù hợp và đặt kích thước ảnh để hạn chế xê dịch bố cục lúc tải.
- [ ] Gắn nhãn cho dự án, bài viết và thông tin liên hệ mẫu. Chỉ hiện nút GitHub, LinkedIn và liên kết bên ngoài khi có đích hợp lệ.
- [ ] Kiểm tra bộ lọc cập nhật đúng danh sách, mọi thẻ mở được trang chi tiết, đường dẫn sai có trang 404 và form hiển thị phản hồi phù hợp với dữ liệu nhập.

## 4. Triển khai cursor swarm

- [ ] Dùng `src/components/CursorSwarm.jsx` điều phối hiệu ứng tại layout gốc. Bố cục từng trang đánh dấu các vùng theo thứ tự xuất hiện. Dùng CSS để di chuyển con trỏ và hiện từng vùng.
- [ ] Trong khoảng 0–0,4 giây, các con trỏ tiến vào và dựng thanh điều hướng. Trong khoảng 0,4–1,1 giây, chúng làm hiện tiêu đề, mô tả và hình minh họa. Đến khoảng 1,8 giây, các thẻ còn lại hiện ra và đàn con trỏ mờ dần.
- [ ] Chạy một lần mỗi lần mở trực tiếp hoặc tải lại. Chuyển trang qua menu React hiển thị ngay. Giảm số con trỏ trên điện thoại.
- [ ] Nút `Skip intro` kết thúc ngay hiệu ứng. Khi `prefers-reduced-motion` bật, hiển thị đầy đủ nội dung ngay. Tự dọn lớp hiệu ứng và cho phép tương tác ngay khi hiệu ứng kết thúc.
- [ ] Kiểm tra tải trực tiếp, tải lại liên tiếp, chuyển trang qua menu, bấm bỏ qua, dùng bàn phím và bật chế độ giảm chuyển động.

## 5. Kiểm tra và bàn giao

- [ ] Chạy `npm ci`, `npm run build` và `npm run preview`. Mở trực tiếp và tải lại năm tuyến chính cùng các tuyến chi tiết trên bản preview. Ghi trong README yêu cầu phục vụ `index.html` cho các đường dẫn ứng dụng khi đưa lên máy chủ tĩnh.
- [ ] So sánh năm trang với ảnh tham chiếu ở kích thước desktop và điện thoại. Kiểm tra ảnh tải đầy đủ, menu, bộ lọc, đường dẫn chi tiết, giao diện sáng/tối và form.
- [ ] Chép bản đã kiểm tra vào `D:\workspace\personal-porfolio`, thay và xóa các tệp cũ theo bước 1, rồi kiểm tra lại build từ thư mục này.
- [ ] Bàn giao `README.md` có hướng dẫn `npm ci`, `npm run dev`, `npm run build` và vị trí cập nhật nội dung mẫu.

**Thời điểm bắt đầu** Triển khai sau khi kế hoạch được duyệt.
