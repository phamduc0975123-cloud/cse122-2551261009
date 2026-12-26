# Bài tập thực hành môn CSE122 - Phát triển Web

## Giới thiệu

Repository lưu trữ toàn bộ mã nguồn các bài thực hành môn học **CSE122** được xây dựng bằng HTML5 ngữ nghĩa và CSS3.

### 1. Bài 01: Trang thơ "Bốn mùa" (`ex01/`)

- **Mô tả ngắn:** Trang web trình bày bài thơ **BỐN MÙA** gồm 3 khổ thơ đặt trong khung nền vàng nhạt (`#FFFDE7`), dải tiêu đề hồng phấn (`#FFD9E6`), phân tách giữa các khổ bằng đường kẻ ngang xanh dương và phối màu chữ đan xen xanh – đỏ.
- **Kỹ thuật sử dụng:** Thẻ ngữ nghĩa (`<article>`, `<h1>`, `<p>`, `<br>`, `<hr>`), biến CSS (`:root`), căn giữa toàn trang bằng Flexbox.

### 2. Bài 02: Quảng cáo tour du lịch "Hành trình Trung Hoa" (`ex02/`)

- **Mô tả ngắn:** Trang banner quảng cáo hành trình du lịch khám phá Trung Hoa với nền vàng mù tạt chuyển sắc, chữ trắng đổ bóng và hình ảnh Vạn Lý Trường Thành bố trí nổi bên phải đoạn văn.
- **Kỹ thuật sử dụng:** Nền chuyển sắc `linear-gradient`, đổ bóng chữ `text-shadow`, căn đều hai lề `text-align: justify`, bố cục ảnh chèn nổi `float: right`.

### 3. Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long (`ex03/`)

- **Mô tả ngắn:** Trang bài viết giới thiệu Di sản thiên nhiên thế giới Vịnh Hạ Long với nền biển chuyển sắc, khung bài viết trắng bo góc, hộp dẫn nhập (Sapo) xanh đậm nổi bật, chữ cái đầu mỗi đoạn thân bài phóng to kiểu Drop Cap và hình ảnh Vịnh Hạ Long chèn nổi bên phải.
- **Kỹ thuật sử dụng:** Nền chuyển sắc `linear-gradient`, phần tử giả `::first-letter` tạo Drop Cap, hộp Sapo nổi bật, ảnh chèn nổi `float: right`.

### 4. Bài 04: Trang giới thiệu thành phố Đà Nẵng (`ex04/`)

- **Mô tả ngắn:** Trang giới thiệu Đà Nẵng – Thành phố đáng sống với tiêu đề chính 2 dòng in hoa, ảnh banner toàn cảnh sông Hàn, thanh tiêu đề phụ căn lề phải nổi bật trên nền xanh da trời đậm (`#1565C0`) và chữ cái đầu mỗi đoạn văn phóng to màu đỏ (`#C62828`).
- **Kỹ thuật sử dụng:** Tiêu đề 2 dòng dùng `<h1>` kết hợp `<span>` (`display: block`), ảnh banner `object-fit: cover`, phần tử giả `::first-letter` tạo Drop Cap màu đỏ.

### 5. Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái (`ex05/`)

- **Mô tả ngắn:** Trang giới thiệu thông tin doanh nghiệp và liên hệ của Công ty Hoa tươi Nhân Ái với bố cục 2 cột (cột trái hiển thị ảnh hoa hồng, cột phải trình bày các mục giới thiệu, liên hệ và dòng bản quyền).
- **Kỹ thuật sử dụng:** Bố cục lưới 2 cột bằng CSS Grid (`grid-template-columns: 220px 1fr`), danh sách không thứ tự `<ul>` kết hợp ký hiệu đầu dòng vuông (`list-style-type: square`) và tròn rỗng (`list-style-type: circle`).

### 6. Bài 06: Bảng danh sách "Các món ngon Hà Nội" (`ex06/`)

