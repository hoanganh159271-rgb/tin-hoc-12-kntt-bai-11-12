# Tin học ứng dụng 12 · Bài 1–12

[Học trên GitHub Pages](https://hoanganh159271-rgb.github.io/tin-hoc-12-kntt-bai-11-12/) · [Thực hành](https://hoanganh159271-rgb.github.io/tin-hoc-12-kntt-bai-11-12/#lab) · [Luyện tập](https://hoanganh159271-rgb.github.io/tin-hoc-12-kntt-bai-11-12/#practice)

Trang tự học theo SGK Tin học 12, định hướng Tin học ứng dụng, bộ Kết nối tri thức với cuộc sống. Mục **Nguồn học liệu** trên trang đầu có tài liệu đối chiếu theo từng bài.

| Bài | Kiến thức | Ví dụ thực hành |
| --- | --- | --- |
| 1–2 | Trí tuệ nhân tạo, ứng dụng và rủi ro | Phân loại lá, điều chỉnh ngưỡng phát hiện lỗi |
| 3–5 | Thiết bị mạng, giao thức và chia sẻ tài nguyên | Chọn thiết bị, ghép octet IPv4, phân quyền thư mục |
| 6 | Giao tiếp và ứng xử trong không gian mạng | Soạn thư, xử lí tình huống trong nhóm lớp |
| 7–10 | HTML, định dạng, danh sách, bảng và liên kết | Sửa mã, tạo bảng gộp ô, nối các mục trong trang |
| 11–12 | Đa phương tiện, khung nội tuyến và biểu mẫu | Ghép trang câu lạc bộ, chạy thử phiếu đăng ký |

## Cách học

- Tìm bài theo số, tên hoặc từ khóa có dấu hay không dấu. Mỗi bài có kiến thức, minh họa, mẹo ghi nhớ và bài tập. Toàn bộ có 52 mục kiến thức, 12 nhiệm vụ mô phỏng và 14 bài viết mã có tiêu chí chấm.
- Luyện riêng từng bài hoặc trộn nhiều bài. Kho 494 câu gồm 332 câu trắc nghiệm, 134 câu đúng/sai và 28 câu trả lời ngắn. Chọn **Giải thích** để xem cách làm. Bật **Chấm khi nộp bài** để tự kiểm tra mà không thấy trước kết quả.
- Dùng các phím A, B, C, D để chọn đáp án, mũi tên trái, phải để chuyển câu. Trong trình soạn mã, dùng Ctrl + Enter hoặc Cmd + Enter để chạy.
- Tiến độ, lượt làm gần đây và câu sai lưu trong trình duyệt. Giữ nguyên tên khóa và mã câu của Bài 11–12. Mã đang thử chỉ tồn tại trong phiên trang hiện tại.
- Mô phỏng không thay đổi thiết lập mạng, gửi thư hay gửi dữ liệu biểu mẫu ra máy chủ. Hãy dùng dữ liệu giả khi thử. Khung HTML chỉ hiển thị thẻ, thuộc tính và tệp mẫu được hỗ trợ. Các liên kết được mô phỏng và mã JavaScript của người học không chạy trong khung.

## Bộ câu hỏi bổ sung

Trong **Luyện tập**, chọn **Theo đề Bài 9–12** để luyện bốn đề trong tài liệu của Hội đồng bộ môn. Chọn **Câu mới Bài 1–12** để luyện tất cả câu bổ sung, hoặc lọc một bài trước khi chọn **Câu mới**. Mở **Giải thích** để xem liên kết đến đề gốc của bài đó.

Các câu trong `supplement.js` được biên soạn lại dựa trên [kho đề của GV Diệp Anh Trà](https://ontaptinhoc12.blogspot.com/), có thay đổi tình huống, số liệu và phương án. Mỗi nhận định đúng/sai được chấm độc lập theo cách tính hiện có của web.

- [Bài 1–8](https://ontaptinhoc12.blogspot.com/2026/10/) bổ sung 12 câu trắc nghiệm và 4 nhận định chọn lọc mỗi bài.
- [Bài 9](https://ontaptinhoc12.blogspot.com/2026/11/on-tap-bai-9-tin-12.html), [Bài 10](https://ontaptinhoc12.blogspot.com/2026/11/on-tap-bai-10-tin-12.html), [Bài 11](https://ontaptinhoc12.blogspot.com/2026/11/on-tap-bai-11-tin-12.html) và [Bài 12](https://ontaptinhoc12.blogspot.com/2026/11/on-tap-bai-12-tin-hoc-12.html) bổ sung 24 câu trắc nghiệm và 16 nhận định mỗi bài.

## Chạy và kiểm tra

Mở `index.html` trong trình duyệt hiện đại hoặc phục vụ thư mục gốc bằng máy chủ web tĩnh. Dự án dùng đường dẫn tương đối, không cần biên dịch. Tài liệu và video bên ngoài cần Internet.

Chạy `node verify.cjs` bằng Node.js 18 trở lên để kiểm tra số liệu, mã định danh, liên kết nội bộ, chấm đáp án, các bộ luyện, mô phỏng và khả năng đọc lại tiến độ cũ. Kiểm tra trực tiếp khung xem trước và các bài viết mã trong trình duyệt.

- `curriculum.js`, `activities.js`, `review.js` lưu kiến thức, hoạt động và câu hỏi Bài 1–10. `workshop.js` tạo hình SVG, sơ đồ và các điều khiển cho mô phỏng.
- `content.js` và `questions.js` giữ nội dung Bài 11–12 cùng các mốc bài giảng IT-Master cho [Bài 11](https://www.youtube.com/watch?v=XK4bpa54TKI) và [Bài 12](https://www.youtube.com/watch?v=g6mMu-gRPM8).
- `lab.js` chạy bản xem trước, mô phỏng liên kết và biểu mẫu, chấm bài viết mã. `app.js`, `art.js`, `quiz.js` và `styles.css` phụ trách điều hướng, giao diện và luyện tập.
- `thethao.html`, `nghethuat.html`, `dangky.html` và `caulacbo.html` là các trang mẫu. Ảnh, đoạn phim khinh khí cầu và âm báo được tạo cho bài học. Phông Inter rút gọn theo SIL Open Font License, xem `media/OFL.txt`.

## Minh họa trực quan

- Nút **Sơ đồ** trên mỗi bìa mở thư viện minh họa của bài. Mỗi mục kiến thức cho phép chuyển giữa hai tình huống, với hình và chú thích đi cùng nhau.
- Trong thực hành Bài 1–6, hình cập nhật theo dữ liệu người học chọn. Bài 7–12 có cây phần tử từ mã vừa chạy. Các bài viết mã có thêm khung kết quả mẫu độc lập với bản đang sửa.
- Phần đề dùng hình theo chủ đề. Sơ đồ có chú thích nằm trong **Giải thích** sau khi chấm. Một số đoạn mã hoàn chỉnh có thể chạy thử trong khung giới hạn của bài học.
- Biểu đồ ở trang luyện tập, tiến độ, câu sai và kết quả dùng số liệu trên thiết bị hiện tại. Cột và thanh màu đi kèm số đếm.
- Sơ đồ được vẽ bằng SVG trong `visuals.js`, bố cục trong `visuals.css`. Chạy `node verify.cjs` để kiểm tra cả hai trạng thái của từng sơ đồ và liên kết với ngân hàng câu hỏi.
