# MiniShop

Dự án xuyên suốt khóa học Backend Web Development with Node.js & Express.

## Cách chạy

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Cấu trúc thư mục (buổi 3)

```text
minishop/
├── public/css/style.css       (CSS riêng, Bootstrap phục vụ tại /vendor/bootstrap)
├── src/
│   ├── config/paths.js        (các đường dẫn thư mục)
│   ├── data/                  (dữ liệu tạm: products, categories, shop-info)
│   ├── middlewares/           (logger, notFound, errorHandler, validateId, setLocals)
│   ├── routes/web/            (home, product, category, admin)
│   ├── utils/                 (createHttpError, slugify)
│   ├── views/                 (EJS: partials, storefront, admin, errors)
│   └── app.js                 (cấu hình ứng dụng Express)
├── demos/                     (các ví dụ nhỏ trong bài)
├── server.js                  (khởi động server)
└── package.json
```

## Danh sách route

| Method | Đường dẫn | Mô tả |
|---|---|---|
| GET | `/` | Trang chủ, sản phẩm nổi bật |
| GET | `/about`, `/contact` | Giới thiệu, liên hệ |
| GET | `/products` | Danh sách sản phẩm, lọc bằng `?categoryId=` |
| GET | `/products/:id` | Chi tiết sản phẩm |
| GET | `/categories` | Danh sách danh mục |
| GET | `/categories/:id` | Danh mục và lưới sản phẩm |
| GET | `/admin` | Trang tổng quan quản trị |
| GET | `/admin/products` | Bảng quản lý sản phẩm |
| GET | `/admin/products/create` | Form thêm sản phẩm |
| POST | `/admin/products` | Lưu sản phẩm mới |
| GET | `/admin/products/:id/edit` | Form sửa sản phẩm (lưu ở buổi 4) |