- **Mô tả ngắn:** Trang liệt kê 8 món ăn đặc sản Hà Nội trên nền kem ấm (`#FAF3E0`) với bố cục 2 cột gồm hình ảnh minh họa bên trái và bảng danh sách 2 cột (STT, Tên món ăn) tô màu dòng chẵn/lẻ xen kẽ bên phải.
- **Kỹ thuật sử dụng:** Bảng dữ liệu ngữ nghĩa (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`), gộp đường viền `border-collapse: collapse`, bộ chọn giả `nth-child(even)` / `nth-child(odd)`, bố cục CSS Grid 2 cột.

### 7. Bài 07: Chương trình khuyến mãi dầu gội Double Rich (`ex07/`)

- **Mô tả ngắn:** Trang giới thiệu chương trình khuyến mãi dầu gội Double Rich với dải tiêu đề kép, bố cục 2 cột có vạch ngăn ở giữa, ảnh sản phẩm nổi bên phải cột trái và mục Cách thức nhận giải nằm dưới cột trái.
- **Kỹ thuật sử dụng:** Dải tiêu đề kép (`<header>` và `.dai-phu`), bố cục lưới `grid-template-columns: 1fr 1px 1fr` với vạch ngăn dọc, ảnh chèn nổi `float: right`, ký hiệu ô vuông trước tiêu đề bằng `::before`.

### 8. Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” (`ex08/`)

- **Mô tả ngắn:** Cổng thông tin gồm vùng tiêu đề chính, thanh điều hướng dọc bên trái (`210px`) và vùng nội dung chuyên mục bên phải (`1fr`); các bài viết ngắn được trình bày theo lưới 2 cột gồm tiêu đề, đoạn tóm tắt bên trái và ảnh minh họa rộng `140px` bên phải, kèm liên kết “Về đầu trang” ở cuối mỗi chuyên mục.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) kèm SEO metadata, favicon và kích thước ảnh (`width`, `height`) chống Layout Shift; CSS Grid 2 cột (`210px 1fr`), lưới bài viết (`1fr 140px`), liên kết neo nội bộ, cuộn mượt (`scroll-behavior: smooth`), biến CSS (`:root`), Dark Mode (`prefers-color-scheme: dark`) và Responsive (`@media`).

### 9. Bài 09: Trang Hồ sơ cá nhân trực tuyến - CV Online (`ex09/`)

- **Mô tả ngắn:** Thẻ Hồ sơ cá nhân (CV) 2 cột với cột trái nền xanh chuyển sắc (`#1565C0` → `#0d3f7a`) chứa ảnh đại diện chữ viết tắt **NA** hình tròn vẽ hoàn toàn bằng CSS và 5 thẻ kỹ năng dạng viên thuốc, cột phải nền trắng trình bày thông tin giới thiệu, học vấn và các liên kết cá nhân.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<main>`, `<article>`, `<aside>`, `<section>`, `<nav>`) kèm SEO metadata và liên kết ngoài an toàn (`rel="noopener noreferrer"`); CSS Grid 2 cột (`280px 1fr`), Flexbox, `linear-gradient`, `border-radius: 50%` và `999px`, biến CSS (`:root`) và Responsive (`@media`).

### 10. Bài 10: Trang Biểu mẫu liên hệ khách hàng - HTML5 Form (`ex10/`)

- **Mô tả ngắn:** Biểu mẫu liên hệ khách hàng đặt trong khung rộng `660px`, bo góc `12px`, đổ bóng nhẹ với header nền xanh cổ vịt đậm (`#0f766e`) chữ trắng; 2 hàng đầu bố trí lưới 2 cột gồm Họ và tên, Email, Số điện thoại, Chủ đề (`<select>`), ô Nội dung (`<textarea rows="4">`), hộp kiểm đồng ý nhận email và cặp nút Gửi liên hệ / Nhập lại.
- **Kỹ thuật sử dụng:** HTML5 Form (`<form>`, `<label for="...">`, `<input type="text|email|tel|checkbox">`, `<select>`, `<textarea>`, `<button type="submit|reset">`) kèm ràng buộc `required`, `autocomplete` và `inputmode`; CSS Grid (`grid-template-columns: 1fr 1fr`), Flexbox, biến CSS (`:root`), trạng thái `:focus` và Responsive (`@media`).

### 11. Bài 11: Thư viện ảnh danh thắng Việt Nam - figure / figcaption (`ex11/`)

- **Mô tả ngắn:** Bộ sưu tập 6 danh thắng tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) trên nền giao diện tối hiện đại (`#0f172a`), sử dụng cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>` kết hợp lưới CSS Grid 3 cột × 2 hàng đồng đều.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`) kèm SEO metadata, favicon và thuộc tính `width`/`height`/`alt` trên ảnh; CSS Grid 3 cột (`repeat(3, 1fr)`, `gap: 18px`), đồng bộ chiều cao ảnh bằng `height: 170px; object-fit: cover; display: block;`, biến CSS (`:root`), hiệu ứng hover nhẹ, hỗ trợ `:focus-visible` / `:focus-within` và Responsive (`@media` 2 cột / 1 cột).

