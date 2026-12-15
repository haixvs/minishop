# MiniShop

Dự án xuyên suốt khóa học Backend Web Development with Node.js & Express.

## Cách chạy

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Cấu trúc thư mục (buổi 2)

```text
minishop/
├── public/                    (file tĩnh: html, css)
├── src/
│   ├── config/paths.js        (các đường dẫn thư mục)
│   ├── data/                  (dữ liệu tạm: products, categories, shop-info)
│   ├── middlewares/           (logger, notFound, errorHandler, validateId)
│   ├── routes/web/            (home, product, category, admin)
│   ├── utils/                 (createHttpError, slugify)
│   └── app.js                 (cấu hình ứng dụng Express)
├── demos/                     (các ví dụ nhỏ trong bài)
├── server.js                  (khởi động server)
└── package.json
```

## Danh sách route

| Method | Đường dẫn | Mô tả |
|---|---|---|
| GET | `/` | Trang chào mừng, thông tin cửa hàng |
| GET | `/about` | Trang giới thiệu |
| GET | `/contact` | Trang liên hệ |
| GET | `/products` | Danh sách sản phẩm (JSON), lọc bằng `?categoryId=` |
| GET | `/products/:id` | Chi tiết sản phẩm (JSON); ID không hợp lệ trả 400 |
| GET | `/categories` | Danh sách danh mục (JSON) |
| GET | `/categories/:id` | Danh mục kèm sản phẩm (JSON); ID không hợp lệ trả 400 |
| GET | `/admin` | Trang quản trị |
| GET | `/admin/products` | Danh sách sản phẩm cho quản trị |
| POST | `/admin/products` | Thêm sản phẩm (JSON body), thiếu tên hoặc giá trả 400 |
| * | URL khác | 404 |
