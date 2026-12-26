# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Mô tả

Trang **“Khám phá điểm đến”** kết hợp 2 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: trình chiếu ảnh **Carousel** tự chạy với chú thích phủ trên ảnh, và thanh **Nav Pills / Tabs** chuyển đổi giữa 3 nội dung Giới thiệu, Lịch trình, Chi phí.

## Kỹ thuật áp dụng

- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS dạng `type="module"`), `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`, `.carousel-overlay-controls`, `.nav.nav-pills` với `data-bs-toggle="tab"`, `.tab-content` và `.tab-pane`.
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<section>`, `<footer>`; `aria-label` cho từng khối, `aria-roledescription="carousel"`, `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-labelledby`, `aria-selected`; ảnh có `width`, `height`, `loading`, `decoding` và `alt` mô tả đúng nội dung.
- **CSS tùy chỉnh:** `.carousel-image { height: 360px; object-fit: cover; }` kèm `height: 260px` trên màn hình nhỏ, `:focus-visible` cho nút carousel và tab, `@media (prefers-reduced-motion: reduce)`.

## Cài đặt

```bash
git clone https://github.com/phamduc0975123-cloud/cse122-2551261009.git
cd cse122-2551261009/ex28
```

## Cách sử dụng

1. Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (để ES module Bootstrap 6 hoạt động đầy đủ).
2. Carousel tự chuyển ảnh. Nhấn nút **Trước** hoặc **Sau** để chuyển thủ công.
3. Nhấn các tab **Giới thiệu**, **Lịch trình**, **Chi phí** để xem nội dung tương ứng.

## Ảnh minh họa

- `images/1-vinh-ha-long.jpg` — Vịnh Hạ Long
- `images/2-son-doong.jpg` — Hang Sơn Đoòng
- `images/3-thac-ban-gioc.jpg` — Thác Bản Giốc

![Demo Bài 28 - Trình chiếu ảnh Carousel & Tabs](images/preview.png)

## Tác giả / Liên hệ

- **Họ và tên:** Phạm Minh Đức
- **Mã sinh viên:** 2551261009
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [phamduc0975123-cloud](https://github.com/phamduc0975123-cloud)