### 12. Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (`ex12/`)

- **Mô tả ngắn:** Ứng dụng mô phỏng tờ lịch bloc truyền thống gồm 4 dòng thông tin (Năm, Tháng, Ngày, Thứ trong tuần) trên nền ảnh lặp `Nen.gif`, kèm dòng lời chào tự động theo giờ hệ thống và biểu mẫu tra cứu ngày bất kỳ không tải lại trang.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<form>`, `<label for>`, `<footer>`) kèm `aria-live="polite"` và `aria-required="true"`; CSS3 Flexbox, biến CSS (`:root`), `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`; JavaScript dùng `new Date()`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, `event.preventDefault()` và kiểm tra ngày hợp lệ.

### 13. Bài 13: Đồng hồ số điện tử thời gian thực (`ex13/`)

- **Mô tả ngắn:** Ứng dụng đồng hồ số LED 7 thanh hiển thị giờ phút giây theo thời gian thực (`hh:mm:ss`) bằng các ảnh GIF `00.gif`–`09.gif` cùng hai dấu hai chấm nhấp nháy trên nền đen `#000000`, kèm lời chào tự động theo giờ hệ thống.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<footer>`) kèm `width`/`height`/`alt` và lớp `.sr-only`; CSS3 Flexbox, biến CSS (`:root`), hiệu ứng nhấp nháy, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`; JavaScript cập nhật mỗi giây bằng `setInterval(updateClock, 1000)`, tách hàng chục/hàng đơn vị bằng `Math.floor(n / 10)` và `n % 10`.

### 14. Bài 14: Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam (`ex14/`)

- **Mô tả ngắn:** Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) theo lưới thẻ 3 cột × 2 hàng được kết xuất động từ mảng đối tượng JavaScript.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) kèm SEO metadata, favicon và ảnh có `alt`; CSS Grid 3 cột (`repeat(3, 1fr)`), ảnh `height: 150px; object-fit: cover;`, `:focus-visible`, biến CSS (`:root`), `@media` responsive và `@media (prefers-reduced-motion: reduce)`; JavaScript kết xuất DOM an toàn bằng `createElement` + `DocumentFragment`, ảnh `loading="lazy"` và `decoding="async"`.

### 15. Bài 15: Ứng dụng Máy tính bỏ túi - Calculator (`ex15/`)

