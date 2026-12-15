# MiniShop

Dự án xuyên suốt khóa học Backend Web Development with Node.js & Express.

## Cách chạy

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Danh sách route (buổi 1)

| Method | Đường dẫn | Mô tả |
|---|---|---|
| GET | `/` | Trang chào mừng |
| GET | `/about` | Trang giới thiệu (`public/about.html`) |
| GET | `/contact` | Trang liên hệ (`public/contact.html`) |
| GET | `/products` | Danh sách sản phẩm (JSON), lọc bằng `?categoryId=` |
| GET | `/products/:id` | Chi tiết sản phẩm kèm danh mục (JSON) |
| GET | `/categories` | Danh sách danh mục (JSON) |
| GET | `/categories/:id` | Danh mục kèm các sản phẩm (JSON) |
| * | URL khác | 404 (JSON) |
