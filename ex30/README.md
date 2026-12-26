# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Mô tả

Trang **“Bảng điều khiển học phần Web”** của **CSE.TLU Admin** gồm thanh điều hướng bên trái (Sidebar) cố định 230px, bốn thẻ chỉ số KPI (Sinh viên, Đã nộp, Bài tập đang mở, Báo cáo chờ duyệt) với thanh tiến trình, và danh sách Hoạt động gần đây dạng List Group có huy hiệu trạng thái.

## Kỹ thuật áp dụng

- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN, bố cục `.container-fluid`, `.row.g-0.min-vh-100`, `.md:col-3` cho bốn thẻ KPI, `.card.shadow-sm.border-0`, `.progress` với `.progress-bar.theme-*`, `.list-group` và `.list-group-item`, `.nav.flex-column` cho menu, `.badge.theme-*` cho huy hiệu.
- **HTML5 ngữ nghĩa & Trợ năng:** `<aside>` cho thanh bên, `<nav aria-label>`, `<main>`, `<header>`, `<section aria-label>` và `<section aria-labelledby>`, `aria-current="page"` cho mục đang chọn, `role="progressbar"` kèm `aria-valuenow`, `aria-valuemin`, `aria-valuemax` và `aria-label` cho từng thanh tiến trình.
- **CSS tùy chỉnh:** `.sidebar` cố định 230px và `width: 100%` trên màn hình nhỏ dưới 768px, `--bs-progress-height: 6px` cho thanh tiến trình, `:focus-visible` cho menu và nút, `html { scroll-behavior: smooth }` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt

```bash
git clone https://github.com/phamduc0975123-cloud/cse122-2551261009.git
cd cse122-2551261009/ex30
```

## Cách sử dụng

1. Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (để bố cục và cuộn mượt hoạt động đúng).
2. Bấm các mục **Tổng quan**, **Sinh viên**, **Bài tập**, **Báo cáo** ở thanh bên trái để cuộn tới phần tương ứng.
3. Thu nhỏ cửa sổ dưới 768px để xem thanh bên chuyển thành toàn chiều rộng.

## Ảnh minh họa

![Demo Bài 30 - Bảng điều khiển quản trị Admin Dashboard](images/preview.png)

## Tác giả / Liên hệ

- **Họ và tên:** Phạm Minh Đức
- **Mã sinh viên:** 2551261009
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [phamduc0975123-cloud](https://github.com/phamduc0975123-cloud)