- **Mô tả ngắn:** Ứng dụng mô phỏng máy tính bỏ túi với màn hình LCD 2 dòng (biểu thức và kết quả cỡ lớn `34px`), bàn phím lưới 4 cột × 5 hàng trong đó nút `0` chiếm 2 cột, hỗ trợ cả bấm nút lẫn gõ bàn phím (`Enter`, `Backspace`, `Esc`).
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<footer>`) kèm `aria-label`, `aria-live="polite"` và `role="group"`; CSS Grid (`repeat(4, 1fr)`, `grid-column: span 2`), font monospace cho màn hình, biến CSS (`:root`), `:focus-visible` và `@media (prefers-reduced-motion: reduce)`; JavaScript tính biểu thức an toàn theo thuật toán Shunting-yard → RPN (không dùng `eval()`), hỗ trợ `+ − × ÷ % ()` và báo lỗi chia 0 / cú pháp.

### 16. Bài 16: Ứng dụng Quản lý danh sách việc cần làm - To-do List (`ex16/`)

- **Mô tả ngắn:** Ứng dụng To-do List cho phép thêm công việc mới (nút **Thêm** hoặc phím **Enter**), bật/tắt trạng thái hoàn thành, xóa từng công việc và tự động đếm số việc chưa hoàn thành; dữ liệu được lưu trong `localStorage` nên không mất khi tải lại trang.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<form>`, `<ul>`, `<footer>`) kèm nhãn `.sr-only`, `aria-required`, `aria-pressed` và `aria-live="polite"`; CSS3 Flexbox, biến CSS (`:root`), trạng thái `.done` gạch ngang, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`; JavaScript thao tác DOM bằng `createElement` + `DocumentFragment`, lưu trữ `localStorage` và cập nhật bộ đếm.

### 17. Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript - Form Validation (`ex17/`)

- **Mô tả ngắn:** Biểu mẫu **Đăng ký tài khoản** gồm 4 trường (Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu) được kiểm tra ngay khi bấm **Đăng ký** và khi người dùng gõ sửa, với phản hồi trực quan viền xanh `#16a34a` / viền đỏ `#dc2626` kèm dòng `✓ Hợp lệ` hoặc `✗ Lý do lỗi`.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<form novalidate>`, `<label for>`, `<footer>`) kèm `aria-required`, `aria-invalid`, `aria-describedby` và `aria-live="polite"`; CSS3 biến CSS (`:root`), trạng thái `.is-valid` / `.is-error`, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`; JavaScript dùng biểu thức chính quy `EMAIL_REGEX`, `event.preventDefault()`, đối chiếu mật khẩu và tự động focus vào ô lỗi đầu tiên.

### 18. Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột (`ex18/`)

- **Mô tả ngắn:** Trang bài viết ẩm thực kể về **Bông điên điển – Món ngon mùa nước nổi** theo bố cục báo chí 2 cột (`2fr 1fr`), tiêu đề 2 dòng màu cam đậm `#E65100`, đoạn văn đầu có chữ cái đầu rơi (Drop Cap) và hộp chuyên đề **Hương vị miền Nam** liệt kê 7 đặc sản chia thành 2 cột.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<article>`, `<figure>`, `<aside>`, `<ul>`) kèm `aria-labelledby`, `loading="eager"` và `decoding="async"`; CSS3 CSS Grid `grid-template-columns: 2fr 1fr`, bộ chọn `p:first-of-type::first-letter` tạo Drop Cap, `columns: 2` trên danh sách, biến CSS (`:root`), `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.

### 19. Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ” (`ex19/`)

- **Mô tả ngắn:** Trang giới thiệu địa danh du lịch **Mũi Né – Phan Thiết** với bố cục 2 cột (ảnh đồi cát bên trái rộng `300px`, nội dung bên phải), tiêu đề màu vàng đồng `#C9A227` có hiệu ứng bóng đổ kép (`text-shadow`), khung nội dung viền nét đứt màu cam `2px dashed #E07B00` và các từ khóa địa danh được tô nổi bật bằng `<mark>`.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<figure>`, `<mark>`, `<footer>`) kèm `aria-labelledby` và mô tả `alt`; CSS3 CSS Grid `grid-template-columns: 300px 1fr`, `text-shadow` kép, biến CSS (`:root`), `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.

### 20. Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter (`ex20/`)

- **Mô tả ngắn:** Ứng dụng tương tác cho phép thử nghiệm **13 hiệu ứng ảnh** (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) trên khung trưng bày nền tối `#1c2226`, kết hợp dòng chữ nghệ thuật _“Special For You”_ ánh kim chuyển sắc.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa kèm `aria-pressed`, `aria-live="polite"` và lớp `.sr-only`; CSS3 `filter` (`grayscale`, `invert`, `contrast`, `brightness`, `drop-shadow`, `blur`), `transform` (`scaleX(-1)`, `scaleY(-1)`), `opacity`, `mask-image`, chữ ánh kim bằng `background-clip: text`, biến CSS (`:root`), `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`; SVG Filter `<filter id="wave">` với `feTurbulence` và `feDisplacementMap` tạo hiệu ứng gợn sóng.

### 21. Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas (`ex21/`)

