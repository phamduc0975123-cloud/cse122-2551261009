# Bài 29: Bảng kết quả học tập với Badge & Phân trang (Bootstrap 6)

## Mô tả

Trang **“Bảng kết quả học tập”** hiển thị danh sách 5 sinh viên trong bảng có sọc nền và hiệu ứng rê chuột, mỗi dòng có huy hiệu trạng thái **Đạt** hoặc **Thi lại**. Tiêu đề bảng có huy hiệu học kỳ, phía dưới là thanh phân trang gồm nút Trước, các số trang 1, 2, 3 và nút Sau.

## Kỹ thuật áp dụng

- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS dạng `type="module"`), `.card.shadow-sm`, `.table.table-striped.table-hover` trong `.table-responsive`, `.badge.theme-success` và `.badge.theme-warning`, `.pagination` với `.page-item` và `.page-link`.
- **HTML5 ngữ nghĩa & Trợ năng:** `<main>`, `<section aria-labelledby>`, `<nav aria-label>`, `<footer>`; bảng dùng `<thead>`, `<tbody>`, `scope="col"` và `scope="row"`; trang hiện tại có `aria-current="page"`, nút không dùng được có `aria-disabled="true"`.
- **JavaScript (ES Module):** Ủy quyền sự kiện trên `#pagination` để bắt cú pháp bấm; hàm `setActivePage()` cập nhật lớp `active`, `disabled` và thuộc tính ARIA theo trang hiện tại; `event.preventDefault()` để trình duyệt không đổi địa chỉ khi bấm.
- **CSS tùy chỉnh:** `.page-link:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt

```bash
git clone https://github.com/phamduc0975123-cloud/cse122-2551261009.git
cd cse122-2551261009/ex29
```

## Cách sử dụng

1. Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (để ES module Bootstrap 6 hoạt động đầy đủ).
2. Bấm số trang hoặc nút **Trước**, **Sau** để đổi trang đang chọn. Nút **Trước** bị vô hiệu hóa ở trang 1, nút **Sau** bị vô hiệu hóa ở trang cuối.

## Ảnh demo

![Demo Bài 29 - Bảng kết quả học tập với Badge & Phân trang](images/preview.png)

## Tác giả / Liên hệ

- **Họ và tên:** Phạm Minh Đức
- **Mã sinh viên:** 2551261009
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [phamduc0975123-cloud](https://github.com/phamduc0975123-cloud)