- **Mô tả ngắn:** Trang cổng thông tin **“Hệ thống bài tập Lập trình Web”** chia giao diện thành 4 vùng rõ rệt (`banner`, `menu`, `main`, `ads`) bằng CSS Grid Areas thay cho `<frameset>` lỗi thời: banner đỏ `#C62828`, menu dọc chuyển sắc `#C62828` → `#8E0000`, vùng nội dung chính ở giữa và cột quảng cáo bên phải.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`) kèm `width`/`height`, `loading="lazy"`/`eager` và `decoding="async"`; CSS3 `grid-template-areas: "banner banner banner" "menu main ads"`, biến CSS (`:root`), `:focus-visible`, `@media` responsive gộp về 1 cột và `@media (prefers-reduced-motion: reduce)`.

### 22. Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JavaScript (`ex22/`)

- **Mô tả ngắn:** Ứng dụng minh họa kỹ thuật **Dark / Light Theme**: bảng màu khai báo bằng biến CSS trong `:root` (chế độ Sáng) và ghi đè trong `body.dark` (chế độ Tối), điều khiển bằng nút gạt hình viên thuốc `64px × 32px`, chuyển màu mượt bằng `transition` và ghi nhớ lựa chọn vào `localStorage`.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<footer>`) kèm nút gạt `role="switch"`, `aria-checked`, `aria-live="polite"` và `:focus-visible`; CSS3 Custom Properties (`--bg`, `--text`, `--card`, `--border`, `--accent`), ghi đè khi có class `.dark`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`; JavaScript dùng `classList.toggle("dark")`, đồng bộ `aria-checked` và lưu lựa chọn vào `localStorage`.

### 23. Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (`ex23/`)

- **Mô tả ngắn:** Trang thư viện ảnh trưng bày **6 danh thắng Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) theo lưới 3 cột; mỗi ô ảnh bo góc `12px`, đổ bóng mềm, phóng to mượt `scale(1.12)` khi rê chuột và có lớp phủ chú thích gradient ở đáy ảnh.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`) kèm `tabindex="0"`, `width`/`height`, `loading="lazy"`/`eager` và `decoding="async"`; CSS3 CSS Grid `repeat(3, 1fr)`, `overflow: hidden`, `transform: scale(1.12)` kèm `transition`, lớp phủ `position: absolute` + `linear-gradient`, `object-fit: cover`, biến CSS (`:root`), `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.

### 24. Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp - Pricing Table (`ex24/`)

- **Mô tả ngắn:** Trang **Bảng giá khoá học** gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) xếp trên lưới 3 cột cao bằng nhau bằng CSS thuần (không nạp Bootstrap); gói **Pro** ở giữa được làm nổi bật bằng viền tím chàm `2px solid #4f46e5`, hiệu ứng nhấc cao `translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.
- **Kỹ thuật sử dụng:** HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<article>`, `<ul>`, `<footer>`) kèm `aria-label` và `:focus-visible`; CSS3 CSS Grid `repeat(3, 1fr)`, Flexbox dọc kết hợp `flex: 1` trên danh sách quyền lợi để căn thẳng hàng 3 nút ở đáy, lớp `.plan.hot` làm nổi bật gói Pro, biến CSS (`:root`), `@media (max-width: 768px)` chuyển về 1 cột và bỏ `translateY`, cùng `@media (prefers-reduced-motion: reduce)`.

### 25. Bài 25: Trang du lịch Việt Nam với Navbar & Grid (Bootstrap 6) (`ex25/`)

- **Mô tả ngắn:** Trang chủ giới thiệu các điểm đến du lịch nổi bật của Việt Nam với thương hiệu **CSE.TLU Travel**, gồm thanh điều hướng Navbar dạng Drawer co giãn theo kích thước màn hình, khối Hero Banner nổi bật và lưới 12 cột hiển thị 3 thẻ địa danh (Vịnh Hạ Long, Thác Bản Giốc, Fansipan) có chiều cao đồng đều.

- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`) nạp qua CDN, JavaScript dạng ES Module (`type="module"`), hệ thống khoảng cách 13 bậc và breakpoint tiền tố (`lg:navbar-expand`, `md:col-4`); Drawer sử dụng `<dialog class="drawer drawer-end">`, giao diện tối `data-bs-theme="dark"` và các lớp tiện ích như `fs-3xl`, `btn-outline theme-primary`; HTML5 ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) kèm `aria-label`, `aria-current="page"` và tối ưu ảnh bằng `width`, `height`, `loading`, `decoding`, `alt`; CSS3 sử dụng `object-fit: cover`, `scroll-behavior: smooth`, `:focus-visible` và `@media (prefers-reduced-motion: reduce)` để hỗ trợ trải nghiệm và khả năng truy cập.

### 26. Bài 26: Form đăng ký Câu lạc bộ Lập trình Web với Bootstrap 6 (`ex26/`)

- **Mô tả ngắn:** Biểu mẫu đăng ký **Câu lạc bộ Lập trình Web** được thiết kế bằng Bootstrap 6, đặt trong Card có header màu xanh lá, bố cục biểu mẫu 2 cột responsive gồm Họ và tên, Mã sinh viên, Email, Lớp và Kỹ năng yêu thích; hỗ trợ nút radio, checkbox, nút Đăng ký ngay và Nhập lại, kèm thông báo đăng ký thành công.

- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`) nạp qua CDN, JavaScript dạng ES Module (`type="module"`), Card (`.card`), màu nền và chữ (`.bg-success.fg-contrast-success`), lưới responsive (`row g-5`, `md:col-6`), `.form-field`, `input.radio`, `input.check` và các lớp nút `.btn-solid.theme-secondary`, `.btn-solid.theme-success`; HTML5 ngữ nghĩa (`<main>`, `<section>`, `<footer>`) kèm `role="radiogroup"`, `role="alert"`, `aria-live="polite"`, `aria-labelledby`; JavaScript kiểm tra dữ liệu bằng `checkValidity()` / `reportValidity()`, xử lý sự kiện submit và cập nhật thông báo bằng `textContent`; CSS tùy chỉnh `.club-card { max-width: 720px; }`, `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

### 27. Bài 27: Trang danh lam thắng cảnh với Card, Dialog & Accordion (Bootstrap 6) (`ex27/`)

- **Mô tả ngắn:** Trang **Danh lam thắng cảnh** gồm lưới 3 thẻ Card đồng chiều cao giới thiệu Hang Sơn Đoòng, Đồng bằng sông Cửu Long và Động Phong Nha; nút **Chi tiết** mở hộp thoại Dialog hiển thị lịch trình và giá vé tham khảo, còn khối câu hỏi thường gặp dùng Accordion.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`) nạp qua CDN với JavaScript dạng ES Module (`type="module"`), lưới `row g-7` và `sm:col-6 lg:col-4`, thẻ `.card.h-100.shadow-sm`, `.btn-solid.theme-danger`; hộp thoại `<dialog class="dialog" id="md">` gốc của trình duyệt được điền nội dung bằng sự kiện `show.bs.dialog` và `textContent`; Accordion dựng trên `<details name="ac">` không cần JavaScript; HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) kèm `width`/`height`, `loading`, `decoding` và `alt`; CSS3 `object-fit: cover`, `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

### 28. Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6) (`ex28/`)

- **Mô tả ngắn:** Trang **Khám phá điểm đến** kết hợp trình chiếu ảnh Carousel tự chạy, có chú thích phủ trên ảnh và chấm chỉ báo, với thanh Nav Pills chuyển đổi giữa 3 nội dung Giới thiệu, Lịch trình và Chi phí.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`) nạp qua CDN với JavaScript dạng ES Module (`type="module"`), `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`, `.carousel-indicators`, `.carousel-overlay-controls`, `.nav.nav-pills` với `data-bs-toggle="tab"`, `.tab-content` và `.tab-pane`; HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<footer>`) kèm `aria-roledescription`, `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls` và `aria-labelledby`; CSS3 `object-fit: cover`, `max-width: 900px` cho container, `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

### 29. Bài 29: Bảng kết quả học tập với Badge & Phân trang (Bootstrap 6) (`ex29/`)

- **Mô tả ngắn:** Trang **Bảng kết quả học tập** hiển thị 5 sinh viên trong bảng có sọc nền và hiệu ứng rê chuột, mỗi dòng có huy hiệu **Đạt** hoặc **Thi lại**; phía dưới là thanh phân trang gồm nút Trước, các số trang 1 đến 3 và nút Sau.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`) nạp qua CDN với JavaScript dạng ES Module (`type="module"`), `.card.shadow-sm`, `.table.table-striped.table-hover` trong `.table-responsive`, `.badge.theme-success` và `.badge.theme-warning`, `.pagination` với `.page-item` và `.page-link`; HTML5 ngữ nghĩa (`<main>`, `<section aria-labelledby>`, `<nav aria-label>`, `<footer>`) kèm `scope="col"`, `scope="row"`, `aria-current` và `aria-disabled`; JavaScript ủy quyền sự kiện trên thanh phân trang và cập nhật lớp `active`, `disabled` theo trang hiện tại; CSS3 `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

### 30. Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6) (`ex30/`)

- **Mô tả ngắn:** Trang **Bảng điều khiển học phần Web** của CSE.TLU Admin gồm thanh điều hướng bên trái cố định 230px, bốn thẻ chỉ số KPI (Sinh viên, Đã nộp, Chưa nộp, Điểm TB) có thanh tiến độ, và khối **Tiến độ theo chương** dạng List Group với huy hiệu trạng thái.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`) nạp qua CDN với JavaScript dạng ES Module (`type="module"`), bố cục `.container-fluid` > `.row.g-0.min-vh-100`, `.md:col-3` cho bốn thẻ KPI, `.progress` với `.progress-bar.theme-*`, `.list-group.list-group-flush` và `.badge.theme-*`; HTML5 ngữ nghĩa (`<aside>`, `<nav aria-label>`, `<main>`, `<header>`, `<section>`) kèm `aria-current="page"` và `role="progressbar"` có `aria-valuenow`; CSS3 sidebar cố định 230px, `--bs-progress-height: 6px`, `:focus-visible`, `scroll-behavior: smooth` và `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
cse122-2551261009/
├── .gitignore
├── README.md
├── ex01/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex02/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── greatwall.jpg
│       └── preview.png
├── ex03/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── vinh-ha-long.jpg
│       └── preview.png
├── ex04/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── da-nang.jpg
│       └── preview.png
├── ex05/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── Rose.gif
│       └── preview.png
├── ex06/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── Bat.gif
│       └── preview.png
├── ex07/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── doublerich.jpg
│       └── preview.png
├── ex08/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── Am_thuc.jpg
│       ├── comtrua.jpg
│       ├── Nhac_dan_ca.jpg
│       ├── nhac_thieu_nhi.jpg
│       ├── nosmoke.jpg
│       ├── preview-1.png
│       ├── preview-2.png
│       ├── preview-3.png
│       ├── Suc_khoe_03.jpg
│       └── traucau.jpg
├── ex09/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex10/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex11/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       ├── 3-thac-ban-gioc.jpg
│       ├── 4-fansipan.jpg
│       ├── 5-mekong.jpg
│       ├── 6-phong-nha.jpg
│       └── preview.png
├── ex12/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── Nen.gif
│       └── preview.png
├── ex13/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── 00.gif
│       ├── 01.gif
│       ├── 02.gif
│       ├── 03.gif
│       ├── 04.gif
│       ├── 05.gif
│       ├── 06.gif
│       ├── 07.gif
│       ├── 08.gif
│       ├── 09.gif
│       ├── haicham.gif
│       └── preview.png
├── ex14/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       ├── 3-thac-ban-gioc.jpg
│       ├── 4-fansipan.jpg
│       ├── 5-mekong.jpg
│       ├── 6-phong-nha.jpg
│       └── preview.png
├── ex15/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── preview.png
├── ex16/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── preview.png
├── ex17/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── preview.png
├── ex18/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── Diendien.jpg
│       └── preview.png
├── ex19/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── muine.jpg
│       └── preview.png
├── ex20/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── hoahong.gif
│       └── preview.png
├── ex21/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── LogoTT.gif
│       ├── Nen_banner.jpg
│       ├── Qcao01.gif
│       ├── Qcao02.gif
│       └── preview.png
├── ex22/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── preview.png
├── ex23/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       ├── 3-thac-ban-gioc.jpg
│       ├── 4-fansipan.jpg
│       ├── 5-mekong.jpg
│       ├── 6-phong-nha.jpg
│       └── preview.png
├── ex24/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex25/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 3-thac-ban-gioc.jpg
│       ├── 4-fansipan.jpg
│       └── preview.png
├── ex26/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex27/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 2-son-doong.jpg
│       ├── 5-mekong.jpg
│       ├── 6-phong-nha.jpg
│       └── preview.png
├── ex28/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       ├── 3-thac-ban-gioc.jpg
│       └── preview.png
├── ex29/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
└── ex30/
    ├── index.html
    ├── README.md
    ├── css/
    │   └── style.css
    └── images/
        └── preview.png
```

## Cách chạy

1. Tải dự án về máy bằng lệnh: `git clone https://github.com/phamduc0975123-cloud/cse122-2551261009.git`
2. Truy cập vào thư mục bài tập tương ứng (`ex01/` đến `ex30/`).
3. Nhấp đúp vào tệp `index.html` để mở trực tiếp bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trên Visual Studio Code.

## Ảnh demo

### Bài 01: Trang thơ "Bốn mùa"

![Demo Bài 01](ex01/images/preview.png)

### Bài 02: Quảng cáo tour "Hành trình Trung Hoa"

![Demo Bài 02](ex02/images/preview.png)

### Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long

![Demo Bài 03](ex03/images/preview.png)

### Bài 04: Trang giới thiệu thành phố Đà Nẵng

![Demo Bài 04](ex04/images/preview.png)

### Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái

![Demo Bài 05](ex05/images/preview.png)

### Bài 06: Bảng danh sách "Các món ngon Hà Nội"

![Demo Bài 06](ex06/images/preview.png)

### Bài 07: Chương trình khuyến mãi dầu gội Double Rich

![Demo Bài 07](ex07/images/preview.png)

### Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?”

![Demo Bài 08 - 1](ex08/images/preview-1.png)

![Demo Bài 08 - 2](ex08/images/preview-2.png)

![Demo Bài 08 - 3](ex08/images/preview-3.png)

### Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online)

![Demo Bài 09](ex09/images/preview.png)

### Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

![Demo Bài 10](ex10/images/preview.png)

### Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

![Demo Bài 11](ex11/images/preview.png)

### Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

![Demo Bài 12](ex12/images/preview.png)

### Bài 13: Đồng hồ số điện tử thời gian thực

![Demo Bài 13](ex13/images/preview.png)

### Bài 14: Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam

![Demo Bài 14](ex14/images/preview.png)

### Bài 15: Ứng dụng Máy tính bỏ túi (Calculator)

![Demo Bài 15](ex15/images/preview.png)

### Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

![Demo Bài 16](ex16/images/preview.png)

### Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

![Demo Bài 17](ex17/images/preview.png)

### Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

![Demo Bài 18](ex18/images/preview.png)

### Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

![Demo Bài 19](ex19/images/preview.png)

### Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

![Demo Bài 20](ex20/images/preview.png)

### Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

![Demo Bài 21](ex21/images/preview.png)

### Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JavaScript

![Demo Bài 22](ex22/images/preview.png)

### Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

![Demo Bài 23](ex23/images/preview.png)

### Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp - Pricing Table

![Demo Bài 24](ex24/images/preview.png)

### Bài 25: Trang du lịch Việt Nam với Navbar & Grid (Bootstrap 6)

![Demo Bài 25](ex25/images/preview.png)

### Bài 26: Form đăng ký Câu lạc bộ Lập trình Web với Bootstrap 6

![Demo Bài 26](ex26/images/preview.png)

### Bài 27: Trang danh lam thắng cảnh với Card, Dialog & Accordion

![Demo Bài 27](ex27/images/preview.png)

### Bài 28: Trình chiếu ảnh Carousel & Tabs

![Demo Bài 28](ex28/images/preview.png)

### Bài 29: Bảng kết quả học tập với Badge & Phân trang

![Demo Bài 29](ex29/images/preview.png)

### Bài 30: Bảng điều khiển quản trị Admin Dashboard

![Demo Bài 30](ex30/images/preview.png)

## Tác giả

- **Họ và tên:** Phạm Minh Đức
- **Mã sinh viên:** 2551261009
- **Lớp:** 67TTNT1, Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [phamduc0975123-cloud](https://github.com/phamduc0975123-cloud)
